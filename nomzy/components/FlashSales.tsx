"use client";
import { useEffect, useState } from "react";
import { Zap } from "lucide-react";
import ProductRail from "./ProductRail";
import { products } from "@/lib/data";
const pad = (n: number) => String(n).padStart(2, "0");
export default function FlashSales() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => { const end = new Date(); end.setHours(23, 59, 59, 0);
    const tick = () => setLeft(Math.max(0, Math.floor((end.getTime() - Date.now()) / 1000))); tick(); const t = setInterval(tick, 1000); return () => clearInterval(t); }, []);
  const t = left ?? 0;
  return <ProductRail accent title="⚡ Flash Sales" items={[...products].sort((a, b) => (b.orig - b.price) / b.orig - (a.orig - a.price) / a.orig).slice(0, 8)}
    right={<span className="flex items-center gap-1 text-sm font-semibold"><Zap size={16} />Ends in {pad(Math.floor(t / 3600))}:{pad(Math.floor((t % 3600) / 60))}:{pad(t % 60)}</span>} />;
}
