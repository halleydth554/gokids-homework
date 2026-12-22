import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import Student from "./Student";
import Teacher from "./Teacher";
import "./styles.css";

function App() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const f = () => setHash(location.hash);
    addEventListener("hashchange", f);
    return () => removeEventListener("hashchange", f);
  }, []);
  const teacher = hash === "#teacher";
  return (<main>
    <nav><b>My English World</b><a href={teacher ? "#" : "#teacher"}>{teacher ? "Trang học sinh" : "Teacher dashboard"}</a></nav>
    {teacher ? <Teacher /> : <Student />}
  </main>);
}
createRoot(document.getElementById("root")).render(<App />);
