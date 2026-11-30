"use client";
import { motion } from "framer-motion";
export default function AnimatedLogo({ name, logoUrl, className = "" }: { name: string; logoUrl?: string; className?: string }) {
  return (<div className={"inline-flex items-center gap-3 " + className} aria-label={name}>
    {logoUrl && <img src={logoUrl} alt="" className="h-10 w-auto" />}
    <span aria-hidden className="flex" style={{ perspective: 600 }}>{name.split("").map((ch, i) => (
      <motion.span key={i} initial={{ opacity: 0, y: 28, rotateX: -80 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: 0.15 + i * 0.1, type: "spring", stiffness: 160, damping: 14 }} className="inline-block">
        <span className="logo-bob" style={{ animationDelay: `${i * 0.18}s` }}>{ch}</span></motion.span>))}</span></div>);
}
