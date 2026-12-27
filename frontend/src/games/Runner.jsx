// U2L4: chạy, nhảy qua vật cản, nhặt đúng từ
import { useEffect, useRef, useState } from "react";
import Pic from "../Pic";
import { Ask, Shell, bad, shuffle, tone, useRounds } from "./common";

const q = (answer, ask, say = ask) => ({ answer, ask, say });
const make = () => shuffle([
  q("legs", "Nhặt: legs"), q("hat", "Nhặt: hat"), q("run", "I can ___ . (chạy)", "I can run."),
  q("jump", "I can ___ . (nhảy)", "I can jump."), q("legs", "I have two ___ .", "I have two legs."), q("hat", "I wear a ___ .", "I wear a hat."),
]).map((x) => ({ ...x, say: x.say.replace("Nhặt: ", "") }));
const WORDS = ["legs", "run", "jump", "hat"];

function Play({ onDone }) {
  const r = useRounds(make, onDone);
  const [item, setItem] = useState({ x: 110, w: null });
  const [air, setAir] = useState(false);
  const live = useRef({});
  live.current = { r, air, item };
  const jump = () => {
    if (live.current.air) return;
    setAir(true); tone([350, 700]);
    setTimeout(() => setAir(false), 900);
  };
  useEffect(() => {
    let turn = 0;
    const spawn = () => {
      const want = live.current.r.q?.answer;
      // cứ 2 lượt thì chắc chắn có 1 lần ra hình đúng
      const w = turn++ % 2 ? want : shuffle(WORDS.filter((v) => v !== want))[0];
      return { x: 108, w };
    };
    let cur = { x: 108, w: null };
    const t = setInterval(() => {
      const { r, air } = live.current;
      if (!r.q) return;
      if (r.lock) { cur = { x: 108, w: null }; return setItem(cur); }
      if (!cur.w) cur = spawn();
      cur = { ...cur, x: cur.x - 1.6 };
      if (!cur.hit && !air && cur.x < 24 && cur.x > 10) {
        cur.hit = true;
        if (cur.w === r.q.answer) r.right("⭐ Nhặt được rồi!");
        else { bad(); r.wrong("Ối, vấp rồi! Gặp hình sai thì nhảy qua nhé."); }
        cur.w = null;
      }
      if (cur.x < -10) cur = { x: 108, w: null };
      setItem(cur);
    }, 50);
    const key = (e) => { if (e.code === "Space" || e.key === "ArrowUp") { e.preventDefault(); jump(); } };
    addEventListener("keydown", key);
    return () => { clearInterval(t); removeEventListener("keydown", key); };
  }, []);
  if (!r.q) return null;
  return (<>
    <Ask r={r} />
    <div className="stage track" onPointerDown={jump}>
      <span className="sun">☀️</span>
      <div className={`hero-run${air ? " air" : ""}`}><Pic name={air ? "jump" : "run"} size={70} /></div>
      {item.w && <div className="obstacle" data-w={item.w} style={{ left: `${item.x}%` }}><Pic name={item.w} size={58} /></div>}
    </div>
    <button className="main big-btn" onPointerDown={jump}>⬆ Jump!</button>
    <p role="status">{r.note || "Hình đúng thì chạy vào nhặt, hình sai thì nhảy qua."}</p>
  </>);
}
export default function Runner() {
  return <Shell title="🏃 Đường đua siêu nhân" story="Siêu nhân nhí đang chạy! Nhặt đúng hình, nhảy qua hình sai.">{(done) => <Play onDone={done} />}</Shell>;
}
