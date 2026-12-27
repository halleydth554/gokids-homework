// U3L3: mở rương khóa chữ, tìm em bé
import { useState } from "react";
import Pic from "../Pic";
import { speak } from "../speak";
import { Ask, Shell, bad, shuffle, tone, useRounds } from "./common";

const WORDS = [["brother", "He is my brother."], ["sister", "She is my sister."], ["key", "This is a key."], ["baby", "This is a baby."]];
const make = () => WORDS.map(([w, line]) => {
  let mix = shuffle([...w]);
  if (mix.join("") === w) mix = [...w].reverse();
  return { answer: w, line, mix, ask: "Xếp chữ để mở rương:", say: w };
});

function Play({ onDone }) {
  const r = useRounds(make, onDone);
  const [picked, setPicked] = useState([]);
  if (!r.q) return null;
  const word = picked.map((i) => r.q.mix[i]).join("");
  // chữ sai thì rung và không nhận, bé không phải xóa làm lại
  const tap = (i) => {
    if (r.lock) return;
    if (r.q.mix[i] !== r.q.answer[picked.length]) return bad();
    const list = [...picked, i];
    setPicked(list); tone([450 + list.length * 70]);
    if (list.length === r.q.answer.length) {
      speak([r.q.line]); r.right(`🔓 ${r.q.line}`, 2000);
      setTimeout(() => setPicked([]), 2000);
    }
  };
  return (<>
    <p className="keys">{WORDS.map(([w], i) => <span key={w}>{i < r.n ? "🗝️" : "▫️"}</span>)}</p>
    <Ask r={r} />
    <div className="stage cellar">
      <Pic name={r.q.answer} size={130} />
      <span className="chest">{r.lock ? "🔓" : "🔒"}</span>
    </div>
    <p className="letters">{[...r.q.answer].map((c, i) => <span key={i}>{word[i] || "_"}</span>)}</p>
    {r.q.mix.map((c, i) => <button key={i} data-letter={c} disabled={picked.includes(i)} onClick={() => tap(i)}>{c}</button>)}
    <p role="status">{r.note}</p>
  </>);
}
export default function Chest() {
  return <Shell title="🗝️ Rương khóa chữ" story="Em bé trốn mất rồi! Mở 4 chiếc rương bằng cách xếp chữ để tìm em.">{(done) => <Play onDone={done} />}</Shell>;
}
