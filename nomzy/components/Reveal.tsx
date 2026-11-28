"use client";
import { motion } from "framer-motion";
export default function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (<div className={"persp " + className}><motion.div initial={{ opacity: 0, rotateX: 14, y: 40 }} whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
    viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, ease: "easeOut" }} style={{ transformOrigin: "top" }}>{children}</motion.div></div>);
}
