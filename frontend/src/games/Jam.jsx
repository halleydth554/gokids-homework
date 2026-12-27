// U3L2: nấu mứt rồi mang đúng người
import { useRef, useState } from "react";
import Pic from "../Pic";
import { speak } from "../speak";
import { Ask, Shell, shuffle, tone, useRounds } from "./common";

const make = () => shuffle([
  { say: "This jam is for my grandmother.", answer: "grandmother" },
  { say: "This jam is for my grandfather.", answer: "grandfather" },
  { say: "He is young.", answer: "young" },
  { say: "Who is old? My grandfather.", answer: "grandfather" },
  { say: "She is old. This is my grandmother.", answer: "grandmother" },
]).map((x) => ({ ...x, ask: x.say }));
const FRUIT = ["🍓", "🍊", "🍇", "🍑", "🍍"];

function Play({ onDone }) {
  const r = useRounds(make, onDone);
  const [turn, setTurn] = useState(0); // độ đã khuấy, tính theo vòng
  const last = useRef(null), pot = useRef();
  if (!r.q) return null;
  const ready = turn >= 3;
  const stir = (e) => {
    if (last.current === null || ready) return;
    const b = pot.current.getBoundingClientRect();
    const a = Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2);
    let d = a - last.current;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    last.current = a;
    add(Math.abs(d) / (2 * Math.PI));
  };
  const add = (v) => setTurn((t) => { if (Math.floor(t + v) > Math.floor(t)) tone([400 + Math.floor(t + v) * 120]); return t + v; });
  const serve = (w) => {
    if (r.lock) return;
    if (w !== r.q.answer) return r.wrong("Không phải người này, nghe lại nhé!");
    speak(["Thank you!"]); r.right("🍯 Thank you! Ngon quá!", 1400);
    setTimeout(() => setTurn(0), 1400);
  };
  return (<>
    <Ask r={r} />
    <div className="stage kitchen">
      {ready ? <span className="jar"><Pic name="jam" size={120} /></span> : (
        <div ref={pot} className="pot"
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); const b = pot.current.getBoundingClientRect(); last.current = Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2); }}
          onPointerMove={stir} onPointerUp={() => { last.current = null; }} onPointerCancel={() => { last.current = null; }}>
          <span style={{ transform: `rotate(${turn * 360}deg)` }}>{FRUIT[r.n % FRUIT.length].repeat(3)}</span>
        </div>)}
    </div>
    {!ready ? (<>
      <div className="meter"><i style={{ width: `${(turn / 3) * 100}%` }} /></div>
      <p>Xoay ngón tay trong nồi để khuấy mứt</p>
      <button data-ok onClick={() => add(1)}>🥄 Khuấy</button>
    </>) : (<>
      <p>Mang mứt cho ai?</p>
      <div className="choices">{["grandmother", "grandfather", "young"].map((w) => (
        <button key={w} aria-label={w} data-ok={w === r.q.answer || undefined} onClick={() => serve(w)}><Pic name={w} size={90} /></button>))}</div>
    </>)}
    <p role="status">{r.note}</p>
  </>);
}
export default function Jam() {
  return <Shell title="🍓 Tiệm mứt của bà" story="Khuấy mứt thật thơm rồi mang đúng người trong nhà nhé!">{(done) => <Play onDone={done} />}</Shell>;
}
