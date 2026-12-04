"use client";
import { useState } from "react";
import Stairs from "@/components/Stairs";
import { useLang } from "@/components/Shell";
import { courses, modules } from "@/lib/data";

export default function Course({ id }: { id: string }) {
  const { tr } = useLang();
  const c = courses.find((x) => x.id === id)!;
  const [done, setDone] = useState(c.done);
  const label = tr({ en: `${done} of ${c.total} steps complete`, ar: `اكتملت ${done} من ${c.total} خطوات` });
  return (
    <>
      <section className={`banner ${c.tone}`}>
        <div><span dir="ltr">{c.code}</span><h1>{tr(c.title)}</h1><p>{tr(c.teacher)}</p></div>
        <div className="climb"><Stairs big done={done} total={c.total} label={label} /><span aria-live="polite">{label}</span></div>
      </section>
      <ol className="path">
        {modules.slice(0, c.total).map((m, i) => (
          <li key={i} className={i < done ? "on" : i === done ? "next" : ""}>
            <b>{i + 1}</b>
            <span>{tr(m)}</span>
            {i < done && <em>{tr({ en: "Complete", ar: "مكتمل" })}</em>}
            {i === done && <button className="btn" onClick={() => setDone(done + 1)}>{tr({ en: "Mark complete", ar: "علّم كمكتمل" })}</button>}
            {i > done && <em>{tr({ en: "Locked", ar: "مقفل" })}</em>}
          </li>
        ))}
      </ol>
    </>
  );
}
