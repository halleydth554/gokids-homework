// U3L5: cờ tỷ phú gia đình
import { useState } from "react";
import Pic from "../Pic";
import { speak } from "../speak";
import { Ask, Shell, good, shuffle, tone, useRounds } from "./common";

// Mỗi trạm đón một người, ôn theo bài 1 → 4
const STOPS = [
  { at: 2, who: "mother", place: "🏫", q: { ask: "Who's this? This is my ___ .", say: "This is my mother.", pic: "mother", answer: "mother", wrong: ["father", "sister"] } },
  { at: 4, who: "father", place: "🏢", q: { ask: "Nghe rồi ghép câu:", say: "This is my father", build: true } },
  { at: 7, who: "grandmother", place: "🌷", q: { ask: "She is ___ .", say: "She is old.", pic: "grandmother", answer: "old", wrong: ["young", "tall"] } },
  { at: 9, who: "grandfather", place: "🎣", q: { ask: "Nghe rồi ghép câu:", say: "This is my grandfather", build: true } },
  { at: 11, who: "sister", place: "🛝", q: { ask: "___ is my sister.", say: "She is my sister.", pic: "sister", answer: "She", wrong: ["He", "They"] } },
  { at: 13, who: "brother", place: "⚽", q: { ask: "Nghe rồi ghép câu:", say: "He is my brother", build: true } },
  { at: 15, who: "baby", place: "🧸", q: { ask: "Nghe rồi ghép câu:", say: "He is a tall boy", build: true } },
];
const END = 17;
const PATH = [...Array(END + 1)].map((_, i) => { const row = Math.floor(i / 6); return { row, col: row % 2 ? 5 - (i % 6) : i % 6 }; });

function Challenge({ stop, done }) {
  const r = useRounds(() => {
    const q = stop.q;
    if (!q.build) return [{ ...q, options: shuffle([q.answer, ...q.wrong]) }];
    let mix = shuffle(q.say.split(" "));
    if (mix.join(" ") === q.say) mix.reverse();
    return [{ ...q, answer: q.say, mix }];
  }, done);
  const [picked, setPicked] = useState([]);
  if (!r.q) return null;
  const answer = (v) => {
    if (r.lock) return;
    if (v !== r.q.answer) { setPicked([]); return r.wrong(); }
    speak([r.q.say]); r.right(`💛 Đón được ${stop.who} rồi!`, 1500);
  };
  const tap = (i) => {
    const list = [...picked, i];
    setPicked(list); tone([500 + list.length * 70]);
    if (list.length === r.q.mix.length) answer(list.map((k) => r.q.mix[k]).join(" "));
  };
  return (<div className="popup">
    <Pic name={r.q.pic || stop.who} size={110} />
    <Ask r={r} />
    {r.q.build ? (<>
      <p className="passage">{picked.map((i) => r.q.mix[i]).join(" ") || "…"}</p>
      {r.q.mix.map((w, i) => <button key={i} data-word={w} disabled={picked.includes(i)} onClick={() => tap(i)}>{w}</button>)}
    </>) : <div className="choices">{r.q.options.map((o) => <button key={o} data-ok={o === r.q.answer || undefined} onClick={() => answer(o)}>{o}</button>)}</div>}
    <p role="status">{r.note}</p>
  </div>);
}

function Play({ onDone }) {
  const [pos, setPos] = useState(0);
  const [dice, setDice] = useState("🎲");
  const [moving, setMoving] = useState(false);
  const [stop, setStop] = useState(null);
  const [got, setGot] = useState([]);
  const roll = () => {
    if (moving || stop) return;
    setMoving(true);
    const n = 1 + Math.floor(Math.random() * 3);
    // không đi quá trạm chưa đón, nên không ai bị bỏ sót
    const next = STOPS.find((s) => !got.includes(s.who));
    const target = Math.min(pos + n, next ? next.at : END);
    setDice(`🎲 ${n}`); tone([300, 400, 500]);
    let p = pos;
    const t = setInterval(() => {
      if (p < target) { p++; setPos(p); tone([600]); return; }
      clearInterval(t); setMoving(false);
      if (next && p === next.at) setStop(next);
      else if (p === END) { good(); speak(["I love my family!"]); setTimeout(onDone, 2500); }
    }, 350);
  };
  return (<>
    <p className="album">{STOPS.map((s) => (got.includes(s.who) ? <Pic key={s.who} name={s.who} size={40} /> : <span key={s.who}>❔</span>))}</p>
    {stop ? <Challenge stop={stop} done={() => { setGot((g) => [...g, stop.who]); setStop(null); }} /> : (<>
      <div className="board">{PATH.map((c, i) => {
        const s = STOPS.find((x) => x.at === i);
        return (<div key={i} className={`tile${s ? " special" : ""}`} style={{ gridRow: c.row + 1, gridColumn: c.col + 1 }}>
          {i === pos ? <span className="token">🚌</span> : i === END ? "🏠" : i === 0 ? "🚩" : s ? (got.includes(s.who) ? "✅" : s.place) : ""}
        </div>);
      })}</div>
      {pos === END ? <><p className="ask"><b>📸 I love my family!</b></p><Pic name="family" size={200} /></> :
        <button className="main orb" data-roll onClick={roll} disabled={moving}>{dice}<br />Tung xúc xắc</button>}
    </>)}
  </>);
}
export default function Board() {
  return <Shell title="🎲 Chuyến xe đón cả nhà" story="Lái xe đi quanh thị trấn, đón đủ 7 người thân rồi về nhà chụp ảnh!">{(done) => <Play onDone={done} />}</Shell>;
}
