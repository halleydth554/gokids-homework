import { useEffect, useRef, useState } from "react";

export default function Recorder({ busy, onSend }) {
  const view = useRef(), rec = useRef(), stream = useRef(), timer = useRef();
  const [state, setState] = useState("idle");
  const [clip, setClip] = useState(null);
  const [err, setErr] = useState("");
  const off = () => { clearTimeout(timer.current); stream.current?.getTracks().forEach((t) => t.stop()); };
  useEffect(() => off, []);
  const start = async () => {
    try {
      setErr(""); setClip(null);
      stream.current = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: 640 }, audio: true });
      view.current.srcObject = stream.current;
      const r = new MediaRecorder(stream.current, { videoBitsPerSecond: 1000000 });
      const chunks = [];
      r.ondataavailable = (e) => chunks.push(e.data);
      r.onstop = () => {
        const blob = new Blob(chunks, { type: r.mimeType.split(";")[0] });
        setClip({ blob, url: URL.createObjectURL(blob) }); setState("done"); off();
      };
      rec.current = r; r.start(); setState("rec");
      timer.current = setTimeout(() => r.state === "recording" && r.stop(), 60000);
    } catch { off(); setErr("Không mở được camera. Hãy cho phép camera và micro, mở bằng Chrome hoặc Safari."); }
  };
  return (<div>
    <video ref={view} autoPlay muted playsInline hidden={state !== "rec"} />
    {clip && <video src={clip.url} controls playsInline />}
    <div>
      {state === "rec" ? <button className="main" onClick={() => rec.current.stop()}>Dừng quay</button>
        : <button onClick={start} disabled={busy}>{clip ? "Quay lại" : "Bắt đầu quay (tối đa 60 giây)"}</button>}
      {clip && state === "done" && <button className="main" disabled={busy} onClick={() => onSend(clip.blob)}>Gửi cho cô</button>}
    </div>
    <p role="alert">{err}</p>
  </div>);
}
