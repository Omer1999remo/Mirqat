import { notFound } from "next/navigation";
import { courses } from "@/lib/data";
import Course from "./Course";

export function generateStaticParams() {
  return courses.map((c) => ({ id: c.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!courses.some((c) => c.id === id)) notFound();
  return <Course key={id} id={id} />;
}
