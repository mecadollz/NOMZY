"use client";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
export default function WhatsAppButton({ href }: { href: string }) {
  return (<motion.a href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} whileHover={{ scale: 1.08 }} transition={{ type: "spring", delay: 1 }}
    className="fixed bottom-28 right-4 md:bottom-6 z-40 flex items-center gap-2 rounded-full border border-white/60 bg-gradient-to-b from-green-400 to-green-600 px-4 py-3 font-semibold text-white shadow-lg">
    <MessageCircle size={22} className="relative" /><span className="relative hidden sm:inline">Chat with us</span></motion.a>);
}
