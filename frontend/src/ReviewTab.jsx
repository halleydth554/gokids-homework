import data from "./reviewData";
import Pic from "./Pic";
import Poster from "./Poster";

export default function Review({ id, say }) {
  const r = data[id];
  return (<div className="sheet">
    <Poster id={id} label="Xem poster bài học" />
    <h3>Vocabulary (chạm để nghe)</h3>
    <div className="vocab">{r.v.map(([w, ipa, vi, ex, tr]) => (
      <button className="word" key={w} onClick={() => say(ex ? `${w}. ${ex}` : w)}>
        <Pic name={w} />
        <span><b>{w}</b> {ipa && `/${ipa}/`}<br />{vi}{ex && <><br /><em>{ex}</em> ({tr})</>}</span>
      </button>))}</div>
    <h3>Grammar point</h3>
    {r.g.map(([pattern, explain, examples], i) => (
      <div className="passage" key={i}>
        <b>{pattern}</b><p>{explain}</p>
        {examples.split("|").map((x) => (
          <button key={x} onClick={() => say(x.split(" (")[0])}>{x}</button>))}
      </div>))}
    <h3>Phonics</h3>
    {r.p.split(";").map((row) => { const [letter, ...words] = row.split("|"); return (
      <div className="phonics" key={letter}><b>{letter}</b>
        {words.map((w) => <span className="card" key={w}><Pic name={w.toLowerCase()} />{w}</span>)}
      </div>); })}
  </div>);
}
