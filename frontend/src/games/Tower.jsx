// U3L4: thả chanh xây tháp cao / thấp
import { useEffect, useRef, useState } from "react";
import Pic from "../Pic";
import { speak } from "../speak";
import { Ask, Shell, bad, shuffle, tone, useRounds } from "./common";

const make = () => shuffle([
  { answer: "tall", ask: "He is tall.", size: 5 }, { answer: "short", ask: "She is short.", size: 2 },
  { answer: "tall", ask: "The lion is tall.", size: 5 }, { answer: "short", ask: "He is short.", size: 2 },
]).map((x) => ({ ...x, say: x.ask }));

function Play({ onDone }) {
  const r = useRounds(make, onDone);
  const [stack, setStack] = useState([]);   // vị trí ngang (%) của từng quả chanh
  const [x, setX] = useState(10);
  const dir = useRef(1);
  useEffect(() => {
    const t = setInterval(() => setX((v) => { if (v >= 88) dir.current = -1; if (v <= 12) dir.current = 1; return v + dir.current * 2; }), 50);
    return () => clearInterval(t);
  }, []);
  if (!r.q) return null;
  const full = stack.length >= r.q.size;
  const drop = () => {
    if (full || r.lock) return;
    const base = stack.length ? stack[stack.length - 1] : 50;
    if (Math.abs(x - base) > 16) { bad(); return; }
    tone([300 + stack.length * 90]); setStack([...stack, x]);
    if (stack.length + 1 === r.q.size) speak([r.q.ask]);
  };
  const judge = (w) => {
    if (r.lock) return;
    if (w !== r.q.answer) return r.wrong();
    r.right("🦁 Lion thích lắm!", 1200);
    setTimeout(() => setStack([]), 1200);
  };
  return (<>
    <Ask r={r} />
    <div className="stage orchard" onPointerDown={drop}>
      {!full && <span className="lemon" style={{ left: `${x}%`, top: 4 }}><Pic name="lemon" size={46} /></span>}
      {stack.map((p, i) => <span key={i} className="lemon" style={{ left: `${p}%`, bottom: 4 + i * 36 }}><Pic name="lemon" size={46} /></span>)}
      <span className="goal" style={{ bottom: r.q.size * 36 + 10 }}>🚩</span>
      <span className="lion"><Pic name="lion" size={60} /></span>
    </div>
    {!full ? (<>
      <button className="main big-btn" data-drop data-ready={Math.abs(x - (stack.at(-1) ?? 50)) <= 8 || undefined} onClick={drop}>🍋 Thả chanh</button>
      <p role="status">Xếp chanh tới lá cờ. Thả lệch thì quả chanh rơi mất.</p>
    </>) : (<>
      <p>Tháp này thế nào?</p>
      <div className="choices">{["tall", "short"].map((w) => <button key={w} data-ok={w === r.q.answer || undefined} onClick={() => judge(w)}>{w}</button>)}</div>
      <p role="status">{r.note}</p>
    </>)}
  </>);
}
export default function Tower() {
  return <Shell title="🍋 Tháp chanh cao thấp" story="Giúp bạn sư tử xây tháp chanh: tall thì cao, short thì thấp!">{(done) => <Play onDone={done} />}</Shell>;
}
