import { useEffect, useRef, useState } from "react";
import Pic from "../Pic";
import { Ask, Shell, shuffle, tone, useRounds } from "./common";

const W = 5, H = 6;
const DIRS = { up: [0, -1, "down"], down: [0, 1, "up"], left: [-1, 0, "right"], right: [1, 0, "left"] };

// Đào mê cung ngẫu nhiên, sau đó phá thêm vài bức tường cho dễ đi
function dig() {
  const open = Array.from({ length: W * H }, () => ({}));
  const link = (i, d) => { const [dx, dy, back] = DIRS[d]; const j = i + dx + dy * W; open[i][d] = true; open[j][back] = true; };
  const near = (i) => Object.keys(DIRS).filter((d) => {
    const x = (i % W) + DIRS[d][0], y = Math.floor(i / W) + DIRS[d][1];
    return x >= 0 && x < W && y >= 0 && y < H;
  });
  const seen = new Set([0]), stack = [0];
  while (stack.length) {
    const i = stack.at(-1);
    const d = shuffle(near(i)).find((k) => !seen.has(i + DIRS[k][0] + DIRS[k][1] * W));
    if (!d) { stack.pop(); continue; }
    link(i, d); const j = i + DIRS[d][0] + DIRS[d][1] * W; seen.add(j); stack.push(j);
  }
  for (let k = 0; k < 2; k++) { const i = Math.floor(Math.random() * W * H); link(i, shuffle(near(i))[0]); }
  return open;
}

// Hình chỉ đặt ở ngõ cụt để không bao giờ chắn đường tới hình khác
const deadEnds = (maze) => maze.map((c, i) => [c, i]).filter(([c]) => Object.keys(c).length === 1).map(([, i]) => i);
function carve() {
  let maze = dig();
  while (deadEnds(maze).length < 4) maze = dig();
  return maze;
}

const q = (ask, answer, wrong, say = ask) => ({ ask, say, answer, options: [answer, ...wrong] });
const make = (count) => () => shuffle([
  q("What do you do when you are sad?", "cry", ["stomp feet", "smile"]),
  q("What do you do when you are angry?", "stomp feet", ["smile", "go to sleep"]),
  q("Tìm: angry", "angry", ["happy", "tired"], "angry"),
  q("I ___ my feet when I am angry.", "stomp feet", ["cry", "smile"], "I stomp my feet when I am angry."),
  q("I cry when I am ___ .", "sad", ["happy", "excited"], "I cry when I am sad."),
  q("I stomp my feet when I am ___ .", "angry", ["happy", "tired"], "I stomp my feet when I am angry."),
]).slice(0, count);

function Play({ count, onDone }) {
  const r = useRounds(make(count), onDone);
  const [maze] = useState(carve);
  const [cat, setCat] = useState(0);
  const [places, setPlaces] = useState({});
  const start = useRef();
  const move = useRef();
  if (r.q && !places[r.n]) places[r.n] = shuffle(deadEnds(maze).filter((s) => s !== cat)).slice(0, 3);
  // Đi thẳng đến khi gặp ngã rẽ, tường, hoặc một bức hình
  move.current = (d) => {
    if (!r.q || r.lock) return;
    let i = cat;
    while (maze[i][d]) {
      i += DIRS[d][0] + DIRS[d][1] * W;
      if (places[r.n].includes(i) || Object.keys(maze[i]).length !== 2 || !maze[i][d]) break;
    }
    if (i === cat) return;
    setCat(i); tone([440]);
    const k = places[r.n].indexOf(i);
    if (k < 0) return;
    if (r.q.options[k] === r.q.answer) r.right("✅ Mèo con vui quá!"); else r.wrong("Chưa đúng, dắt mèo đi tìm hình khác nhé!");
  };
  useEffect(() => {
    const f = (e) => { const d = e.key.replace("Arrow", "").toLowerCase(); if (e.key.startsWith("Arrow") && DIRS[d]) { e.preventDefault(); move.current(d); } };
    addEventListener("keydown", f);
    return () => removeEventListener("keydown", f);
  }, []);
  if (!r.q) return null;
  const swipe = (e) => {
    if (!start.current) return;
    const dx = e.clientX - start.current[0], dy = e.clientY - start.current[1];
    start.current = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
    move.current(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : dy > 0 ? "down" : "up");
  };
  return (<>
    <Ask r={r} />
    <div className="stage maze" data-cat={cat} onPointerDown={(e) => { start.current = [e.clientX, e.clientY]; }} onPointerUp={swipe}>
      {maze.map((c, i) => {
        const k = places[r.n].indexOf(i);
        return (<div key={i} className={["cell", ...Object.keys(DIRS).filter((d) => !c[d]).map((d) => `w-${d}`)].join(" ")}>
          {i === cat ? <Pic name="cat" size={42} /> : k >= 0 ? <Pic name={r.q.options[k]} size={46} /> : null}
        </div>);
      })}
    </div>
    <div className="pad">{[["left", "⬅"], ["up", "⬆"], ["down", "⬇"], ["right", "➡"]].map(([d, a]) => <button key={d} aria-label={d} onClick={() => move.current(d)}>{a}</button>)}</div>
    <p role="status">{r.note}</p>
  </>);
}

export default function Maze() {
  return <Shell title="🐱 Mê cung mèo con" story="Vuốt trên mê cung (hoặc bấm mũi tên) để dắt mèo con tới đáp án đúng.">{(done) => <Play count={5} onDone={done} />}</Shell>;
}
