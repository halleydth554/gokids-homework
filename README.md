# Web ôn bài tiếng Anh

## 1. Cài đặt Google (làm 1 lần)
1. Tạo project Firebase, bật **Firestore**. Project settings → Service accounts → tải key, lưu thành `backend/service-account.json`.
2. Trong Google Cloud (cùng project): bật **Google Drive API**, tạo OAuth client loại *Desktop app*, lưu thành `backend/client_secret.json`.
3. OAuth consent screen: chuyển sang **In production** (để Testing thì token hết hạn sau 7 ngày).

## 2. Chạy trên máy
    cd backend
    pip install -r requirements.txt
    python get_token.py        # đăng nhập Drive của giáo viên
    cp .env.example .env       # dán các giá trị vừa in ra, đổi TEACHER_KEY
    uvicorn main:app --reload

    cd frontend
    npm install && npm run dev

## 3. Deploy
- GitHub Pages **chỉ chạy được frontend**. Backend đưa lên Render hoặc Cloud Run
  (start: `uvicorn main:app --host 0.0.0.0 --port $PORT`, khai báo các biến trong `.env`,
  upload service-account.json dạng secret file).
- GitHub repo: Settings → Pages → Source: GitHub Actions.
  Settings → Secrets and variables → Actions → Variables: thêm `VITE_API_URL` (URL backend).
- `ALLOWED_ORIGIN` = `https://<username>.github.io` (không kèm tên repo).

## Lưu ý
- Không commit `.env`, `service-account.json`, `client_secret.json`.
- Học sinh không có mật khẩu: ai biết tên và lớp đều nộp bài thay được.
- Video nằm riêng tư trong Drive của giáo viên; xem bằng tài khoản đó.
- Sửa bài học ở `frontend/src/lessons.js`.
