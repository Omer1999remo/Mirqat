"use client";
import { useState } from "react";
import { useLang } from "@/components/Shell";
import { max, students } from "@/lib/data";

export default function Gradebook() {
  const { tr } = useLang();
  const [rows, setRows] = useState(students);
  const [only, setOnly] = useState(false);
  const total = (s: number[]) => s.reduce((a, b) => a + b, 0);
  const set = (r: number, c: number, v: string) => {
    const n = Math.min(max[c], Math.max(0, Number(v) || 0));
    setRows(rows.map((x, i) => i === r ? { ...x, scores: x.scores.map((y, j) => j === c ? n : y) } : x));
  };
  const avg = Math.round(rows.reduce((a, r) => a + total(r.scores), 0) / rows.length);
  const heads = [tr({ en: "Assignments", ar: "الواجبات" }), tr({ en: "Midterm", ar: "النصفي" }), tr({ en: "Final", ar: "النهائي" })];
  return (
    <>
      <h1>{tr({ en: "Gradebook", ar: "سجل الدرجات" })}</h1>
      <div className="bar">
        <p>{tr({ en: `Class average ${avg} of 100. Changes are not saved in this demo.`, ar: `متوسط الشعبة ${avg} من 100. لا تُحفظ التغييرات في هذه النسخة.` })}</p>
        <label className="check"><input type="checkbox" checked={only} onChange={(e) => setOnly(e.target.checked)} />{tr({ en: "Only students below 60", ar: "الطلاب دون 60 فقط" })}</label>
      </div>
      <div className="scroll">
        <table>
          <thead><tr><th>{tr({ en: "Student", ar: "الطالب" })}</th>{heads.map((h, i) => <th key={h}>{h} <small dir="ltr">/{max[i]}</small></th>)}<th>{tr({ en: "Total", ar: "المجموع" })}</th></tr></thead>
          <tbody>
            {rows.map((s, r) => (!only || total(s.scores) < 60) && (
              <tr key={s.name.en} className={total(s.scores) < 60 ? "risk" : ""}>
                <th scope="row">{tr(s.name)}</th>
                {s.scores.map((v, c) => (
                  <td key={c}><input type="number" min={0} max={max[c]} value={v} onChange={(e) => set(r, c, e.target.value)} aria-label={`${tr(s.name)} ${heads[c]}`} /></td>
                ))}
                <td><b>{total(s.scores)}</b>{total(s.scores) < 60 && <em>{tr({ en: "Needs support", ar: "يحتاج دعمًا" })}</em>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
