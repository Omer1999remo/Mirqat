// The signature element: progress drawn as a staircase (mirqat: a step to climb).
export default function Stairs({ done, total, label, big }: { done: number; total: number; label: string; big?: boolean }) {
  return (
    <div className={big ? "stairs big" : "stairs"} role="img" aria-label={label}>
      {Array.from({ length: total }, (_, i) => (
        <i key={i} className={i < done ? "on" : i === done ? "next" : ""}
           style={{ height: `${((i + 1) / total) * 100}%`, animationDelay: `${i * 60}ms` }} />
      ))}
    </div>
  );
}
