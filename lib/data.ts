// Sample data only. Replace with API calls to your backend.
export type T = { en: string; ar: string };
const t = (en: string, ar: string): T => ({ en, ar });

export const courses = [
  { id: "math", code: "MATH 101", title: t("Calculus I", "التفاضل والتكامل ١"), teacher: t("Dr. Sample Teacher A", "د. معلم تجريبي أ"), done: 7, total: 10, tone: "teal" },
  { id: "phys", code: "PHYS 110", title: t("Mechanics", "الميكانيكا"), teacher: t("Dr. Sample Teacher B", "د. معلم تجريبي ب"), done: 4, total: 9, tone: "red" },
  { id: "arab", code: "ARAB 102", title: t("Academic Writing", "الكتابة الأكاديمية"), teacher: t("Sample Teacher C", "معلم تجريبي ج"), done: 8, total: 8, tone: "saffron" },
  { id: "cs", code: "CS 120", title: t("Programming Basics", "أساسيات البرمجة"), teacher: t("Sample Teacher D", "معلم تجريبي د"), done: 2, total: 12, tone: "ink" },
];

export const modules = [
  t("Foundations and review", "الأساسيات والمراجعة"), t("Core concepts", "المفاهيم الأساسية"),
  t("Worked examples", "أمثلة محلولة"), t("Practice set", "تدريبات"), t("Applications", "التطبيقات"),
  t("Problem solving", "حل المسائل"), t("Midterm preparation", "الاستعداد للاختبار النصفي"),
  t("Advanced topics", "موضوعات متقدمة"), t("Project", "المشروع"), t("Final review", "المراجعة النهائية"),
  t("Extension reading", "قراءات إضافية"), t("Reflection", "التأمل الختامي"),
];

export const due = [
  { day: 6, title: t("Problem set 5", "الواجب الخامس"), course: "MATH 101" },
  { day: 8, title: t("Lab report", "تقرير المختبر"), course: "PHYS 110" },
  { day: 13, title: t("Loops quiz", "اختبار الحلقات"), course: "CS 120" },
];

export const quiz = [
  { q: t("What is the derivative of x²?", "ما مشتقة x²؟"), options: ["x", "2x", "x²/2", "2"], answer: 1 },
  { q: t("What is the limit of 1/x as x grows without bound?", "ما نهاية 1/x عندما تزداد x بلا حدود؟"), options: ["1", "∞", "0", "−1"], answer: 2 },
  { q: t("What is an antiderivative of cos x?", "ما الدالة الأصلية لـ cos x؟"), options: ["sin x", "−sin x", "tan x", "−cos x"], answer: 0 },
];

export const students = [1, 2, 3, 4, 5, 6].map((n, i) => ({
  name: t(`Sample student ${n}`, `طالب تجريبي ${n}`),
  scores: [[18, 26, 44], [15, 21, 37], [20, 29, 48], [11, 17, 25], [17, 24, 40], [9, 13, 22]][i],
}));
export const max = [20, 30, 50];

export const days = [t("Sunday", "الأحد"), t("Monday", "الاثنين"), t("Tuesday", "الثلاثاء"), t("Wednesday", "الأربعاء"), t("Thursday", "الخميس")];

// day: index into `days`
export const sessions = [
  { day: 0, time: "08:00", course: "math", room: "A12" }, { day: 0, time: "10:00", course: "arab", room: "B03" },
  { day: 1, time: "09:00", course: "phys", room: "Lab 2" }, { day: 2, time: "08:00", course: "math", room: "A12" },
  { day: 2, time: "11:00", course: "cs", room: "Lab 5" }, { day: 3, time: "09:00", course: "phys", room: "A07" },
  { day: 4, time: "10:00", course: "cs", room: "Lab 5" },
];

export const assignments = [
  { id: "ps5", course: "MATH 101", title: t("Problem set 5", "الواجب الخامس"), due: "2026-12-06" },
  { id: "lab", course: "PHYS 110", title: t("Lab report", "تقرير المختبر"), due: "2026-12-08" },
  { id: "essay", course: "ARAB 102", title: t("Short essay", "مقال قصير"), due: "2026-12-15" },
];

export const news = [
  { id: 1, course: "MATH 101", date: "2026-12-03", title: t("Office hours moved", "تغيّر موعد الساعات المكتبية"), body: t("This week they are on Tuesday at 13:00.", "ستكون هذا الأسبوع يوم الثلاثاء الساعة 13:00.") },
  { id: 2, course: "PHYS 110", date: "2026-12-01", title: t("Bring your lab notebook", "أحضر دفتر المختبر"), body: t("We will use it in Monday's session.", "سنستخدمه في حصة الاثنين.") },
  { id: 3, course: "CS 120", date: "2026-11-29", title: t("Practice files added", "أضيفت ملفات التدريب"), body: t("Try them before the loops quiz.", "جرّبها قبل اختبار الحلقات.") },
];

export const children = [
  { name: t("Sample child 1", "ابن تجريبي ١"), attendance: 96, absences: 2, average: 88, note: t("Handed in all work this week.", "سلّم جميع أعماله هذا الأسبوع.") },
  { name: t("Sample child 2", "ابن تجريبي ٢"), attendance: 82, absences: 9, average: 67, note: t("Two assignments are late.", "يوجد واجبان متأخران.") },
];
