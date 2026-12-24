const files = import.meta.glob("./posters/*.jpg", { eager: true, query: "?url", import: "default" });

export default function Poster({ id, label, open }) {
  const src = files[`./posters/${id}.jpg`];
  if (!src) return null;
  return (<details className="poster" open={open}><summary>{label}</summary><img src={src} alt={label} loading="lazy" /></details>);
}
