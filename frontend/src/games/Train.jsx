// U2L3: xếp hàng lên toa "một" hay "nhiều"
import { useRef, useState } from "react";
import { speak } from "../speak";
import { Ask, Shell, shuffle, useRounds } from "./common";

const CARGO = [["👂", "ear", "ears"], ["💪", "arm", "arms"], ["🦶", "foot", "feet"], ["🐐", "goat", "goats"]];
const make = () => shuffle(CARGO.flatMap(([icon, one, many]) => [
  { icon, count: 1, one, many, answer: one }, { icon, count: 2, one, many, answer: many },
])).map((c) => ({ ...c, ask: c.count === 1 ? "Một hay nhiều?" : "Đếm xem có mấy?", say: c.count === 1 ? `one ${c.one}` : `two ${c.many}` }));

function Play({ onDone }) {
  const r = useRounds(make, onDone);
  const [dx, setDx] = useState(0);
  const start = useRef(null);
  if (!r.q) return null;
  const send = (w) => {
    setDx(0); start.current = null;
    if (r.lock) return;
    if (w === r.q.answer) { speak([r.q.say]); r.right("🚂 Lên tàu! Tu tu!", 1200); } else r.wrong("Nhầm toa rồi, đếm lại nhé!");
  };
  const up = () => (Math.abs(dx) > 70 ? send(dx < 0 ? r.q.one : r.q.many) : (setDx(0), (start.current = null)));
  return (<>
    <Ask r={r} />
    <div className="stage station">
      <div className="cargo" key={r.n} style={{ transform: `translateX(${dx}px) rotate(${dx / 15}deg)` }}
        onPointerDown={(e) => { start.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => start.current !== null && setDx(e.clientX - start.current)} onPointerUp={up} onPointerCancel={up}>
        {r.q.icon.repeat(r.q.count)}
      </div>
      <div className={`train${r.lock ? " go" : ""}`}>🚂🚃🚃🚃</div>
    </div>
    <div className="choices">
      <button data-ok={r.q.one === r.q.answer || undefined} onClick={() => send(r.q.one)}>⬅ {r.q.one}</button>
      <button data-ok={r.q.many === r.q.answer || undefined} onClick={() => send(r.q.many)}>{r.q.many} ➡</button>
    </div>
    <p role="status">{r.note || "Vuốt món hàng sang trái hoặc phải, hay bấm nút."}</p>
  </>);
}
export default function Train() {
  return <Shell title="🚂 Đoàn tàu một hay hai" story="Một món thì lên toa trái, hai món thì lên toa phải. Chú ý: foot, feet nhé!">{(done) => <Play onDone={done} />}</Shell>;
}
