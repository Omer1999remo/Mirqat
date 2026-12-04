"use client";
import Link from "next/link";
import CourseCard from "@/components/CourseCard";
import Stairs from "@/components/Stairs";
import { useLang } from "@/components/Shell";
import { courses, due } from "@/lib/data";

export default function Today() {
  const { tr } = useLang();
  const done = courses.reduce((s, c) => s + c.done, 0);
  const total = courses.reduce((s, c) => s + c.total, 0);
  const pct = Math.round((done / total) * 100);
  return (
    <>
      <section className="hero">
        <div className="rise">
          <h1>{tr({ en: "One step higher today.", ar: "خطوة أعلى اليوم." })}</h1>
          <p>{tr({ en: "Your next lesson in Calculus I is ready.", ar: "درسك التالي في التفاضل والتكامل جاهز." })}</p>
          <Link className="btn" href="/courses/math">{tr({ en: "Continue lesson", ar: "تابع الدرس" })}</Link>
        </div>
        <div className="climb">
          <strong dir="ltr">{pct}%</strong>
          <span>{tr({ en: "of this term climbed", ar: "من هذا الفصل أنجزت" })}</span>
          <Stairs big done={Math.round(pct / 10)} total={10} label={`${pct}%`} />
        </div>
      </section>
      <div className="split">
        <section>
          <h2>{tr({ en: "Your courses", ar: "مقرراتك" })}</h2>
          <div className="doors">{courses.map((c) => <CourseCard key={c.id} c={c} />)}</div>
        </section>
        <aside>
          <h2>{tr({ en: "Due soon", ar: "مواعيد قريبة" })}</h2>
          <ul className="due">
            {due.map((d) => (
              <li key={d.day}>
                <time dateTime={`2026-12-${String(d.day).padStart(2, "0")}`}><b>{d.day}</b>{tr({ en: "Dec", ar: "ديسمبر" })}</time>
                <div>{tr(d.title)}<small dir="ltr">{d.course}</small></div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  );
}
