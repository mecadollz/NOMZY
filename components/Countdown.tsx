"use client";
import { useEffect, useState } from "react";
export default function Countdown({ end }: { end: string }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => { const t = () => setLeft(Math.max(0, Math.floor((new Date(end).getTime() - Date.now()) / 1000))); t(); const i = setInterval(t, 1000); return () => clearInterval(i); }, [end]);
  if (left === null || left <= 0) return null; const d = Math.floor(left / 86400), h = Math.floor((left % 86400) / 3600), m = Math.floor((left % 3600) / 60), s = left % 60; const p = (n: number) => String(n).padStart(2, "0");
  return <span className="inline-flex items-center gap-1 rounded-full bg-black/40 px-3 py-1 text-xs font-semibold tabular-nums backdrop-blur">Ends in {d > 0 && `${d}d `}{p(h)}:{p(m)}:{p(s)}</span>;
}
