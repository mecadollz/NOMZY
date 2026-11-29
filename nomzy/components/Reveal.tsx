"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
export default function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null); const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotateX = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [24, 0, 0, -12]), scale = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0.9, 1, 1, 0.95]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.5]), z = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [-160, 0, 0, -80]);
  if (reduce) return <div className={className}>{children}</div>;
  return (<div ref={ref} className={className} style={{ perspective: 1100 }}><motion.div style={{ rotateX, scale, opacity, z, transformOrigin: "50% 100%" }}>{children}</motion.div></div>);
}
