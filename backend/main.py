import hashlib, logging, os, re, secrets
from datetime import datetime, timezone

from dotenv import load_dotenv
from fastapi import FastAPI, File, Form, Header, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from google.cloud import firestore
from google.oauth2.credentials import Credentials
from googleapiclient.discovery import build
from googleapiclient.http import MediaIoBaseUpload
from pydantic import BaseModel, Field

load_dotenv()
db = firestore.Client()
app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=[os.environ["ALLOWED_ORIGIN"]],
                   allow_methods=["*"], allow_headers=["*"])
SAFE = r"^[a-z0-9_]{1,30}$"
MAX_VIDEO = 100 * 1024 * 1024

class Student(BaseModel):
    name: str = Field(min_length=1, max_length=50)
    class_name: str = Field(min_length=1, max_length=20, pattern=r"^[^/]+$")

class Answer(BaseModel):
    q: str = Field(max_length=300)
    given: str = Field(max_length=200)
    ok: bool

class Result(BaseModel):
    answers: list[Answer] = Field(max_length=30)
    student_id: str = Field(pattern=r"^[a-f0-9]{40}$")
    lesson: str = Field(pattern=SAFE)
    game: str = Field(pattern=r"^ex[1-9]$")
    score: int = Field(ge=0, le=100)
    total: int = Field(ge=1, le=100)

def now():
    return datetime.now(timezone.utc).isoformat()

def student_ref(sid):
    ref = db.collection("students").document(sid)
    if not ref.get().exists:
        raise HTTPException(404, "Chưa có học sinh này")
    return ref

DEFAULT_OPEN = 9  # mở tới Unit 2 Lesson 4

def norm_class(c):
    return " ".join(c.split()).upper()

def opened(cls):
    doc = db.collection("classes").document(cls).get()
    return doc.to_dict()["unlocked"] if doc.exists else DEFAULT_OPEN

def check_open(sid, lesson):
    m = re.match(r"^g1u(\d+)l([1-5])$", lesson)
    s = student_ref(sid).get().to_dict()
    if not m or (int(m[1]) - 1) * 5 + int(m[2]) > opened(s["class_name"]):
        raise HTTPException(403, "Bài này chưa mở")

def teacher(key):
    if not secrets.compare_digest(key.encode(), os.environ["TEACHER_KEY"].encode()):
        raise HTTPException(401, "Sai mật khẩu giáo viên")

class Unlock(BaseModel):
    class_name: str = Field(min_length=1, max_length=20, pattern=r"^[^/]+$")
    unlocked: int = Field(ge=0, le=50)

@app.post("/api/teacher/unlock")
def unlock(u: Unlock, x_teacher_key: str = Header("")):
    teacher(x_teacher_key)
    db.collection("classes").document(norm_class(u.class_name)).set({"unlocked": u.unlocked})
    return {"ok": True}

@app.get("/api/teacher/unlock")
def get_unlock(class_name: str, x_teacher_key: str = Header("")):
    teacher(x_teacher_key)
    return {"unlocked": opened(norm_class(class_name))}

@app.post("/api/students")
def save_student(s: Student, x_teacher_key: str = Header("")):
    name, cls = " ".join(s.name.split()), " ".join(s.class_name.split()).upper()
    # Chỉ cho vào lớp giáo viên đã thêm (lưu ở trang Teacher dashboard).
    # Riêng giáo viên (gửi đúng mật khẩu) thì vào lớp nào cũng được.
    is_teacher = secrets.compare_digest(x_teacher_key.encode(), os.environ["TEACHER_KEY"].encode())
    if not is_teacher and not db.collection("classes").document(cls).get().exists:
        raise HTTPException(403, "Không có lớp này, con kiểm tra lại tên lớp nhé")
    sid = hashlib.sha1(f"{name.lower()}|{cls}".encode()).hexdigest()
    db.collection("students").document(sid).set({"name": name, "class_name": cls}, merge=True)
    return {"id": sid, "name": name, "class_name": cls, "unlocked": opened(cls)}

@app.post("/api/progress")
def save_progress(r: Result):
    check_open(r.student_id, r.lesson)
    data = {"answers": [a.model_dump() for a in r.answers], "score": r.score, "total": r.total, "at": now()}
    update = {"progress": {r.lesson: {r.game: data}}}
    if r.game == "ex9":  # bài Test: giữ lại mọi lần làm
        update["test_history"] = firestore.ArrayUnion([data])
    student_ref(r.student_id).set(update, merge=True)
    return {"ok": True}

@app.post("/api/videos")
def upload_video(student_id: str = Form(pattern=r"^[a-f0-9]{40}$"),
                 lesson: str = Form(pattern=SAFE), file: UploadFile = File()):
    if not (file.content_type or "").startswith("video/"):
        raise HTTPException(400, "Chỉ nhận file video")
    if (file.size or 0) > MAX_VIDEO:
        raise HTTPException(413, "Video tối đa 100MB")
    check_open(student_id, lesson)
    ref = student_ref(student_id)
    s = ref.get().to_dict()
    creds = Credentials(None, refresh_token=os.environ["GOOGLE_REFRESH_TOKEN"],
                        client_id=os.environ["GOOGLE_CLIENT_ID"],
                        client_secret=os.environ["GOOGLE_CLIENT_SECRET"],
                        token_uri="https://oauth2.googleapis.com/token")
    drive = build("drive", "v3", credentials=creds)
    old = s.get("videos", {}).get(lesson, {}).get("link", "")
    saved = drive.files().create(
        body={"name": f"{s['class_name']} - {s['name']} - {lesson}",
              "parents": [os.environ["DRIVE_FOLDER_ID"]]},
        media_body=MediaIoBaseUpload(file.file, mimetype=file.content_type, resumable=True),
        fields="id,webViewLink").execute()
    ref.set({"videos": {lesson: {"link": saved["webViewLink"], "at": now()}}}, merge=True)
    # Chỉ xóa video cũ sau khi video mới đã lưu xong (chuyển vào thùng rác Drive)
    old_id = re.search(r"/d/([\w-]+)", old)
    if old_id:
        try:
            drive.files().update(fileId=old_id[1], body={"trashed": True}).execute()
        except Exception:
            logging.exception("Không xóa được video cũ %s", old_id[1])
    return {"ok": True}

@app.get("/api/teacher/students")
def list_students(x_teacher_key: str = Header("")):
    if not secrets.compare_digest(x_teacher_key.encode(), os.environ["TEACHER_KEY"].encode()):
        raise HTTPException(401, "Sai mật khẩu giáo viên")
    return [d.to_dict() | {"id": d.id} for d in db.collection("students").stream()]

@app.get("/api/teacher/students/{sid}")
def one_student(sid: str, x_teacher_key: str = Header("")):
    if not secrets.compare_digest(x_teacher_key.encode(), os.environ["TEACHER_KEY"].encode()):
        raise HTTPException(401, "Sai mật khẩu giáo viên")
    return student_ref(sid).get().to_dict()
