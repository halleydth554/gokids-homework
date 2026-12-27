import { useState } from "react";
import { units } from "./lessons";
import hw from "./homework";
import Pic from "./Pic";
import Review from "./ReviewTab";
import Exercise from "./Exercise";
import Poster from "./Poster";
import Speaking from "./SpeakingTab";
import speaking from "./speakingData";
import Test from "./TestTab";
import Game from "./GameTab";
import QuestGame from "./QuestGame";
import gameData from "./gameData";
import games from "./games";
import tests from "./testData";
import { api } from "./api";
import { speak } from "./speak";


// Bài nào có game riêng thì dùng, chưa có thì dùng game cũ
function GameView({ lesson }) {
  const Own = games[lesson.id];
  if (Own) return <Own />;
  return gameData[lesson.id] ? <QuestGame lesson={lesson} /> : <Game words={lesson.words} />;
}

export default function Student() {
  const [me, setMe] = useState(null);
  const [name, setName] = useState("");
  const [cls, setCls] = useState("");
  const [unit, setUnit] = useState(null);
  const [tab, setTab] = useState("review");
  const [lesson, setLesson] = useState(null);
  const [step, setStep] = useState(0);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const run = async (fn) => {
    setBusy(true); setMsg("");
    try { await fn(); } catch (e) { setMsg(e.message); }
    setBusy(false);
  };
  const login = () => run(async () => setMe(await api("/api/students", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Teacher-Key": sessionStorage.getItem("teacherKey") || "" },
    body: JSON.stringify({ name, class_name: cls }),
  })));
  const submit = async (answers) => {
    try {
      await api("/api/progress", { json: { student_id: me.id, lesson: lesson.id, game: `ex${step + 1}`, answers,
        score: answers.filter((x) => x.ok).length, total: answers.length } });
      setMsg(""); return true;
    } catch (e) { setMsg(typeof e.message === "string" ? e.message : "Chưa nộp được, thử lại nhé"); return false; }
  };
  const upload = (file) => file && run(async () => {
    const body = new FormData();
    body.append("student_id", me.id); body.append("lesson", lesson.id); body.append("file", file, "video");
    setMsg("Đang gửi video, đợi một chút nhé…");
    await api("/api/videos", { method: "POST", body });
    setMsg("Đã gửi video cho cô!");
  });

  if (!me) return (
    <div className="hero">
      <h1>Hello, little explorer!</h1>
      <input aria-label="Tên" placeholder="Tên (Huong)" value={name} onChange={(e) => setName(e.target.value)} />
      <input aria-label="Lớp" placeholder="Lớp (G1 01)" value={cls} onChange={(e) => setCls(e.target.value)} />
      <button className="main" disabled={busy || !name.trim() || !cls.trim()} onClick={login}>Lưu thông tin</button>
      <p role="status">{msg}</p>
    </div>
  );
  return (<>
    <p>{me.name} - {me.class_name}</p>
    <p role="status">{msg}</p>
    {unit && <button onClick={() => { setMsg(""); if (lesson) setLesson(null); else setUnit(null); }}>⬅ Quay lại</button>}
    {!unit ? (<><h1>Con muốn học Unit nào?</h1><div className="grid">{units.filter((u) => (u.n - 1) * 5 < me.unlocked).map((u) => (
      <button className="card" key={u.n} onClick={() => setUnit(u)}><Pic name={u.lessons[0].words[0].word} />Unit {u.n}<small>{u.title}</small></button>))}</div></>
    ) : !lesson ? (<div className="path"><Poster id={`g1u${unit.n}`} label="Xem poster tổng của Unit" />{unit.lessons.slice(0, Math.max(0, me.unlocked - (unit.n - 1) * 5)).map((l, k) => (
      <button key={l.id} onClick={() => { setLesson(l); setTab("review"); setStep(0); }}>Lesson {k + 1}: {l.title}</button>))}</div>
    ) : (
      <div className="panel">
        <h2>{lesson.title}</h2>
        <button className={tab === "review" ? "main" : ""} onClick={() => setTab("review")}>Ôn bài</button>
        <button className={tab === "home" ? "main" : ""} onClick={() => setTab("home")}>Homework</button>
        <button className={tab === "game" ? "main" : ""} onClick={() => setTab("game")}>Game</button>
        {tab === "review" ? (
          <Review id={lesson.id} say={speak} />
        ) : tab === "game" ? (
          <GameView key={lesson.id} lesson={lesson} />
        ) : (<>
          <div className="steps">
            {hw[lesson.id].map((x, k) => <button key={k} className={step === k ? "main" : ""} onClick={() => setStep(k)}>Exercise {k + 1}</button>)}
            {speaking[lesson.id] && <button className={step === hw[lesson.id].length ? "main" : ""} onClick={() => setStep(hw[lesson.id].length)}>Speaking</button>}
            {tests.filter((t) => t.lesson === lesson.id).map((t) => <button key={t.id} className={step === t.id ? "main" : ""} onClick={() => setStep(t.id)}>{t.title}</button>)}
          </div>
          {hw[lesson.id].map((x, k) => (<div key={lesson.id + k} hidden={step !== k}>
            <h3>Exercise {k + 1}. {x.title}</h3><Exercise ex={x} onSubmit={submit} />
          </div>))}
          {step === hw[lesson.id].length && speaking[lesson.id] && <Speaking key={lesson.id} id={lesson.id} data={speaking[lesson.id]} busy={busy} onSend={upload} />}
          {tests.filter((t) => t.lesson === lesson.id).map((t) => <div key={t.id} hidden={step !== t.id}><Test me={me} test={t} setMsg={setMsg} /></div>)}
        </>)}
      </div>
    )}
  </>);
}
