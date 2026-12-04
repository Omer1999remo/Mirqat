"use client";
import { useState } from "react";
import PageHead from "@/components/PageHead";
import Segmented from "@/components/Segmented";
import { useLang } from "@/components/Shell";
import { assignments } from "@/lib/data";
import { date } from "@/lib/format";

const LIMIT = 10 * 1024 * 1024;

export default function Assignments() {
  const { tr, lang } = useLang();
  const [view, setView] = useState<"open" | "sent">("open");
  const [files, setFiles] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<string[]>([]);
  const [error, setError] = useState<Record<string, boolean>>({});
  const list = assignments.filter((a) => sent.includes(a.id) === (view === "sent"));

  const pick = (id: string, f?: File) => {
    const tooBig = !!f && f.size > LIMIT;
    setError({ ...error, [id]: tooBig });
    setFiles({ ...files, [id]: f && !tooBig ? f.name : "" });
  };

  return (
    <>
      <PageHead title={tr({ en: "Assignments", ar: "الواجبات" })}>{tr({ en: "Demo: files are not uploaded anywhere.", ar: "نسخة تجريبية: لا تُرفع الملفات إلى أي مكان." })}</PageHead>
      <Segmented label={tr({ en: "Show", ar: "عرض" })} value={view} onChange={setView}
        options={[{ value: "open", label: tr({ en: "To do", ar: "المطلوبة" }) }, { value: "sent", label: tr({ en: "Submitted", ar: "المسلّمة" }) }]} />
      <ul className="cards">
        {list.map((a) => (
          <li key={a.id}>
            <div><small dir="ltr">{a.course}</small><h2>{tr(a.title)}</h2>
              <p>{tr({ en: "Due", ar: "التسليم" })} <time dateTime={a.due}>{date(a.due, lang)}</time></p></div>
            {view === "open" ? (
              <div className="act">
                <label className="file ghost">
                  <input type="file" className="vh" onChange={(e) => { pick(a.id, e.target.files?.[0]); e.target.value = ""; }} />
                  {tr({ en: "Choose file (up to 10 MB)", ar: "اختر ملفًا (حتى 10 ميغابايت)" })}
                </label>
                {files[a.id] && <span dir="auto">{files[a.id]}</span>}
                {error[a.id] && <span className="err" role="alert">{tr({ en: "That file is over 10 MB. Choose a smaller one.", ar: "حجم الملف أكبر من 10 ميغابايت. اختر ملفًا أصغر." })}</span>}
                <button className="btn" disabled={!files[a.id]} onClick={() => setSent([...sent, a.id])}>{tr({ en: "Submit", ar: "سلّم" })}</button>
              </div>
            ) : (
              <div className="act"><span dir="auto">{files[a.id]}</span>
                <button className="ghost" onClick={() => { setSent(sent.filter((x) => x !== a.id)); setFiles({ ...files, [a.id]: "" }); }}>{tr({ en: "Withdraw", ar: "اسحب التسليم" })}</button></div>
            )}
          </li>
        ))}
      </ul>
      {list.length === 0 && <p>{view === "open" ? tr({ en: "All work is submitted.", ar: "سلّمت جميع الأعمال." }) : tr({ en: "Nothing submitted yet.", ar: "لم تسلّم شيئًا بعد." })}</p>}
    </>
  );
}
