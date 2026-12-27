// U2L1: kéo thả bộ phận lắp robot
import { useRef, useState } from "react";
import Pic from "../Pic";
import { Ask, Shell, shuffle, useRounds } from "./common";

const STEPS = [
  ["body", "This is my body.", 50, 68], ["head", "This is my head.", 50, 35],
  ["hair", "I have hair.", 50, 13], ["egg", "Find the egg. (pin trứng)", 82, 68],
];
// Mảnh ghép robot vẽ bằng SVG
const PARTS = {
  body: <><rect x="22" y="14" width="56" height="62" rx="12" fill="#4dabf7" /><circle cx="38" cy="34" r="6" fill="#ffd43b" /><circle cx="62" cy="34" r="6" fill="#ff6b6b" /><rect x="34" y="50" width="32" height="14" rx="4" fill="#fff" /><path d="M22 28L6 58M78 28L94 58M38 76V94M62 76V94" /></>,
  head: <><rect x="20" y="24" width="60" height="54" rx="14" fill="#ced4da" /><circle cx="38" cy="46" r="7" fill="#fff" /><circle cx="62" cy="46" r="7" fill="#fff" /><circle cx="38" cy="46" r="3" fill="#17355e" /><circle cx="62" cy="46" r="3" fill="#17355e" /><path d="M36 63Q50 74 64 63" /><path d="M12 44v18M88 44v18" /></>,
  hair: <path d="M14 80Q8 30 30 44Q28 8 50 36Q62 6 70 40Q96 24 86 80Q68 58 50 64Q32 58 14 80Z" fill="#ff922b" />,
};
const Part = ({ w, size }) => (PARTS[w]
  ? <svg width={size} height={size} viewBox="0 0 100 100" fill="none" stroke="#17355e" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">{PARTS[w]}</svg>
  : <Pic name={w} size={size * 0.7} />);

const make = () => [...STEPS.map(([w, say]) => ({ ask: say, say: say.split(" (")[0], answer: w })),
  { ask: "What's this? It's a ___ .", say: "What's this?", answer: "head", quiz: true, show: "head" },
  { ask: "What's this? It's ___ .", say: "What's this?", answer: "hair", quiz: true, show: "hair" }];

function Play({ onDone }) {
  const r = useRounds(make, onDone);
  const [tray] = useState(() => shuffle(STEPS.map((s) => s[0])));
  const [drag, setDrag] = useState(null);
  const slot = useRef();
  if (!r.q) return null;
  const placed = STEPS.slice(0, Math.min(r.n + (r.lock ? 1 : 0), STEPS.length));
  const move = (e) => drag && setDrag({ ...drag, x: e.clientX, y: e.clientY });
  const drop = (e) => {
    if (!drag) return;
    setDrag(null);
    const b = slot.current?.getBoundingClientRect();
    if (!b || r.lock) return;
    if (Math.hypot(e.clientX - (b.left + b.width / 2), e.clientY - (b.top + b.height / 2)) > 70) return;
    if (drag.w === r.q.answer) r.right("🔩 Lắp khít rồi!"); else r.wrong("Chưa đúng bộ phận, thử lại nhé!");
  };
  const step = STEPS[r.n];
  return (<>
    <Ask r={r} />
    <div className={`stage workshop${r.n >= STEPS.length ? " alive" : ""}`}>
      <div className="bot">{placed.map(([w, , x, y]) => <span key={w} className="part" style={{ left: `${x}%`, top: `${y}%` }}><Part w={w} size={w === "body" ? 140 : w === "egg" ? 76 : 100} /></span>)}</div>
      {step && !r.lock && <span ref={slot} className="slot" style={{ left: `${step[2]}%`, top: `${step[3]}%` }}>?</span>}
    </div>
    {r.q.quiz ? (<>
      <Pic name={r.q.show} size={90} />
      <div className="choices">{["head", "hair", "body"].map((w) => <button key={w} data-ok={w === r.q.answer || undefined} onClick={() => !r.lock && (w === r.q.answer ? r.right("🤖 Robot nhảy múa!") : r.wrong())}>{w}</button>)}</div>
    </>) : (
      <div className="tray">{tray.map((w) => (
        <button key={w} aria-label={w} data-ok={w === r.q.answer || undefined} className={drag?.w === w ? "ghost" : ""}
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setDrag({ w, x: e.clientX, y: e.clientY }); }}
          onPointerMove={move} onPointerUp={drop} onPointerCancel={() => setDrag(null)}><Part w={w} size={60} /></button>))}</div>)}
    {drag && <span className="flying" style={{ left: drag.x, top: drag.y }}><Part w={drag.w} size={80} /></span>}
    <p role="status">{r.note || (!r.q.quiz && "Kéo mảnh ghép thả vào ô dấu ?")}</p>
  </>);
}
export default function Robot() {
  return <Shell title="🤖 Xưởng lắp robot" story="Nghe lệnh rồi kéo đúng mảnh ghép vào robot. Lắp xong robot sẽ nhảy múa!">{(done) => <Play onDone={done} />}</Shell>;
}
