"use client";
import { useState } from "react";
import { Share2 } from "lucide-react";
export default function ShareButton({ title }: { title: string }) {
  const [done, setDone] = useState(false);
  const share = async () => { const url = location.href; try { if (navigator.share) await navigator.share({ title, url }); else { await navigator.clipboard.writeText(url); setDone(true); setTimeout(() => setDone(false), 1800); } } catch {} };
  return <button onClick={share} aria-label="Share this product" className="bg-white flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold"><Share2 size={16} />{done ? "Link copied" : "Share"}</button>;
}
