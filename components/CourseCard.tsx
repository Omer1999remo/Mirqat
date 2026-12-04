"use client";
import Link from "next/link";
import Stairs from "./Stairs";
import { useLang } from "./Shell";
import { courses } from "@/lib/data";

export default function CourseCard({ c }: { c: (typeof courses)[number] }) {
  const { tr } = useLang();
  const label = tr({ en: `${c.done} of ${c.total} steps complete`, ar: `اكتملت ${c.done} من ${c.total} خطوات` });
  return (
    <Link href={`/courses/${c.id}`} className={`door ${c.tone}`}>
      <span className="code" dir="ltr">{c.code}</span>
      <h3>{tr(c.title)}</h3>
      <p>{tr(c.teacher)}</p>
      <Stairs done={c.done} total={c.total} label={label} />
      <small>{label}</small>
    </Link>
  );
}
