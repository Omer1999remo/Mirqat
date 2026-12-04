"use client";
import { useEffect, useState } from "react";
import { useLang } from "@/components/Shell";
import { quiz } from "@/lib/data";

// UI demo: in production the server must own timing, answers and scoring.
const KEY = "mirqat-exam";
const LENGTH = 10 * 60 * 1000;

export default function Exam() {
  const { tr } = useLang();
  const [s, setS] = useState<{ end: number; a: Record<number, number>; done: boolean } | null>(null);
  const [i, setI] = useState(0);
  const [now, setNow] = useState(0);
  const [saved, setSaved] = useState(true);

  useEffect(() => {
    try { const v = JSON.parse(localStorage.getItem(KEY) || "null"); if (v?.end) setS(v); } catch {}
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    if (!s) return;
    try { localStorage.setItem(KEY, JSON.stringify(s)); setSaved(true); } catch { setSaved(false); }
  }, [s]);
  useEffect(() => { if (s && !s.done && now >= s.end) setS({ ...s, done: true }); }, [now, s]);

  const start = () => { setI(0); setNow(Date.now()); setS({ end: Date.now() + LENGTH, a: {}, done: false }); };

  if (!s) return (
    <section className="sheet">
      <h1>{tr({ en: "Calculus I practice quiz", ar: "اختبار تدريبي: التفاضل والتكامل" })}</h1>
      <p>{tr({ en: "3 questions, 10 minutes. The timer starts when you begin.", ar: "٣ أسئلة خلال ١٠ دقائق. يبدأ المؤقت عند البدء." })}</p>
      <button className="btn" onClick={start}>{tr({ en: "Start quiz", ar: "ابدأ الاختبار" })}</button>
    </section>
  );

  if (s.done) {
    const score = quiz.filter((q, n) => s.a[n] === q.answer).length;
    return (
      <section className="sheet">
        <h1>{tr({ en: "Quiz submitted", ar: "تم تسليم الاختبار" })}</h1>
        <p className="score" dir="ltr">{score} / {quiz.length}</p>
        <button className="btn" onClick={start}>{tr({ en: "Try again", ar: "أعد المحاولة" })}</button>
      </section>
    );
  }

  const left = Math.max(0, Math.ceil((s.end - now) / 1000));
  const q = quiz[i];
  const answered = Object.keys(s.a).length;
  return (
    <section className="sheet">
      <div className="bar">
        <time dir="ltr" className={left < 60 ? "low" : ""}>{Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}</time>
        <span role="status">{saved ? tr({ en: "Saved on this device", ar: "محفوظ على هذا الجهاز" }) : tr({ en: "Not saved. Keep this page open.", ar: "لم يُحفظ. أبقِ الصفحة مفتوحة." })}</span>
      </div>
      <div className="dots">
        {quiz.map((_, n) => (
          <button key={n} onClick={() => setI(n)} aria-current={n === i ? "step" : undefined}
            aria-label={tr({ en: `Question ${n + 1}`, ar: `السؤال ${n + 1}` })}
            className={s.a[n] !== undefined ? "on" : ""}>{n + 1}</button>
        ))}
      </div>
      <fieldset>
        <legend>{tr(q.q)}</legend>
        {q.options.map((o, k) => (
          <label key={o}>
            <input type="radio" name={`q${i}`} checked={s.a[i] === k} onChange={() => setS({ ...s, a: { ...s.a, [i]: k } })} />
            <span dir="ltr">{o}</span>
          </label>
        ))}
      </fieldset>
      <div className="bar">
        <button className="ghost" disabled={i === 0} onClick={() => setI(i - 1)}>{tr({ en: "Previous", ar: "السابق" })}</button>
        {i < quiz.length - 1
          ? <button className="btn" onClick={() => setI(i + 1)}>{tr({ en: "Next", ar: "التالي" })}</button>
          : <button className="btn" onClick={() => {
              if (answered === quiz.length || confirm(tr({ en: "Some questions are unanswered. Submit anyway?", ar: "توجد أسئلة بلا إجابة. هل تريد التسليم؟" })))
                setS({ ...s, done: true });
            }}>{tr({ en: "Submit quiz", ar: "سلّم الاختبار" })}</button>}
      </div>
    </section>
  );
}
