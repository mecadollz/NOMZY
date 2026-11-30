"use client";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
export default function Template({ children }: { children: React.ReactNode }) {
  const path = usePathname(); if (path.startsWith("/admin")) return <>{children}</>;
  return <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: "easeOut" }}>{children}</motion.div>;
}
