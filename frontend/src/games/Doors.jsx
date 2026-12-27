// U3L1: đoán người sau cánh cửa
import { useState } from "react";
import Pic from "../Pic";
import { speak } from "../speak";
import { Ask, Shell, shuffle, tone, useRounds } from "./common";

const WHO = ["mother", "father", "parents", "family"];
const line = (w) => (w === "parents" ? "They are my parents." : `This is my ${w}.`);
const make = () => shuffle([...WHO, ...shuffle(["mother", "father"])]).map((w) => ({ answer: w, ask: "Who's this?", say: "Who's this?" }));

function Play({ onDone }) {
  const r = useRounds(make, onDone);
  const [peek, setPeek] = useState({});
  const [stars, setStars] = useState(0);
  if (!r.q) return null;
  const open = peek[r.n] || 1;
  const pick = (w) => {
    if (r.lock) return;
    if (w !== r.q.answer) { setPeek({ ...peek, [r.n]: Math.min(open + 1, 3) }); return r.wrong("Chưa phải, cửa hé thêm chút nè!"); }
    setStars(stars + 4 - open); setPeek({ ...peek, [r.n]: 4 }); speak([line(w)]); r.right(`⭐ ${line(w)}`, 1800);
  };
  return (<>
    <p>⭐ {stars}</p>
    <Ask r={r} />
    <div className="stage house">
      <div className="doorway"><Pic name={r.q.answer} size={170} /><div className={`door o${open}`} key={r.n}>🚪</div></div>
    </div>
    <button disabled={open >= 3 || r.lock} onClick={() => { setPeek({ ...peek, [r.n]: open + 1 }); tone([250, 300]); }}>Cốc cốc! Hé thêm</button>
    <div className="choices">{WHO.map((w) => <button key={w} data-ok={w === r.q.answer || undefined} onClick={() => pick(w)}>{w}</button>)}</div>
    <p role="status">{r.note || "Đoán càng sớm càng được nhiều sao."}</p>
  </>);
}
export default function Doors() {
  return <Shell title="🚪 Ai sau cánh cửa?" story="Người nhà đang trốn sau cửa. Con đoán xem là ai nhé!">{(done) => <Play onDone={done} />}</Shell>;
}
