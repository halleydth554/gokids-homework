import { useRef, useState } from "react";
import Pic from "../Pic";
import { Ask, Shell, shuffle, useRounds } from "./common";

const THINGS = ["duck", "dog", "tired", "go to sleep", "cry", "jump up high"];
const find = (w, ask = `Soi đèn tìm: ${w}`, say = `Find: ${w}.`) => ({ ask, say, answer: w });
const make = (count) => () => shuffle([
  find("duck"), find("dog"), find("tired"), find("go to sleep"),
  find("tired", "How do you feel? I feel ___ .", "I feel tired."),
  find("go to sleep", "What do you do when you are tired?", "What do you do when you are tired?"),
  find("dog", "I have a ___ . (con chó)", "I have a dog."),
]).slice(0, count);

// 6 ô cố định, xê dịch ngẫu nhiên, để hình không đè lên nhau
const scatter = () => shuffle(THINGS).map((w, i) => ({ w, x: 18 + (i % 2) * 58 + Math.random() * 8 - 2, y: 14 + Math.floor(i / 2) * 32 + Math.random() * 8 }));

function Play({ count, onDone }) {
  const r = useRounds(make(count), onDone);
  const [spots, setSpots] = useState({});
  const box = useRef();
  const [found, setFound] = useState(false);
  if (!r.q) return null;
  spots[r.n] ||= scatter();
  const shine = (e) => {
    const b = box.current.getBoundingClientRect();
    box.current.style.setProperty("--x", `${e.clientX - b.left}px`);
    box.current.style.setProperty("--y", `${e.clientY - b.top}px`);
  };
  const pick = (w) => {
    if (r.lock) return;
    if (w !== r.q.answer) return r.wrong("Chưa phải, soi tiếp nhé!");
    setFound(true);
    setTimeout(() => setFound(false), 900);
    r.right("✅ Tìm thấy rồi!");
  };
  return (<>
    <Ask r={r} />
    <div ref={box} className={`stage night${found ? " lit" : ""}`} onPointerDown={shine} onPointerMove={shine}>
      {spots[r.n].map(({ w, x, y }) => (
        <button key={w} className="hidden-thing" style={{ left: `${x}%`, top: `${y}%` }} aria-label={w} onClick={() => pick(w)}><Pic name={w} size={66} /></button>))}
      <div className="dark" />
    </div>
    <p role="status">{r.note || "Rê ngón tay để soi đèn, chạm vào hình đúng."}</p>
  </>);
}

export default function Flashlight() {
  return <Shell title="🔦 Đèn pin trong đêm" story="Trời tối rồi! Soi đèn tìm các bạn nhỏ để đưa các bạn đi ngủ.">{(done) => <Play count={6} onDone={done} />}</Shell>;
}
