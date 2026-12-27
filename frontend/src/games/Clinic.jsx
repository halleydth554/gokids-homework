// U2L5: phòng khám quái vật
import { useState } from "react";
import Pic from "../Pic";
import { speak } from "../speak";
import { Ask, Shell, good, shuffle, tone, useRounds } from "./common";

const PATIENTS = [
  { m: "👾", name: "Bim", need: [["eyes", "I can't see! I need my eyes.", 2], ["ears", "I can't hear! I need my ears.", 2], ["nose", "I can't smell! I need my nose.", 1]] },
  { m: "👹", name: "Momo", need: [["arms", "I can't clap! I need my arms.", 2], ["legs", "I can't run! I need my legs.", 2], ["mouth", "I can't eat! I need my mouth.", 1]] },
  { m: "👽", name: "Zuzu", need: [["feet", "I want to jump! I need my feet.", 2], ["hair", "I want to wash my hair.", 1], ["hat", "I want to wear a hat.", 1]] },
];
const ALL = ["eyes", "ears", "nose", "mouth", "arms", "legs", "feet", "hair", "hat", "head"];

function Treat({ patient, done }) {
  const r = useRounds(() => patient.need.map(([w, say, count]) => ({ ask: say, say, answer: w, count,
    options: shuffle([w, ...shuffle(ALL.filter((x) => x !== w)).slice(0, 3)]) })), () => setCheck(true));
  const [check, setCheck] = useState(false);
  const [fixed, setFixed] = useState([]);
  const [xray, setXray] = useState(false);
  const pick = (w) => {
    if (r.lock) return;
    if (w !== r.q.answer) return r.wrong("Ui da! Không phải bộ phận đó.");
    setFixed((f) => [...f, w]); r.right("💊 Đỡ rồi!");
  };
  return (<>
    <div className={`stage ward${xray ? " xray" : ""}${check ? " alive" : ""}`}>
      <span className={`monster${check ? "" : " sick"}`}>{patient.m}</span>
      <div className="fixed">{fixed.map((w) => <Pic key={w} name={w} size={44} />)}</div>
    </div>
    {check ? (<>
      {/* Khám lại: đếm số lượng */}
      <Count patient={patient} done={done} />
    </>) : r.q && (<>
      <Ask r={r} />
      <button onClick={() => { setXray(!xray); tone([900, 1200]); }}>🩻 Máy X-quang</button>
      <div className="choices">{r.q.options.map((w) => (
        <button key={w} aria-label={w} data-ok={w === r.q.answer || undefined} onClick={() => pick(w)}><Pic name={w} size={64} />{xray && <><br />{w}</>}</button>))}</div>
      <p role="status">{r.note}</p>
    </>)}
  </>);
}

function Count({ patient, done }) {
  const [w, , n] = patient.need[0];
  const [note, setNote] = useState("");
  const answer = n === 2 ? `I have two ${w}.` : `I have one ${w}.`;
  const wrong = `I have one ${({ eyes: "eye", arms: "arm", feet: "foot" })[w]}.`;
  const [opts] = useState(() => shuffle([answer, wrong]));
  return (<>
    <p className="ask"><b>{patient.name} khỏe rồi! Bạn ấy nói gì?</b></p>
    <p>{Array.from({ length: n }, () => ({ eyes: "👁️", arms: "💪", feet: "🦶" })[w]).join(" ")}</p>
    <div className="choices">{opts.map((o) => <button key={o} data-ok={o === answer || undefined} onClick={() => {
      if (o !== answer) return setNote("Đếm lại nhé!");
      good(); speak([o]); setNote("❤️ Cảm ơn bác sĩ!"); setTimeout(done, 1500);
    }}>{o}</button>)}</div>
    <p role="status">{note}</p>
  </>);
}

function Play({ onDone }) {
  const [n, setN] = useState(0);
  return (<>
    <p className="queue">{PATIENTS.map((p, i) => <span key={p.name} className={i === n ? "now" : ""}>{i < n ? "😄" : p.m}</span>)}</p>
    <p>Bệnh nhân {n + 1}/3: {PATIENTS[n].name}</p>
    <Treat key={n} patient={PATIENTS[n]} done={() => (n === PATIENTS.length - 1 ? onDone() : setN(n + 1))} />
  </>);
}
export default function Clinic() {
  return <Shell title="🏥 Phòng khám quái vật" story="Ba bạn quái vật bị mất bộ phận. Bác sĩ nhí nghe bệnh và chữa cho các bạn nhé!">{(done) => <Play onDone={done} />}</Shell>;
}
