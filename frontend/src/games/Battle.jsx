// Unit 1 Lesson 5: đánh trùm Mây Xám, 4 đợt liền nhau
import { useEffect, useState } from "react";
import Pic from "../Pic";
import { speak } from "../speak";
import { Ask, Shell, bad, good, shuffle, tone, useRounds } from "./common";

const FEEL = ["happy", "excited", "sad", "angry", "tired"];
const ACT = ["smile", "jump up high", "cry", "stomp feet", "go to sleep", "clap hands"];

// Đợt 1: mưa cảm xúc, chạm đúng giọt đang rơi
function Rain({ hit, next }) {
  const [targets] = useState(() => shuffle([...FEEL, "cat", "dog", "duck", "ball"]).slice(0, 5));
  const [n, setN] = useState(0);
  const [wave, setWave] = useState(0);
  const want = targets[n];
  const [drops, setDrops] = useState([]);
  useEffect(() => {
    if (!want) return next();
    setDrops(shuffle([want, ...shuffle([...FEEL, "cat", "dog", "duck", "ball"].filter((w) => w !== want)).slice(0, 2)]));
    speak([want]);
  }, [n, wave]);
  if (!want) return null;
  const tap = (w) => {
    if (w === want) { good(); hit(); setN(n + 1); } else { bad(); setWave(wave + 1); }
  };
  return (<>
    <p className="ask"><b>Mưa cảm xúc! Chạm: {want}</b> <button aria-label="Nghe lại" onClick={() => speak([want])}>🔊</button></p>
    <div className="rain">{drops.map((w, i) => (
      <button key={`${n}-${wave}-${w}`} className="drop" style={{ left: `${17 + i * 33}%`, animationDelay: `${-((i * 2) % 3) * 0.9}s` }}
        aria-label={w} data-ok={w === want || undefined} onPointerDown={() => tap(w)}><Pic name={w} size={58} /></button>))}</div>
  </>);
}

// Đợt 2: Mây Xám phóng sét, chọn khiên đúng trước khi hết giờ
const shields = () => shuffle([
  ["sad", "cry", "When I am sad, I ___ ."], ["angry", "stomp feet", "I ___ when I am angry."],
  ["tired", "go to sleep", "When I am tired, I ___ ."], ["happy", "clap hands", "I am happy. I ___ ."],
  ["excited", "jump up high", "I am excited. I ___ ."],
]).slice(0, 4).map(([mood, act, ask]) => ({ ask, say: ask.replace("___ .", "what?"), mood, answer: act,
  options: shuffle([act, ...shuffle(ACT.filter((a) => a !== act && !(mood === "happy" && a === "smile"))).slice(0, 2)]) }));

function Shield({ hit, next }) {
  const r = useRounds(shields, next);
  const [retry, setRetry] = useState(0);
  if (!r.q) return null;
  const pick = (a) => {
    if (r.lock) return;
    if (a === r.q.answer) { hit(); r.right("🛡️ Sét bật ngược lại rồi!"); } else { setRetry(retry + 1); r.wrong(); }
  };
  return (<>
    <p>⚡ Đỡ sét! Chọn khiên đúng ⚡</p>
    <Ask r={r} />
    <Pic name={r.q.mood} size={80} />
    <div className={`fuse${r.lock ? " stop" : ""}`} key={`${r.n}-${retry}`}><i onAnimationEnd={() => !r.lock && (setRetry(retry + 1), r.wrong("⚡ Chậm quá, làm lại nào!"))} /></div>
    <div className="choices">{r.q.options.map((a) => <button key={a} aria-label={a} data-ok={a === r.q.answer || undefined} onClick={() => pick(a)}><Pic name={a} size={64} /><br />{a}</button>)}</div>
    <p role="status">{r.note}</p>
  </>);
}

// Đợt 3: ghép câu thần chú
const spells = () => shuffle(["I am happy", "I feel excited", "I can jump up high", "I cry when I am sad", "I stomp my feet", "I feel tired", "I have a dog"])
  .slice(0, 3).map((s) => {
    let mix = shuffle(s.split(" "));
    if (mix.join(" ") === s) mix = s.split(" ").reverse();
    return { say: s, ask: "Nghe rồi đọc thần chú!", answer: s, mix };
  });

function Spell({ hit, next }) {
  const r = useRounds(spells, next);
  const [picked, setPicked] = useState([]);
  if (!r.q) return null;
  const tap = (i) => {
    if (r.lock) return;
    const list = [...picked, i];
    setPicked(list); tone([500 + list.length * 80]);
    if (list.length < r.q.mix.length) return;
    if (list.map((k) => r.q.mix[k]).join(" ") === r.q.answer) { hit(); speak([r.q.answer]); r.right("✨ Thần chú trúng đích!", 1600); setTimeout(() => setPicked([]), 1600); }
    else { r.wrong(); setPicked([]); }
  };
  return (<>
    <Ask r={r} />
    <p className="passage">{picked.map((i) => r.q.mix[i]).join(" ") || "…"}</p>
    {r.q.mix.map((w, i) => <button key={i} data-word={w} disabled={picked.includes(i)} onClick={() => tap(i)}>{w}</button>)}
    <p role="status">{r.note}</p>
  </>);
}

// Đợt 4: nạp cầu vồng
function Rainbow({ hit, next }) {
  const [power, setPower] = useState(0);
  const words = ["happy", "excited", "smile", "clap hands", "jump up high"];
  const press = () => {
    if (power >= 15) return;
    const p = power + 1;
    setPower(p); tone([300 + p * 40]);
    if (p % 3 === 1) speak([words[Math.floor(p / 3)]]);
    if (p === 15) { hit(); good(); setTimeout(next, 1800); }
  };
  return (<>
    <p className="ask"><b>Đòn cuối! Bấm thật nhanh để nạp cầu vồng!</b></p>
    {power >= 15 && <p className="rainbow">🌈</p>}
    <div className="meter"><i style={{ width: `${(power / 15) * 100}%` }} /></div>
    <button className="main orb" data-ok onClick={press}>🌈<br />{power < 15 ? words[Math.floor(power / 3)] : "BÙM!"}</button>
  </>);
}

const PHASES = [Rain, Shield, Spell, Rainbow];
const MAX = 5 + 4 + 3 + 1;

function Play({ onDone }) {
  const [phase, setPhase] = useState(0);
  const [dmg, setDmg] = useState(0);
  const Phase = PHASES[phase];
  const hit = () => setDmg((d) => d + 1);
  const next = () => (phase === PHASES.length - 1 ? onDone() : setPhase(phase + 1));
  return (<>
    <div className="arena" style={{ filter: `saturate(${0.3 + (dmg / MAX) * 1.2})` }}>
      <div className="meter hp" aria-label="Máu Mây Xám"><i style={{ width: `${100 - (dmg / MAX) * 100}%` }} /></div>
      <span className="boss" key={dmg}>{dmg >= MAX ? "☀️" : dmg > MAX / 2 ? "🌧️" : "⛈️"}</span>
      {dmg > 0 && <span className="zap" key={`z${dmg}`}>✨</span>}
      <Pic name={dmg >= MAX ? "jump up high" : "happy"} size={56} />
      <p>Đợt {phase + 1}/4</p>
    </div>
    <Phase hit={hit} next={next} />
  </>);
}

export default function Battle() {
  return <Shell title="⚔️ Đại chiến Mây Xám" story="Mây Xám cướp hết niềm vui của đảo! Vượt 4 đợt tấn công để đem cầu vồng trở lại.">{(done) => <Play onDone={done} />}</Shell>;
}
