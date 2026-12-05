"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useMotionValue, useSpring, useTransform, useVelocity } from "framer-motion";
import type { LucideIcon } from "lucide-react";
export type DockItemT = { key: string; label: string; icon: LucideIcon; href?: string; onClick?: () => void; badge?: number; active?: boolean };
const PAD = 6;
export default function Dock({ items, dark = false, className = "" }: { items: DockItemT[]; dark?: boolean; className?: string }) {
  const router = useRouter(); const ref = useRef<HTMLElement>(null); const n = items.length; const activeIdx = items.findIndex((i) => i.active);
  const [cw, setCw] = useState(62); const [drag, setDrag] = useState(false); const [hover, setHover] = useState(-1); const [pending, setPending] = useState<number | null>(null);
  const target = useMotionValue(PAD + Math.max(activeIdx, 0) * 62); const x = useSpring(target, { stiffness: 380, damping: 32, mass: 0.7 });
  const stretch = useTransform(useVelocity(x), (v) => 1 + Math.min(Math.abs(v) / 2600, 0.3));
  useEffect(() => { const m = () => { if (ref.current) setCw((ref.current.clientWidth - 2 * PAD) / n); }; m(); window.addEventListener("resize", m); return () => window.removeEventListener("resize", m); }, [n]);
  useEffect(() => { setPending(null); }, [activeIdx]);
  useEffect(() => { if (!drag) target.set(PAD + Math.max(pending ?? activeIdx, 0) * cw); }, [activeIdx, drag, pending, cw, target]);
  const rect = () => ref.current!.getBoundingClientRect(); const idxAt = (cx: number) => Math.max(0, Math.min(n - 1, Math.floor((cx - rect().left - PAD) / cw)));
  const follow = (cx: number) => { target.set(Math.max(PAD, Math.min(PAD + (n - 1) * cw, cx - rect().left - cw / 2))); setHover(idxAt(cx)); };
  const down = (e: React.PointerEvent) => { if (e.pointerType === "mouse" && e.button !== 0) return; ref.current?.setPointerCapture(e.pointerId); setDrag(true); follow(e.clientX); };
  const move = (e: React.PointerEvent) => { if (drag) follow(e.clientX); };
  const up = (e: React.PointerEvent) => { if (!drag) return; const i = idxAt(e.clientX); setDrag(false); setHover(-1); target.set(PAD + i * cw); const it = items[i]; if (it.href) { setPending(i); router.push(it.href); } else it.onClick?.(); };
  const cancel = () => { setDrag(false); setHover(-1); };
  const glass = dark ? { background: "linear-gradient(180deg, rgba(255,255,255,.26), rgba(255,255,255,.12))", border: "1px solid rgba(255,255,255,.35)", boxShadow: "0 6px 16px rgba(0,0,0,.3), inset 0 1px 1px rgba(255,255,255,.4)" }
    : { background: "linear-gradient(180deg, rgba(255,255,255,.85), rgba(255,255,255,.45))", border: "1px solid rgba(255,255,255,.95)", boxShadow: "0 6px 16px rgba(0,0,0,.12), inset 0 1px 1px rgba(255,255,255,.95), inset 0 -1px 2px rgba(0,0,0,.05)" };
  return (<div className={"pointer-events-none fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 " + className}>
    <nav ref={ref} aria-label="Main" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={cancel}
      className={"pointer-events-auto relative flex select-none rounded-[34px] border shadow-xl backdrop-blur-2xl " + (dark ? "border-white/15 bg-black/55 text-white" : "border-white/70 bg-white/50")}
      style={{ width: `min(${n * 68 + 2 * PAD}px, 100%)`, padding: PAD, paddingBottom: "max(6px, env(safe-area-inset-bottom))", touchAction: "pan-y" }}>
      <motion.span aria-hidden initial={false} animate={{ scale: drag ? 1.12 : 1, y: drag ? -3 : 0, opacity: activeIdx >= 0 || pending !== null || drag ? 1 : 0 }} transition={{ type: "spring", stiffness: 400, damping: 26 }}
        className="pointer-events-none absolute left-0 rounded-full" style={{ x, scaleX: stretch, width: cw, top: PAD, bottom: "max(6px, env(safe-area-inset-bottom))", ...glass }} />
      {items.map((it, i) => { const I = it.icon; const lit = drag ? hover === i : (pending ?? activeIdx) === i;
        const inner = (<><motion.span animate={{ scale: lit ? 1.12 : 1 }} transition={{ type: "spring", stiffness: 400, damping: 22 }} className="relative"><I size={24} strokeWidth={1.75} />{it.badge ? <span className="absolute -right-2 -top-1.5 min-w-[1.1rem] rounded-full bg-red-500 px-1 text-center text-[10px] font-bold leading-[1.1rem] text-white">{it.badge}</span> : null}</motion.span><span className="text-[10px] font-semibold">{it.label}</span></>);
        const cls = "relative z-10 flex h-14 flex-1 flex-col items-center justify-center gap-0.5 transition-colors " + (lit ? "text-[var(--primary)]" : dark ? "text-white/80" : "text-[var(--ink)]/75");
        return it.href ? <Link key={it.key} href={it.href} aria-label={it.label} draggable={false} onClick={(e) => { if (e.detail !== 0) e.preventDefault(); }} className={cls}>{inner}</Link>
          : <button key={it.key} aria-label={it.label} onClick={(e) => { if (e.detail === 0) it.onClick?.(); }} className={cls}>{inner}</button>; })}</nav></div>);
}
