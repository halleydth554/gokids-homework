import { useEffect, useRef, useState } from "react";
import Pic from "../Pic";
import { Ask, Shell, shuffle, tone, useRounds } from "./common";

const pic = (w) => ({ v: w, pic: w });
const word = (w) => ({ say: w, ask: "Nghe rồi nhảy lên đúng đám mây!", answer: w,
  options: [pic(w), ...shuffle(["excited", "sad", "jump up high", "ball"].filter((x) => x !== w)).slice(0, 2).map(pic)] });
const feel = (mood, other) => ({ say: "How do you feel?", ask: "How do you feel?", face: mood, answer: `I feel ${mood}.`,
  options: [`I feel ${mood}.`, ...other.map((m) => `I feel ${m}.`)].map((v) => ({ v })) });
const make = (count) => () => shuffle([
  word("excited"), word("sad"), word("jump up high"), word("ball"),
  feel("excited", ["sad", "happy"]), feel("sad", ["excited", "happy"]),
  { say: "I can jump up high.", ask: "I can ___ .", answer: "jump up high", options: [{ v: "jump up high" }, { v: "ball" }, { v: "sad" }] },
]).slice(0, count).map((q) => ({ ...q, options: shuffle(q.options) }));

const HEIGHT = [74, 164, 254]; // vị trí 3 đám mây (px tính từ đáy)

function Play({ count, onDone }) {
  const r = useRounds(make(count), onDone);
  const [aim, setAim] = useState(-1);   // đám mây đang nhắm khi giữ nút
  const [at, setAt] = useState(-1);     // đám mây bé đang đứng
  const timer = useRef(), level = useRef(-1);
  useEffect(() => () => clearInterval(timer.current), []);
  useEffect(() => setAt(-1), [r.n]);
  if (!r.q) return null;
  const down = () => {
    if (r.lock || level.current >= 0 || at >= 0) return;
    let k = 0, dir = 1;
    const show = () => { level.current = k; setAim(k); tone([330 + k * 110]); };
    show();
    timer.current = setInterval(() => { if (k + dir < 0 || k + dir > 2) dir = -dir; k += dir; show(); }, 650);
  };
  const up = () => {
    clearInterval(timer.current);
    const k = level.current;
    if (k < 0) return;
    level.current = -1; setAim(-1); setAt(k);
    setTimeout(() => {
      if (r.q.options[k].v === r.q.answer) r.right();
      else { r.wrong("Ui, nhầm mây rồi! Nhảy lại nhé."); setAt(-1); }
    }, 550);
  };
  const key = (e, f) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); f(); } };
  return (<>
    <Ask r={r} />
    {r.q.face && <Pic name={r.q.face} size={80} />}
    <div className="stage sky">
      {r.q.options.map((o, k) => (
        <div key={o.v} className={`cloud c${k}${aim === k ? " aim" : ""}`} style={{ bottom: HEIGHT[k] }}>
          {o.pic ? <Pic name={o.pic} size={56} /> : <b>{o.v}</b>}
        </div>))}
      <div className="jumper" style={{ bottom: at < 0 ? 26 : HEIGHT[at] + 6, left: at < 0 ? "50%" : `${[18, 82, 30][at]}%` }}>
        <Pic name={at < 0 ? "happy" : "jump up high"} size={60} />
      </div>
      <div className="bed" />
    </div>
    <button className="main big-btn" onPointerDown={down} onPointerUp={up} onPointerLeave={up} onPointerCancel={up}
      onKeyDown={(e) => key(e, down)} onKeyUp={(e) => key(e, up)} onContextMenu={(e) => e.preventDefault()}>Giữ để lấy đà, thả để nhảy!</button>
    <p role="status">{r.note}</p>
  </>);
}

export default function Trampoline() {
  return <Shell title="🤸 Bạt nhún lên mây" story="Giữ nút, đám mây sáng lên thì thả tay để nhảy tới đáp án đúng.">{(done) => <Play count={6} onDone={done} />}</Shell>;
}
