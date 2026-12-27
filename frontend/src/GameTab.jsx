import { useState } from "react";
import Pic, { has } from "./Pic";
import { speak } from "./speak";

// Lật thẻ: ghép hình (hoặc nghĩa tiếng Việt nếu chưa có hình) với từ của bài
const shuffle = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
const deal = (words) => shuffle(shuffle([...new Map(words.map((x) => [x.word, x])).values()]).slice(0, 6)
  .flatMap(({ word: w, vi }) => [{ w, vi, pic: true }, { w }]));

export default function Game({ words }) {
  const [cards, setCards] = useState(() => deal(words));
  const [open, setOpen] = useState([]);
  const [done, setDone] = useState([]);
  const [turns, setTurns] = useState(0);
  const flip = (i) => {
    if (open.length === 2 || open.includes(i) || done.includes(cards[i].w)) return;
    speak([cards[i].w]);
    const next = [...open, i];
    setOpen(next);
    if (next.length < 2) return;
    setTurns((t) => t + 1);
    if (cards[next[0]].w === cards[i].w) { setDone((d) => [...d, cards[i].w]); setOpen([]); }
    else setTimeout(() => setOpen([]), 1200);
  };
  const again = () => { setCards(deal(words)); setOpen([]); setDone([]); setTurns(0); };
  const win = done.length * 2 === cards.length;
  return (<>
    <h3>Lật thẻ tìm cặp</h3>
    <p>Lật 2 thẻ, ghép hình hoặc nghĩa với đúng từ tiếng Anh nhé!</p>
    <div className="memory">{cards.map((c, i) => {
      const found = done.includes(c.w), up = found || open.includes(i);
      return (<button key={i} className={found ? "found" : up ? "" : "main"} aria-label={up ? c.w : `Thẻ ${i + 1}`} onClick={() => flip(i)}>
        {!up ? "?" : !c.pic ? c.w : has(c.w) ? <Pic name={c.w} size={80} /> : <i>{c.vi}</i>}</button>);
    })}</div>
    <p role="status">{win ? `🎉 Giỏi quá! Con hoàn thành sau ${turns} lượt.` : `Đã tìm được ${done.length}/${cards.length / 2} cặp`}</p>
    <button onClick={again}>Chơi lại</button>
  </>);
}
