"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
export default function FloatingOrbs() {
  const { scrollY } = useScroll(); const reduce = useReducedMotion();
  const y1 = useTransform(scrollY, [0, 3000], [0, -520]), y2 = useTransform(scrollY, [0, 3000], [0, -950]), y3 = useTransform(scrollY, [0, 3000], [0, -260]), r = useTransform(scrollY, [0, 3000], [0, 200]);
  if (reduce) return null;
  const orb = "absolute rounded-full [background:radial-gradient(circle_at_30%_30%,rgba(255,255,255,.95),color-mix(in_srgb,var(--primary)_60%,transparent)_45%,transparent_72%)]";
  return (<div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
    <motion.div style={{ y: y1, rotate: r }} className={orb + " left-[6%] top-[22%] h-72 w-72 opacity-70"} /><motion.div style={{ y: y2 }} className={orb + " right-[4%] top-[55%] h-52 w-52 opacity-60"} /><motion.div style={{ y: y3 }} className={orb + " left-[55%] top-[85%] h-40 w-40 opacity-50"} /></div>);
}
