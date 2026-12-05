"use client";
import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import type { LucideIcon } from "lucide-react";
export type DockItemT = { key: string; label: string; icon: LucideIcon; href?: string; onClick?: () => void; badge?: number; active?: boolean };
function Item({ it, mouseX, dark }: { it: DockItemT; mouseX: MotionValue<number>; dark: boolean }) {
  const ref = useRef<HTMLDivElement>(null); const dist = useTransform(mouseX, (v: number) => { const b = ref.current?.getBoundingClientRect(); return b ? v - (b.x + b.width / 2) : 9999; });
  const raw = useTransform(dist, [-110, 0, 110], [1, 1.32, 1]); const scale = useSpring(raw, { mass: 0.1, stiffness: 180, damping: 14 }); const I = it.icon;
  const inner = (<><span className={"relative flex h-12 w-12 items-center justify-center rounded-2xl " + (it.active ? "text-white shadow-md" : dark ? "bg-white/10 text-white" : "bg-white/75 text-[var(--ink)]")} style={it.active ? { background: "linear-gradient(180deg, color-mix(in srgb, var(--primary) 82%, white), var(--primary))" } : undefined}>
    <I size={24} strokeWidth={1.75} />{it.badge ? <span className="absolute -right-1 -top-1 min-w-[1.15rem] rounded-full bg-red-500 px-1 text-center text-[10px] font-bold leading-[1.15rem] text-white">{it.badge}</span> : null}</span>
    <span className={"mt-1 block text-[10px] font-semibold " + (it.active ? "" : "opacity-70")}>{it.label}</span></>);
  return (<motion.div ref={ref} style={{ scale, transformOrigin: "50% 100%" }} className="flex w-14 flex-col items-center">{it.href ? <Link href={it.href} aria-label={it.label} className="flex flex-col items-center">{inner}</Link> : <button onClick={it.onClick} aria-label={it.label} className="flex flex-col items-center">{inner}</button>}</motion.div>);
}
export default function Dock({ items, dark = false, className = "" }: { items: DockItemT[]; dark?: boolean; className?: string }) {
  const mouseX = useMotionValue(Infinity);
  return (<div className={"pointer-events-none fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 " + className}><nav aria-label="Main" onMouseMove={(e) => mouseX.set(e.clientX)} onMouseLeave={() => mouseX.set(Infinity)}
    className={"pointer-events-auto flex items-end gap-1.5 rounded-[30px] border p-2 shadow-xl backdrop-blur-2xl " + (dark ? "border-white/15 bg-black/60 text-white" : "border-white/70 bg-white/55")} style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}>
    {items.map((it) => <Item key={it.key} it={it} mouseX={mouseX} dark={dark} />)}</nav></div>);
}
