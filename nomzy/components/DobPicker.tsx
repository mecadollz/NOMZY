"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ageFrom } from "@/lib/validate";
const H = 44; const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Wheel({ items, index, onPick, label }: { items: (string | number)[]; index: number; onPick: (i: number) => void; label: string }) {
  const ref = useRef<HTMLDivElement>(null); const [pos, setPos] = useState(index); const prog = useRef(true); const t = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => { const el = ref.current; if (!el || Math.abs(el.scrollTop - index * H) < H * 0.6) { prog.current = false; return; }
    prog.current = true; el.scrollTo({ top: index * H, behavior: "smooth" }); const x = setTimeout(() => { prog.current = false; }, 450); return () => clearTimeout(x); }, [index, items.length]);
  useEffect(() => { ref.current?.scrollTo({ top: index * H }); const x = setTimeout(() => { prog.current = false; }, 80); return () => clearTimeout(x); }, []);
  const onScroll = () => { const el = ref.current!; setPos(el.scrollTop / H); if (prog.current) return; clearTimeout(t.current);
    t.current = setTimeout(() => onPick(Math.max(0, Math.min(items.length - 1, Math.round(el.scrollTop / H)))), 120); };
  return (<div className="relative" style={{ height: H * 5, perspective: 500 }} role="listbox" aria-label={label}>
    <div ref={ref} onScroll={onScroll} className="no-scrollbar h-full snap-y snap-mandatory overflow-y-scroll" style={{ scrollSnapType: "y mandatory" }}>
      <div style={{ height: H * 2 }} />
      {items.map((it, i) => { const d = i - pos; const a = Math.min(Math.abs(d), 2.5); const on = Math.abs(d) < 0.5;
        return <div key={i} role="option" aria-selected={on} onClick={() => ref.current?.scrollTo({ top: i * H, behavior: "smooth" })} className="flex cursor-pointer snap-center items-center justify-center font-semibold"
          style={{ height: H, transform: `rotateX(${d * -24}deg) scale(${1 - a * 0.1})`, opacity: 1 - a * 0.3, color: on ? "var(--primary)" : undefined, fontSize: on ? 24 : 16 }}>{it}</div>; })}
      <div style={{ height: H * 2 }} /></div></div>);
}
export default function DobPicker({ onChange, error }: { onChange: (iso: string) => void; error?: string }) {
  const cy = new Date().getFullYear(); const years = Array.from({ length: 101 }, (_, i) => cy - i);
  const [y, setY] = useState(cy - 2000); const [m, setM] = useState(0); const [d, setD] = useState(0); const [touched, setTouched] = useState(false);
  const days = new Date(years[y], m + 1, 0).getDate(); const dd = Math.min(d, days - 1);
  const iso = `${years[y]}-${String(m + 1).padStart(2, "0")}-${String(dd + 1).padStart(2, "0")}`; const age = touched ? ageFrom(iso) : null;
  useEffect(() => { if (d !== dd) setD(dd); }, [days]);
  useEffect(() => { onChange(touched ? iso : ""); }, [iso, touched]);
  const pick = (set: (n: number) => void) => (i: number) => { set(i); setTouched(true); };
  return (<div className="rounded-lg bg-white p-4"><p className="text-sm font-medium">Date of birth</p><p className="text-xs text-gray-600">Scroll each wheel to find your birthday ✨</p>
    <div className="relative mt-2 grid grid-cols-[1fr_1.3fr_1.4fr] gap-2"><div className="pointer-events-none absolute inset-x-0 top-[88px] z-10 h-[44px] rounded-xl border border-white/80 bg-white/40 shadow-[0_0_24px_var(--primary)]" />
      <Wheel label="Day" items={Array.from({ length: days }, (_, i) => i + 1)} index={dd} onPick={pick(setD)} /><Wheel label="Month" items={MONTHS} index={m} onPick={pick(setM)} /><Wheel label="Year" items={years} index={y} onPick={pick(setY)} /></div>
    <div className="mt-2 h-8 text-center"><AnimatePresence mode="wait">{age !== null && <motion.p key={age} initial={{ y: 12, opacity: 0, scale: 0.9 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: -12, opacity: 0 }} className={"font-bold " + (age >= 18 ? "text-nomzy" : "text-red-600")}>
      {age >= 18 ? `🎉 You are ${age} years old` : `You are ${age} — you must be 18 or older`}</motion.p>}</AnimatePresence></div>
    {error && <p role="alert" className="text-xs text-red-600">{error}</p>}</div>);
}
