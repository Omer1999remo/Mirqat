"use client";
import { useState } from "react";
import PageHead from "@/components/PageHead";
import { useLang } from "@/components/Shell";
import { news } from "@/lib/data";
import { date } from "@/lib/format";

export default function Announcements() {
  const { tr, lang } = useLang();
  const [read, setRead] = useState<number[]>([]);
  const unread = news.length - read.length;
  return (
    <>
      <PageHead title={tr({ en: "Announcements", ar: "الإعلانات" })}>{tr({ en: `Unread: ${unread}`, ar: `غير المقروءة: ${unread}` })}</PageHead>
      <ul className="cards">
        {news.map((n) => (
          <li key={n.id} className={read.includes(n.id) ? "" : "unread"}>
            <div><small><span dir="ltr">{n.course}</span> · <time dateTime={n.date}>{date(n.date, lang)}</time></small><h2>{tr(n.title)}</h2><p>{tr(n.body)}</p></div>
            {!read.includes(n.id) && <button className="ghost" onClick={() => setRead([...read, n.id])}>{tr({ en: "Mark read", ar: "علّم كمقروء" })}</button>}
          </li>
        ))}
      </ul>
    </>
  );
}
