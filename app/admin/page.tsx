"use client";
import { useState } from "react";
import PageHead from "@/components/PageHead";
import { useLang, type Role } from "@/components/Shell";

const roleName: Record<Role, { en: string; ar: string }> = {
  student: { en: "Student", ar: "طالب" }, teacher: { en: "Teacher", ar: "معلم" },
  parent: { en: "Parent", ar: "ولي أمر" }, admin: { en: "Administrator", ar: "مدير النظام" },
};
type User = { id: number; name: string; email: string; role: Role; active: boolean };
const start: User[] = [
  { id: 1, name: "Sample student 1", email: "student1@example.com", role: "student", active: true },
  { id: 2, name: "Sample teacher A", email: "teacher.a@example.com", role: "teacher", active: true },
  { id: 3, name: "Sample parent", email: "parent@example.com", role: "parent", active: false },
];

export default function Admin() {
  const { tr } = useLang();
  const [users, setUsers] = useState(start);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("student");
  const [error, setError] = useState("");

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    const mail = email.trim().toLowerCase();
    if (!name.trim()) return setError(tr({ en: "Enter a name.", ar: "أدخل الاسم." }));
    if (users.some((u) => u.email === mail)) return setError(tr({ en: "That email is already in use.", ar: "البريد مستخدم من قبل." }));
    setUsers([...users, { id: Date.now(), name: name.trim(), email: mail, role, active: true }]);
    setName(""); setEmail(""); setError("");
  };

  return (
    <>
      <PageHead title={tr({ en: "Users", ar: "المستخدمون" })}>
        {tr({ en: `Active: ${users.filter((u) => u.active).length} of ${users.length}. Changes are not saved in this demo.`, ar: `النشطون: ${users.filter((u) => u.active).length} من ${users.length}. لا تُحفظ التغييرات في هذه النسخة.` })}
      </PageHead>
      <form className="form" onSubmit={add}>
        <label>{tr({ en: "Name", ar: "الاسم" })}<input value={name} onChange={(e) => setName(e.target.value)} required dir="auto" /></label>
        <label>{tr({ en: "Email", ar: "البريد الإلكتروني" })}<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required dir="ltr" /></label>
        <label>{tr({ en: "Role", ar: "الدور" })}
          <select value={role} onChange={(e) => setRole(e.target.value as Role)}>
            {Object.entries(roleName).map(([k, v]) => <option key={k} value={k}>{tr(v)}</option>)}
          </select></label>
        <button className="btn">{tr({ en: "Add user", ar: "أضف مستخدمًا" })}</button>
        {error && <span className="err" role="alert">{error}</span>}
      </form>
      <div className="scroll">
        <table>
          <thead><tr>{[{ en: "Name", ar: "الاسم" }, { en: "Email", ar: "البريد" }, { en: "Role", ar: "الدور" }, { en: "Status", ar: "الحالة" }].map((h) => <th key={h.en}>{tr(h)}</th>)}</tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <th scope="row" dir="auto">{u.name}</th><td dir="ltr">{u.email}</td><td>{tr(roleName[u.role])}</td>
                <td>{u.active ? tr({ en: "Active", ar: "نشط" }) : tr({ en: "Suspended", ar: "موقوف" })}{" "}
                  <button className="ghost small" onClick={() => setUsers(users.map((x) => x.id === u.id ? { ...x, active: !x.active } : x))}>
                    {u.active ? tr({ en: "Suspend", ar: "أوقف" }) : tr({ en: "Activate", ar: "فعّل" })}</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
