import { useState } from "react";
import Pic, { Q } from "./Pic";

const norm = (t) => t.toLowerCase().replace(/’/g, "'").replace(/[.!?,]/g, "").replace(/\s+/g, " ").trim();

function parse(line) {
  if (line[0] === ">") {
    const answer = line.slice(1), words = answer.split(" ");
    let parts = [...words].sort(() => Math.random() - 0.5);
    if (parts.join(" ") === answer) parts = [...words.slice(1), words[0]];
    return { q: parts.join(" / "), parts, answer };
  }
  const [q, options, answer] = line.split("~");
  return { q, options: options ? options.split("/") : null, answer };
}

export default function Exercise({ ex, onSubmit }) {
  const [items] = useState(() => ex.items.map(parse));
  const [given, setGiven] = useState({});
  const [used, setUsed] = useState({});
  const [sent, setSent] = useState(false);
  const value = (i) => (items[i].parts ? (used[i] || []).map((k) => items[i].parts[k]).join(" ") : given[i] || "");
  const ok = (i) => items[i].answer.split("|").some((a) => norm(value(i)) === norm(a));
  const submit = async () => {
    const answers = items.map((it, i) => ({ q: it.q, given: value(i).replace(/[\[\]]/g, ""), ok: ok(i) }));
    if (await onSubmit(answers)) setSent(true);
  };
  return (<div className="sheet">
    <p>{ex.hint}</p>
    {ex.box && <p className="box">{ex.box}</p>}
    {ex.passage && <p className="passage">{ex.passage}</p>}
    <ol>{items.map((it, i) => (
      <li key={i} className={sent ? (ok(i) ? "right" : "wrong") : ""}>
        {it.parts ? (<>
          <div className="line">{value(i) || "…"}</div>
          {it.parts.map((w, k) => <button key={k} disabled={sent || (used[i] || []).includes(k)} onClick={() => setUsed({ ...used, [i]: [...(used[i] || []), k] })}>{w}</button>)}
          {!sent && <button onClick={() => setUsed({ ...used, [i]: [] })}>↺ Xếp lại</button>}
        </>) : (<>
          <Q text={it.q} />
          {it.options ? it.options.map((o) => <button key={o} disabled={sent} className={given[i] === o ? "main" : ""} onClick={() => setGiven({ ...given, [i]: o })}>{o[0] === "[" ? <Pic name={o.slice(1, -1)} /> : o}</button>)
            : <input aria-label={`Câu ${i + 1}`} disabled={sent} value={given[i] || ""} autoComplete="off" autoCapitalize="off" onChange={(e) => setGiven({ ...given, [i]: e.target.value })} />}
        </>)}
        {sent && <b> {ok(i) ? "✓" : `✗ Đáp án: ${it.answer.replace(/[\[\]]/g, "").replace(/\|/g, " hoặc ")}`}</b>}
      </li>))}
    </ol>
    {sent ? <p role="status">Con đúng {items.filter((_, i) => ok(i)).length}/{items.length} câu. Cô đã nhận được bài.</p>
      : <button className="main" disabled={items.some((_, i) => !value(i).trim())} onClick={submit}>Nộp bài</button>}
  </div>);
}
