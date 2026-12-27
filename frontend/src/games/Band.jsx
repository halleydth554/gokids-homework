import { useState } from "react";
import Pic from "../Pic";
import { Ask, Shell, shuffle, tone, useRounds } from "./common";

const WORDS = ["happy", "smile", "clap hands", "hello"];
const BAND = ["🥁", "🎸", "🎹", "🎺", "🎻"];
const make = (count) => () => {
  const all = [
    ...WORDS.map((w) => ({ say: w, ask: "Nghe rồi chạm nốt đúng!", answer: w })),
    { say: "I am happy.", ask: "I am happy.", answer: "happy" },
    { say: "I clap my hands.", ask: "I clap my hands.", answer: "clap hands" },
    { say: "Hello!", ask: "Hello!", answer: "hello" },
    { say: "I smile.", ask: "I smile.", answer: "smile" },
  ];
  return shuffle(all).slice(0, count);
};

function Play({ count, onDone }) {
  const [combo, setCombo] = useState(0);
  const [miss, setMiss] = useState(0);
  const r = useRounds(make(count), onDone);
  const [lanes, setLanes] = useState({});
  if (!r.q) return null;
  lanes[r.n] ||= shuffle([r.q.answer, ...shuffle(WORDS.filter((w) => w !== r.q.answer)).slice(0, 2)]);
  const tap = (w) => {
    if (r.lock) return;
    if (w === r.q.answer) { setCombo(combo + 1); tone([392, 523, 659, 784].slice(0, 2 + Math.min(combo, 2))); r.right(); }
    else { setCombo(0); setMiss(miss + 1); r.wrong(); }
  };
  return (<>
    <Ask r={r} />
    <p className={combo ? "band" : "band hint"} aria-label="Ban nhạc">{BAND.slice(0, Math.min(combo, BAND.length)).map((x) => <span key={x}>{x}</span>)}{!combo && "Đúng liên tiếp để gọi nhạc cụ!"}</p>
    <div className="stage lanes">
      {lanes[r.n].map((w, i) => (
        <div className="lane" key={`${r.n}-${miss}-${w}`}>
          <button className="note-fall" style={{ animationDelay: `${i * 0.7 - 2.2}s` }} aria-label={w} onPointerDown={() => tap(w)}><Pic name={w} size={70} /></button>
        </div>))}
    </div>
    <p role="status">{r.note}</p>
  </>);
}

export default function Band() {
  return <Shell title="🥁 Ban nhạc vui vẻ" story="Nghe cô gọi, chạm đúng nốt nhạc đang rơi để lập ban nhạc!">{(done) => <Play count={8} onDone={done} />}</Shell>;
}
