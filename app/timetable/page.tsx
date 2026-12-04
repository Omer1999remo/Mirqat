"use client";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { useLang } from "@/components/Shell";
import { courses, days, sessions } from "@/lib/data";

export default function Timetable() {
  const { tr } = useLang();
  return (
    <>
      <PageHead title={tr({ en: "Timetable", ar: "الجدول الدراسي" })}>{tr({ en: "Your week, Sunday to Thursday.", ar: "أسبوعك من الأحد إلى الخميس." })}</PageHead>
      <div className="week">
        {days.map((d, i) => (
          <section key={d.en}>
            <h2>{tr(d)}</h2>
            {sessions.filter((s) => s.day === i).map((s) => {
              const c = courses.find((x) => x.id === s.course)!;
              return (
                <Link key={s.time} href={`/courses/${c.id}`} className={`slot ${c.tone}`}>
                  <time dir="ltr">{s.time}</time><strong>{tr(c.title)}</strong><small dir="ltr">{s.room}</small>
                </Link>
              );
            })}
          </section>
        ))}
      </div>
    </>
  );
}
