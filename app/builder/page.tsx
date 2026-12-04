"use client";
import { useState } from "react";
import PageHead from "@/components/PageHead";
import { useLang } from "@/components/Shell";

type Step = { id: number; title: string; type: "lesson" | "quiz" | "assignment" };
const types = { lesson: { en: "Lesson", ar: "درس" }, quiz: { en: "Quiz", ar: "اختبار قصير" }, assignment: { en: "Assignment", ar: "واجب" } };

export default function Builder() {
  const { tr } = useLang();
  const [title, setTitle] = useState("");
  const [steps, setSteps] = useState<Step[]>([]);
  const [name, setName] = useState("");
  const [type, setType] = useState<Step["type"]>("lesson");
  const [published, setPublished] = useState(false);
  const change = (next: Step[]) => { setSteps(next); setPublished(false); };
  const move = (i: number, d: number) => {
    const next = [...steps];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    change(next);
  };
  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    change([...steps, { id: Date.now(), title: name.trim(), type }]);
    setName("");
  };
  const ready = !!title.trim() && steps.length > 0;

  return (
    <>
      <PageHead title={tr({ en: "Course builder", ar: "إعداد المقررات" })}>{tr({ en: "Demo: your course is not saved when you leave this page.", ar: "نسخة تجريبية: لا يُحفظ المقرر عند مغادرة الصفحة." })}</PageHead>
      <div className="form">
        <label>{tr({ en: "Course title", ar: "عنوان المقرر" })}<input value={title} dir="auto" onChange={(e) => { setTitle(e.target.value); setPublished(false); }} /></label>
      </div>
      <form className="form" onSubmit={add}>
        <label>{tr({ en: "Step title", ar: "عنوان الخطوة" })}<input value={name} dir="auto" onChange={(e) => setName(e.target.value)} required /></label>
        <label>{tr({ en: "Type", ar: "النوع" })}
          <select value={type} onChange={(e) => setType(e.target.value as Step["type"])}>
            {Object.entries(types).map(([k, v]) => <option key={k} value={k}>{tr(v)}</option>)}
          </select></label>
        <button className="btn">{tr({ en: "Add step", ar: "أضف خطوة" })}</button>
      </form>
      {steps.length === 0 && <p>{tr({ en: "No steps yet. Add the first one above.", ar: "لا توجد خطوات بعد. أضف الأولى أعلاه." })}</p>}
      <ol className="path">
        {steps.map((s, i) => (
          <li key={s.id}>
            <b>{i + 1}</b><span dir="auto">{s.title}</span><em>{tr(types[s.type])}</em>
            <button className="ghost small" disabled={i === 0} onClick={() => move(i, -1)}>{tr({ en: "Up", ar: "أعلى" })}</button>
            <button className="ghost small" disabled={i === steps.length - 1} onClick={() => move(i, 1)}>{tr({ en: "Down", ar: "أسفل" })}</button>
            <button className="ghost small" onClick={() => change(steps.filter((x) => x.id !== s.id))}>{tr({ en: "Remove", ar: "احذف" })}</button>
          </li>
        ))}
      </ol>
      <p className="publish">
        <button className="btn" disabled={!ready || published} onClick={() => setPublished(true)}>{tr({ en: "Publish course", ar: "انشر المقرر" })}</button>
        <span role="status">{published ? tr({ en: "Published (demo).", ar: "تم النشر (تجريبي)." }) : !ready ? tr({ en: "Add a course title and at least one step.", ar: "أضف عنوان المقرر وخطوة واحدة على الأقل." }) : ""}</span>
      </p>
    </>
  );
}
