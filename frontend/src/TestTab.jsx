import Exercise from "./Exercise";
import { api } from "./api";

export default function Test({ me, test, setMsg }) {
  const submit = async (answers) => {
    try {
      await api("/api/progress", { json: { student_id: me.id, lesson: test.lesson, game: "ex9", test: test.id, answers,
        score: answers.filter((x) => x.ok).length, total: answers.length } });
      setMsg(""); return true;
    } catch (e) { setMsg(typeof e.message === "string" ? e.message : "Chưa nộp được, thử lại nhé"); return false; }
  };
  return (<>
    <h3>{test.title}</h3>
    <Exercise ex={test} onSubmit={submit} />
  </>);
}
