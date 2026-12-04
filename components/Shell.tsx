"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import type { T } from "@/lib/data";

type Lang = "en" | "ar";
export type Role = "student" | "teacher" | "parent" | "admin";

// Which links each role sees. This only tidies the menu; the server must enforce access.
const allowed: Record<Role, string[]> = {
  student: ["/", "/courses", "/timetable", "/assignments", "/announcements", "/exam"],
  teacher: ["/builder", "/gradebook", "/timetable", "/announcements"],
  parent: ["/parent", "/announcements"],
  admin: ["/admin", "/announcements"],
};
const Ctx = createContext<{ lang: Lang; tr: (v: T) => string; signIn: (r: Role) => void }>({ lang: "en", tr: (v) => v.en, signIn: () => {} });
export const useLang = () => useContext(Ctx);

const nav = [
  { href: "/", label: { en: "Today", ar: "اليوم" } },
  { href: "/courses", label: { en: "Courses", ar: "المقررات" } },
  { href: "/timetable", label: { en: "Timetable", ar: "الجدول" } },
  { href: "/assignments", label: { en: "Assignments", ar: "الواجبات" } },
  { href: "/announcements", label: { en: "Announcements", ar: "الإعلانات" } },
  { href: "/exam", label: { en: "Exam", ar: "الاختبار" } },
  { href: "/gradebook", label: { en: "Gradebook", ar: "سجل الدرجات" } },
  { href: "/builder", label: { en: "Course builder", ar: "إعداد المقررات" } },
  { href: "/admin", label: { en: "Admin", ar: "الإدارة" } },
  { href: "/parent", label: { en: "Parent", ar: "ولي الأمر" } },
];

export default function Shell({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const path = usePathname();
  const [role, setRole] = useState<Role | null>(null);
  useEffect(() => {
    try { const r = localStorage.getItem("role"); if (r && Object.hasOwn(allowed, r)) setRole(r as Role); } catch {}
  }, []);
  const signIn = (r: Role | null) => {
    setRole(r);
    try { if (r) localStorage.setItem("role", r); else localStorage.removeItem("role"); } catch {}
  };
  useEffect(() => { try { if (localStorage.getItem("lang") === "ar") setLang("ar"); } catch {} }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  const toggle = () => {
    const next = lang === "en" ? "ar" : "en";
    setLang(next);
    try { localStorage.setItem("lang", next); } catch {}
  };
  const tr = (v: T) => v[lang];
  return (
    <Ctx.Provider value={{ lang, tr, signIn }}>
      <a className="skip" href="#main">{tr({ en: "Skip to content", ar: "تخطَّ إلى المحتوى" })}</a>
      <header className="top">
        <Link href="/" className="brand">
          <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M2 30V22h9v-8h9V6h10v24z" /></svg>
          <span>{tr({ en: "Mirqat", ar: "مرقاة" })}</span>
        </Link>
        <nav aria-label={tr({ en: "Main", ar: "الرئيسية" })}>
          {nav.filter((n) => allowed[role ?? "student"].includes(n.href)).map((n) => {
            const on = n.href === "/" ? path === "/" : path.startsWith(n.href);
            return <Link key={n.href} href={n.href} aria-current={on ? "page" : undefined}>{tr(n.label)}</Link>;
          })}
        </nav>
        {role
          ? <button className="lang" onClick={() => signIn(null)}>{tr({ en: "Sign out", ar: "تسجيل الخروج" })}</button>
          : <Link className="lang" href="/signin">{tr({ en: "Sign in", ar: "تسجيل الدخول" })}</Link>}
        <button className="lang" onClick={toggle} lang={lang === "en" ? "ar" : "en"}>{lang === "en" ? "العربية" : "English"}</button>
      </header>
      <div className="frieze" aria-hidden="true" />
      <main id="main">{children}</main>
      <footer>{tr({ en: "Demo interface with sample data.", ar: "واجهة تجريبية ببيانات افتراضية." })}</footer>
    </Ctx.Provider>
  );
}
