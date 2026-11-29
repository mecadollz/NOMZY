"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
export default function OtpInput({ value, onChange, length = 6 }: { value: string; onChange: (v: string) => void; length?: number }) {
  const refs = useRef<(HTMLInputElement | null)[]>([]); const focus = (i: number) => refs.current[Math.max(0, Math.min(length - 1, i))]?.focus();
  return (<div className="flex justify-center gap-2" onPaste={(e) => { e.preventDefault(); const v = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length); onChange(v); focus(v.length); }}>
    {Array.from({ length }, (_, i) => (<motion.input key={i} ref={(el) => { refs.current[i] = el; }} initial={{ opacity: 0, y: 20, rotateX: -60 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: i * 0.06 }}
      inputMode="numeric" autoComplete={i === 0 ? "one-time-code" : "off"} maxLength={1} autoFocus={i === 0} aria-label={`Digit ${i + 1}`} value={value[i] ?? ""} className={"otp-box" + (value[i] ? " filled" : "")}
      onChange={(e) => { const d = e.target.value.replace(/\D/g, "").slice(-1); if (!d) return; onChange((value.slice(0, i) + d + value.slice(i + 1)).slice(0, length)); focus(i + 1); }}
      onKeyDown={(e) => { if (e.key === "Backspace") { e.preventDefault(); if (value[i]) onChange(value.slice(0, i) + value.slice(i + 1)); else { onChange(value.slice(0, Math.max(0, i - 1)) + value.slice(i)); focus(i - 1); } }
        if (e.key === "ArrowLeft") focus(i - 1); if (e.key === "ArrowRight") focus(i + 1); }} />))}</div>);
}
