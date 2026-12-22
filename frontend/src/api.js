const BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";
export async function api(path, { json, ...opts } = {}) {
  if (json) Object.assign(opts, { method: "POST", body: JSON.stringify(json),
    headers: { "Content-Type": "application/json" } });
  const res = await fetch(BASE + path, opts);
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).detail || "Không kết nối được, thử lại nhé");
  return res.json();
}
