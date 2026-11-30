"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
const CSS = `@keyframes nzBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}@keyframes nzDrift{0%,100%{transform:translate(0,0)}50%{transform:translate(30px,-24px)}}@keyframes nzOut{to{opacity:0;visibility:hidden;pointer-events:none}}
.nz-bob{display:inline-block;animation:nzBob 2.8s ease-in-out infinite;text-shadow:0 0 20px color-mix(in srgb,var(--primary,#F68B1E) 85%,transparent)}.nz-drift{animation:nzDrift 7s ease-in-out infinite}.nz-failsafe{animation:nzOut .5s ease 9s forwards}@media (prefers-reduced-motion:reduce){.nz-bob,.nz-drift{animation:none}}`;
export default function Splash({ name, logoUrl, seconds }: { name: string; logoUrl: string; seconds: number }) {
  const path = usePathname(); const [shown, setShow] = useState(seconds > 0); const show = shown && !path.startsWith("/admin");
  useEffect(() => { if (!show) return; const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; const ms = (reduce ? Math.min(seconds, 1.2) : seconds) * 1000;
    document.body.style.overflow = "hidden"; const t = setTimeout(() => setShow(false), ms); return () => { clearTimeout(t); document.body.style.overflow = ""; }; }, [show, seconds]);
  const words = name.split(" "); let n = 0;
  return (<AnimatePresence>{show && (<motion.div key="splash" role="status" aria-label={`Loading ${name}`} exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: 0.6 }}
    className="nz-failsafe fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[var(--ink)] text-white">
    <style>{CSS}</style><div className="absolute h-[30rem] w-[30rem] animate-pulse rounded-full bg-[var(--primary)] opacity-30 blur-3xl" /><div className="nz-drift absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-[var(--primary)] opacity-25 blur-3xl" /><div className="nz-drift absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white opacity-10 blur-3xl" />
    {logoUrl && <motion.img src={logoUrl} alt="" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="relative mb-4 h-16 w-auto" />}
    <div className={"relative flex flex-wrap justify-center gap-x-4 px-4 text-center font-black tracking-tight " + (name.length > 8 ? "text-5xl sm:text-7xl" : "text-6xl sm:text-8xl")} style={{ perspective: 800 }}>{words.map((w, wi) => (<span key={wi} className="flex">{w.split("").map((ch) => { const i = n++; return (
      <motion.span key={i} initial={{ opacity: 0, y: 50, rotateX: -90, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }} transition={{ delay: 0.3 + i * 0.14, type: "spring", stiffness: 130, damping: 13 }} className="inline-block">
        <span className="nz-bob" style={{ animationDelay: `${i * 0.2}s` }}>{ch}</span></motion.span>); })}</span>))}</div>
    <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 }} className="relative mt-5 text-xs uppercase tracking-[0.35em] text-white/70">Loading</motion.p>
    <div className="relative mt-6 h-1 w-56 overflow-hidden rounded-full bg-white/15"><motion.div className="h-full rounded-full bg-[var(--primary)]" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: seconds, ease: "linear" }} /></div>
  </motion.div>)}</AnimatePresence>);
}
