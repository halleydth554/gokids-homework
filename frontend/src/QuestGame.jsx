import { useState } from "react";
import Pic, { has } from "./Pic";
import { speak } from "./speak";
import data from "./gameData";
import { units } from "./lessons";

const shuffle = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
const extras = (s) => (s ? s.split(";").map((x) => { const [word, vi] = x.split("|"); return { word, vi }; }) : []);
const unique = (a) => [...new Map(a.map((x) => [x.word, x])).values()];

const listen = (w, pool) => ({ say: w.word, ask: "Nghe rồi chọn đúng nhé!", answer: w.word,
  options: shuffle([w, ...shuffle(pool.filter((x) => x.word !== w.word)).slice(0, 2)]).map((x) => ({ v: x.word, x })) });
const choose = (s) => {
  const p = s.split("|"), last = p[p.length - 1], pic = p.length > 3 && has(last) ? last : null;
  const [ask, answer, ...wrong] = pic ? p.slice(0, -1) : p;
  return { say: ask, ask, pic, answer, options: shuffle([...new Set([answer, ...wrong.filter(Boolean)])]).map((v) => ({ v })) };
};
const build = (s) => {
  const words = s.split(" ");
  let mix = shuffle(words);
  if (mix.join(" ") === s) mix = [...words].reverse();
  return { say: s, ask: "Nghe rồi ghép thành câu:", answer: s, mix };
};

// Bài 1–4: một chặng. Bài 5: 4 chặng theo từng bài + 1 chặng tổng hợp.
function stages(lesson) {
  const id = lesson.id, own = data[id];
  const pool = unique([...lesson.words, ...extras(own.extra)]);
  const part = (d, words) => [...shuffle(words).map((w) => listen(w, pool)), ...d.qs.map(choose), ...d.build.map(build)];
  if (!id.endsWith("l5")) return [part(own, unique([...lesson.words, ...extras(own.extra)]))];
  const prefix = id.slice(0, -1);
  const four = [1, 2, 3, 4].map((n) => {
    const d = data[prefix + n], words = [...units.flatMap((u) => u.lessons).find((l) => l.id === prefix + n).words, ...extras(d.extra)];
    return shuffle(part(d, words));
  });
  return [...four, shuffle(part(own, extras(own.extra)))];
}

export default function QuestGame({ lesson }) {
  const game = data[lesson.id];
  const [all, setAll] = useState(() => stages(lesson));
  const [stage, setStage] = useState(0);
  const [queue, setQueue] = useState(all[0]);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState([]);
  const [note, setNote] = useState("");
  const q = queue[0];
  const go = (n, list) => { setStage(n); setQueue(list[n]); setScore(0); setPicked([]); setNote(""); };
  const again = () => { const list = stages(lesson); setAll(list); go(0, list); };
  const answer = (value) => {
    speechSynthesis.cancel();
    if (value === q.answer) {
      speak([q.answer.length > 1 ? q.answer : q.say]);
      setScore(score + 1); setQueue(queue.slice(1)); setNote("✅ Đúng rồi!");
    } else {
      // Câu sai quay lại cuối hàng
      setQueue([...queue.slice(1), q]); setNote(`Chưa đúng. Đáp án: ${q.answer}`);
    }
    setPicked([]);
  };
  const tap = (i) => {
    const next = [...picked, i];
    setPicked(next); speak([q.mix[i]]);
    if (next.length === q.mix.length) answer(next.map((k) => q.mix[k]).join(" "));
  };
  const total = all[stage].length, last = stage === all.length - 1;
  return (<div className="quest">
    <h3>{game.icon} {game.name}</h3>
    <p>{game.story}</p>
    {all.length > 1 && <p>Chặng {stage + 1}/{all.length}</p>}
    <p className="reward" aria-label={`${score} trên ${total}`}>{game.icon.repeat(score)}{"▫️".repeat(total - score)}</p>
    <p role="status">{note}</p>
    {!q ? (<>
      <p className="big">🎉</p>
      <p>{last ? "Con đã thắng rồi! Giỏi quá!" : "Qua chặng rồi!"}</p>
      <button className="main" onClick={() => (last ? again() : go(stage + 1, all))}>{last ? "Chơi lại" : "Chặng tiếp theo ➜"}</button>
    </>) : (<>
      <p><b>{q.ask}</b> <button aria-label="Nghe" onClick={() => speak([q.say])}>🔊</button></p>
      {q.pic && <Pic name={q.pic} size={140} />}
      {q.mix ? (<>
        <p className="passage">{picked.map((i) => q.mix[i]).join(" ") || "…"}</p>
        {q.mix.map((w, i) => <button key={i} disabled={picked.includes(i)} onClick={() => tap(i)}>{w}</button>)}
        {picked.length > 0 && <button onClick={() => setPicked([])}>Xóa</button>}
      </>) : (
        <div className="choices">{q.options.map(({ v, x }) => (
          <button key={v} aria-label={x ? x.vi : v} onClick={() => answer(v)}>
            {!x ? v : has(v) ? <Pic name={v} size={110} /> : x.vi}</button>))}</div>
      )}
    </>)}
  </div>);
}
