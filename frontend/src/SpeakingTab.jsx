import { useEffect } from "react";
import Recorder from "./Recorder";

// Muốn dùng file thu âm thật: đặt vào src/audio, tên là mã bài (vd: g1u1l5.mp3)
const files = import.meta.glob("./audio/*.mp3", { eager: true, query: "?url", import: "default" });
const read = (lines, rate) => {
  speechSynthesis.cancel();
  lines.forEach((t) => {
    const u = new SpeechSynthesisUtterance(t.replace(/_+/g, "…"));
    u.lang = "en-US"; u.rate = rate; speechSynthesis.speak(u);
  });
};

export default function Speaking({ id, data, busy, onSend }) {
  useEffect(() => () => speechSynthesis.cancel(), []);
  const file = files[`./audio/${id}.mp3`];
  return (<>
    <h3>{data.title}</h3>
    <p>{data.hint}</p>
    {file ? <audio controls src={file} /> : (<div>
      <button onClick={() => read(data.lines, 0.85)}>Nghe mẫu</button>
      <button onClick={() => read(data.lines, 0.6)}>Nghe chậm</button>
      <button onClick={() => speechSynthesis.cancel()}>Dừng</button>
    </div>)}
    <div className="passage">{data.lines.map((t, i) => <button className="say" key={i} onClick={() => read([t], 0.75)}>{t}</button>)}</div>
    <Recorder busy={busy} onSend={onSend} />
  </>);
}
