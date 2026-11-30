"use client";
import { motion } from "framer-motion";
import AnimatedLogo from "./AnimatedLogo";
import { ShieldCheck, Truck, MessageCircle } from "lucide-react";
export default function AuthFrame({ brand, children }: { brand: { siteName: string; logoUrl: string; authTitle: string; authText: string }; children: React.ReactNode }) {
  const points = [[ShieldCheck, "Secure account", "Verified with a one-time code sent to your email"], [Truck, "Track every order", "See your order status from confirmation to delivery"], [MessageCircle, "Real support", "Chat with our team directly on WhatsApp"]] as const;
  return (<div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
    <aside className="relative overflow-hidden bg-gradient-to-br from-[var(--ink)] via-[#2a1a10] to-[var(--primary-dark)] p-6 text-white lg:p-14"><div className="splash-drift absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[var(--primary)] opacity-40 blur-3xl" /><div className="splash-drift absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-white opacity-10 blur-3xl" />
      <div className="relative flex h-full flex-col justify-between gap-8"><div className="text-4xl font-black tracking-tight sm:text-5xl"><AnimatedLogo name={brand.siteName} logoUrl={brand.logoUrl} /></div>
        <div><h1 className="max-w-lg text-3xl font-black leading-tight tracking-tight sm:text-5xl">{brand.authTitle}</h1><p className="mt-3 max-w-md text-white/75">{brand.authText}</p></div>
        <ul className="hidden space-y-3 lg:block">{points.map(([I, t, d]) => <li key={t} className="flex items-start gap-3 rounded-2xl border border-white/20 bg-white/10 p-3 backdrop-blur-xl"><I size={22} className="mt-0.5 shrink-0" /><span><b className="block">{t}</b><span className="text-sm text-white/70">{d}</span></span></li>)}</ul></div></aside>
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }} className="flex items-start justify-center px-3 py-8 lg:items-center">{children}</motion.div></div>);
}
