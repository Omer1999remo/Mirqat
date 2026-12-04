"use client";
import { useState } from "react";
import PageHead from "@/components/PageHead";
import Segmented from "@/components/Segmented";
import Stairs from "@/components/Stairs";
import { useLang } from "@/components/Shell";
import { children } from "@/lib/data";

export default function Parent() {
  const { tr } = useLang();
  const [i, setI] = useState(0);
  const k = children[i];
  const stats = [
    { label: tr({ en: "Attendance", ar: "الحضور" }), value: `${k.attendance}%`, n: k.attendance },
    { label: tr({ en: "Average grade", ar: "متوسط الدرجات" }), value: `${k.average}/100`, n: k.average },
  ];
  return (
    <>
      <PageHead title={tr({ en: "Parent view", ar: "بوابة ولي الأمر" })}>{tr(k.note)}</PageHead>
      <Segmented label={tr({ en: "Child", ar: "الابن" })} value={i} onChange={setI}
        options={children.map((c, n) => ({ value: n, label: tr(c.name) }))} />
      <div className="stats">
        {stats.map((s) => (
          <section key={`${i}-${s.label}`}>
            <h2>{s.label}</h2><p className="score" dir="ltr">{s.value}</p>
            <Stairs done={Math.round(s.n / 10)} total={10} label={`${s.label} ${s.value}`} />
          </section>
        ))}
        <section><h2>{tr({ en: "Absences this term", ar: "الغياب هذا الفصل" })}</h2><p className="score">{k.absences}</p></section>
      </div>
    </>
  );
}
