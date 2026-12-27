// U2L2: thả câu đúng lúc
import { useRef, useState } from "react";
import Pic from "../Pic";
import { Ask, Shell, bad, shuffle, tone, useRounds } from "./common";

const q = (answer, ask, say = ask) => ({ answer, ask, say });
const make = () => [...shuffle([
  q("eyes", "I have two eyes."), q("mouth", "I have a mouth."), q("nose", "This is my nose."),
]), q("fish", "Catch the fish!"), q("eyes", "What are these? They are ___ .", "What are these?"), q("nose", "What's this? It's a ___ .", "What's this?")];
const SWIM = ["eyes", "mouth", "nose", "fish"];

function Play({ onDone }) {
  const r = useRounds(make, onDone);
  const [order] = useState(() => shuffle(SWIM));
  const [casting, setCasting] = useState(false);
  const [got, setGot] = useState([]);
  const pond = useRef();
  if (!r.q) return null;
  const cast = () => {
    if (casting || r.lock) return;
    setCasting(true); tone([600, 400]);
    setTimeout(() => {
      setCasting(false);
      if (!pond.current) return;
      const mid = pond.current.getBoundingClientRect().left + pond.current.clientWidth / 2;
      const near = [...pond.current.querySelectorAll(".swimmer")].map((el) => {
        const b = el.getBoundingClientRect();
        return { w: el.dataset.w, d: Math.abs(b.left + b.width / 2 - mid) };
      }).sort((a, b) => a.d - b.d)[0];
      if (near.d > 45) { bad(); return; }
      if (near.w === r.q.answer) { setGot((g) => [...new Set([...g, near.w])]); r.right("🎣 Câu được rồi!"); }
      else r.wrong(`Câu nhầm ${near.w} rồi, thả lại nhé!`);
    }, 450);
  };
  return (<>
    <Ask r={r} />
    <div className="bigface">👦 {["eyes", "nose", "mouth"].map((w) => (got.includes(w) ? <Pic key={w} name={w} size={46} /> : <span key={w}>❔</span>))}</div>
    <div ref={pond} className="stage pond">
      <div className={`hook${casting ? " down" : ""}`}>🪝</div>
      {order.map((w, i) => (
        <span key={w} className="swimmer" data-w={w} style={{ animationDelay: `${-i * 2}s`, top: 130 + (i % 2) * 20 }}><Pic name={w} size={58} /></span>))}
    </div>
    <button className="main big-btn" onClick={cast}>🎣 Thả câu!</button>
    <p role="status">{r.note || "Đợi bạn cá tới ngay dưới lưỡi câu rồi bấm."}</p>
  </>);
}
export default function Fishing() {
  return <Shell title="🎣 Câu cá mặt cười" story="Câu đúng mắt, mũi, miệng để ghép thành khuôn mặt cho bạn nhỏ!">{(done) => <Play onDone={done} />}</Shell>;
}
