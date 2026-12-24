import { useEffect, useState } from "react";
import { units } from "./lessons";
import { Q } from "./Pic";
import hw from "./homework";
import speaking from "./speakingData";
import { api } from "./api";
import tests from "./testData";

const count = (s, id) => Object.keys(s.progress?.[id] || {}).filter((k) => k.startsWith("ex") && k !== "ex9").length + (speaking[id] && s.videos?.[id] ? 1 : 0);
// Kết quả lưu kiểu cũ (trước khi có danh sách test) thuộc về bài test đầu tiên
const attempts = (s, t) => {
  const all = (s.test_history || []).filter((r) => (r.test || tests[0].id) === t.id);
  const old = t.id === tests[0].id && s.progress?.[t.lesson]?.ex9;
  return old && !all.some((r) => r.at === old.at) ? [old, ...all] : all;
};
const testScore = (s, t) => { const r = attempts(s, t).at(-1); return r ? `${r.score}/${r.total}` : "chưa làm"; };
const total = (id) => hw[id].length + (speaking[id] ? 1 : 0);
const cell = (v) => `"${String(v).replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;

function Detail({ first, lessons, headers, onBack }) {
  const [s, setS] = useState(first);
  const [at, setAt] = useState("");
  useEffect(() => {
    const load = () => api(`/api/teacher/students/${first.id}`, { headers })
      .then((d) => { setS(d); setAt(new Date().toLocaleTimeString("vi")); }).catch(() => setAt("mất kết nối"));
    load();
    const t = setInterval(load, 10000);
    return () => clearInterval(t);
  }, [first.id]);
  return (<div className="panel left">
    <button onClick={onBack}>⬅ Danh sách</button>
    <h2>{s.name} - {s.class_name}</h2>
    <p>Tự cập nhật mỗi 10 giây {at && `(lần cuối: ${at})`}</p>
    <h3>Bài test</h3>
    {tests.map((t) => (<details key={t.id}>
      <summary>{t.title}: {attempts(s, t).length} lần làm, gần nhất {testScore(s, t)}</summary>
      {attempts(s, t).map((r, n) => (<details key={r.at}>
        <summary>Lần {n + 1}: {r.score}/{r.total}, nộp lúc {new Date(r.at).toLocaleString("vi")}</summary>
        <ol>{r.answers?.map((a, i) => <li key={i} className={a.ok ? "right" : "wrong"}><Q text={a.q} />Con trả lời: <b>{a.given}</b> {a.ok ? "✓" : "✗"}</li>)}</ol>
      </details>))}
    </details>))}
    {lessons.map((l, n) => (<section key={l.id}>
      <h3>Lesson {n + 1}: {l.title} ({count(s, l.id)}/{total(l.id)})</h3>
      {hw[l.id].map((x, k) => {
        const r = s.progress?.[l.id]?.[`ex${k + 1}`];
        return (<details key={k}><summary>Exercise {k + 1}. {x.title}: {r ? `${r.score}/${r.total}, nộp lúc ${new Date(r.at).toLocaleString("vi")}` : "chưa làm"}</summary>
          <ol>{r?.answers?.map((a, i) => <li key={i} className={a.ok ? "right" : "wrong"}><Q text={a.q} />Con trả lời: <b>{a.given}</b> {a.ok ? "✓" : "✗"}</li>)}</ol>
        </details>);
      })}
      {s.videos?.[l.id] ? (<details><summary>Video đã nộp</summary>
        <iframe title={l.title} src={s.videos[l.id].link.replace(/\/view.*$/, "/preview")} allowFullScreen />
        <p><a href={s.videos[l.id].link} target="_blank" rel="noreferrer">Mở trong Drive</a></p></details>) : <p>Chưa nộp video</p>}
    </section>))}
  </div>);
}

function Unlock({ classes, headers }) {
  const [cls, setCls] = useState("");
  const [open, setOpen] = useState(9);
  const [msg, setMsg] = useState("");
  const call = async (fn) => { try { await fn(); } catch (e) { setMsg(e.message); } };
  const choose = (v) => { setCls(v); setMsg(""); if (v.trim() && !v.includes("/")) call(async () => setOpen((await api(`/api/teacher/unlock?class_name=${encodeURIComponent(v)}`, { headers })).unlocked)); };
  const save = () => call(async () => {
    await api("/api/teacher/unlock", { method: "POST", headers: { ...headers, "Content-Type": "application/json" }, body: JSON.stringify({ class_name: cls, unlocked: open }) });
    setMsg(`Đã lưu cho lớp ${cls}. Học sinh tải lại trang để thấy.`);
  });
  return (<div className="panel">
    <h3>Thêm lớp và mở bài</h3>
    <p>Học sinh chỉ vào được lớp đã bấm Lưu ở đây.</p>
    <input list="classes" aria-label="Tên lớp" placeholder="Lớp (G2 04)" value={cls} onChange={(e) => choose(e.target.value)} />
    <datalist id="classes">{classes.map((c) => <option key={c} value={c} />)}</datalist>
    <select aria-label="Mở tới bài" value={open} onChange={(e) => setOpen(+e.target.value)}>
      <option value={0}>Khóa tất cả</option>
      {units.flatMap((u) => u.lessons.map((l, k) => <option key={l.id} value={(u.n - 1) * 5 + k + 1}>Mở tới Unit {u.n} Lesson {k + 1}</option>))}
    </select>
    <button className="main" disabled={!cls.trim()} onClick={save}>Lưu</button>
    <p role="status">{msg}</p>
  </div>);
}

export default function Teacher() {
  const [key, setKey] = useState("");
  const [list, setList] = useState(null);
  const [pick, setPick] = useState(null);
  const [find, setFind] = useState("");
  const [cls, setCls] = useState("");
  const [u, setU] = useState(0);
  const [err, setErr] = useState("");
  const headers = { "X-Teacher-Key": key };
  const lessons = units[u].lessons;
  const load = async () => {
    try {
      setList(await api("/api/teacher/students", { headers })); setErr("");
      sessionStorage.setItem("teacherKey", key); // để giáo viên vào thử được mọi lớp
    }
    catch (e) { setErr(e.message); }
  };
  if (!list) return (<div className="hero">
    <h1>Dành cho giáo viên</h1>
    <input type="password" aria-label="Mật khẩu" placeholder="Mật khẩu" value={key} onChange={(e) => setKey(e.target.value)} />
    <button className="main" onClick={load}>Xem tiến độ</button><p role="alert">{err}</p>
  </div>);
  const rows = list.filter((s) => (!cls || s.class_name === cls) && s.name.toLowerCase().includes(find.toLowerCase()));
  const csv = () => {
    const data = [["Tên", "Lớp", ...lessons.map((l) => l.title), ...tests.map((t) => t.title)],
      ...rows.map((s) => [s.name, s.class_name, ...lessons.map((l) => `${count(s, l.id)}/${total(l.id)}`), ...tests.map((t) => testScore(s, t))])];
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\ufeff" + data.map((r) => r.map(cell).join(",")).join("\n")], { type: "text/csv" }));
    a.download = "tien-do.csv"; a.click();
  };
  const unitSelect = <select aria-label="Unit" value={u} onChange={(e) => setU(+e.target.value)}>
    {units.map((x, i) => <option key={x.n} value={i}>Unit {x.n}: {x.title}</option>)}</select>;
  if (pick) return <>{unitSelect}<Detail first={pick} lessons={lessons} headers={headers} onBack={() => { setPick(null); load(); }} /></>;
  return (<>
    <h1>Tiến độ học sinh</h1>
    <Unlock classes={[...new Set(list.map((s) => s.class_name))].sort()} headers={headers} />
    {unitSelect}<button onClick={load}>Làm mới</button><button className="main" onClick={csv}>Xuất CSV</button>
    <input aria-label="Tìm tên" placeholder="Tìm tên học sinh" value={find} onChange={(e) => setFind(e.target.value)} />
    <select aria-label="Lớp" value={cls} onChange={(e) => setCls(e.target.value)}>
      <option value="">Tất cả lớp</option>
      {[...new Set(list.map((s) => s.class_name))].sort().map((c) => <option key={c}>{c}</option>)}
    </select>
    <p role="alert">{err}</p>
    <p>{rows.length} học sinh. Bấm vào tên để xem bài làm.</p>
    <div className="scroll"><table>
      <thead><tr><th>Học sinh</th>{lessons.map((l, n) => <th key={l.id}>L{n + 1}. {l.title}</th>)}{tests.map((t) => <th key={t.id}>{t.title}</th>)}</tr></thead>
      <tbody>{rows.map((s) => (<tr key={s.id}>
        <th><button onClick={() => setPick(s)}>{s.name}<br /><small>{s.class_name}</small></button></th>
        {lessons.map((l) => <td key={l.id}>{count(s, l.id)}/{total(l.id)}<progress max={total(l.id)} value={count(s, l.id)} /></td>)}
        {tests.map((t) => <td key={t.id}>{testScore(s, t)}</td>)}
      </tr>))}</tbody>
    </table></div>
  </>);
}
