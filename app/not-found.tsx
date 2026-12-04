"use client";
import Link from "next/link";
import { useLang } from "@/components/Shell";

export default function NotFound() {
  const { tr } = useLang();
  return (
    <section className="sheet">
      <h1>{tr({ en: "This page is not here.", ar: "هذه الصفحة غير موجودة." })}</h1>
      <Link className="btn" href="/">{tr({ en: "Back to today", ar: "العودة إلى اليوم" })}</Link>
    </section>
  );
}
