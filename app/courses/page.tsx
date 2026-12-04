"use client";
import { useState } from "react";
import CourseCard from "@/components/CourseCard";
import { useLang } from "@/components/Shell";
import { courses } from "@/lib/data";

export default function Courses() {
  const { tr } = useLang();
  const [q, setQ] = useState("");
  const list = courses.filter((c) => `${c.code} ${c.title.en} ${c.title.ar}`.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <>
      <h1>{tr({ en: "Courses", ar: "المقررات" })}</h1>
      <input className="search" type="search" value={q} onChange={(e) => setQ(e.target.value)}
        aria-label={tr({ en: "Search courses", ar: "ابحث في المقررات" })}
        placeholder={tr({ en: "Search by name or code", ar: "ابحث بالاسم أو الرمز" })} />
      <div className="doors wide">{list.map((c) => <CourseCard key={c.id} c={c} />)}</div>
      {list.length === 0 && <p>{tr({ en: "No course matches. Try a course code.", ar: "لا يوجد مقرر مطابق. جرّب رمز المقرر." })}</p>}
    </>
  );
}
