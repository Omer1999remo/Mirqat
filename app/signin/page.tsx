"use client";
import { useRouter } from "next/navigation";
import PageHead from "@/components/PageHead";
import { useLang, type Role } from "@/components/Shell";

// Demo only: no passwords. Replace with your identity provider (SSO) and server sessions.
const roles: { id: Role; home: string; tone: string; en: string; ar: string }[] = [
  { id: "student", home: "/", tone: "teal", en: "Student", ar: "طالب" },
  { id: "teacher", home: "/builder", tone: "red", en: "Teacher", ar: "معلم" },
  { id: "parent", home: "/parent", tone: "saffron", en: "Parent", ar: "ولي أمر" },
  { id: "admin", home: "/admin", tone: "ink", en: "Administrator", ar: "مدير النظام" },
];

export default function SignIn() {
  const { tr, signIn } = useLang();
  const router = useRouter();
  return (
    <>
      <PageHead title={tr({ en: "Sign in", ar: "تسجيل الدخول" })}>{tr({ en: "Demo: choose a role. No password is needed.", ar: "نسخة تجريبية: اختر دورًا. لا حاجة إلى كلمة مرور." })}</PageHead>
      <div className="roles">
        {roles.map((r) => (
          <button key={r.id} className={r.tone} onClick={() => { signIn(r.id); router.push(r.home); }}>{tr(r)}</button>
        ))}
      </div>
    </>
  );
}
