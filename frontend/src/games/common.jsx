import { useEffect, useRef, useState } from "react";
import { speak } from "../speak";

export const shuffle = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);

// Tiếng "ting" / "bụp" tạo bằng WebAudio, không cần file âm thanh
let ctx;
export const unlockAudio = () => {
  const A = window.AudioContext || window.webkitAudioContext;
  if (!A) return;
  ctx = ctx || new A();
  ctx.resume();
};
export const tone = (freqs, gap = 0.09, type = "triangle") => {
  if (!ctx) return;
  freqs.forEach((f, i) => {
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + i * gap;
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(0.18, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.25);
  });
};
export const good = () => tone([523, 659, 784]);
export const bad = () => tone([220, 175], 0.14, "sine");

// Lần lượt đi qua các câu; câu sai thì ở lại để làm lại
export function useRounds(make, onDone) {
  const [list] = useState(make);
  const [n, setN] = useState(0);
  const [note, setNote] = useState("");
  const [lock, setLock] = useState(false);
  const q = list[n];
  useEffect(() => { if (q) speak([q.say]); }, [n]);
  const right = (text = "✅ Đúng rồi!", wait = 900) => {
    good(); setNote(text); setLock(true);
    setTimeout(() => { setLock(false); setNote(""); if (n + 1 >= list.length) onDone(); setN(n + 1); }, wait);
  };
  const wrong = (text = "Chưa đúng, thử lại nhé!") => { bad(); setNote(text); speak([q.say]); };
  return { q, n, total: list.length, note, lock, right, wrong };
}

export function Ask({ r }) {
  return (<>
    <p className="count">{Math.min(r.n + 1, r.total)}/{r.total}</p>
    <p className="ask"><b>{r.q.ask}</b> <button aria-label="Nghe lại" onClick={() => speak([r.q.say])}>🔊</button></p>
  </>);
}

// Màn mở đầu + màn chiến thắng. Phải bấm "Bắt đầu" thì điện thoại mới cho phát tiếng.
export function Shell({ title, story, children }) {
  const [state, setState] = useState("intro");
  const [round, setRound] = useState(0);
  const start = () => { unlockAudio(); setRound(round + 1); setState("play"); };
  useEffect(() => () => speechSynthesis.cancel(), []);
  // Vào chơi thì cuộn game lên đầu màn hình điện thoại
  const box = useRef();
  useEffect(() => { if (state === "play") box.current.scrollIntoView({ behavior: "smooth" }); }, [round]);
  return (<div className="game" ref={box}>
    <h3>{title}</h3>
    {state === "play" ? <div key={round}>{children(() => setState("win"))}</div> : (<>
      <p>{state === "win" ? "🎉 Con đã thắng rồi! Giỏi quá!" : story}</p>
      <button className="main" onClick={start}>{state === "win" ? "Chơi lại" : "Bắt đầu ▶"}</button>
    </>)}
  </div>);
}
