"use client";
import { useEffect } from "react";
import { RECENT_KEY, readRecent } from "./RecentlyViewed";
import type { Product } from "@/lib/data";
export default function TrackView({ p }: { p: Product }) {
  useEffect(() => { try { const slim = { id: p.id, name: p.name, image: p.image, orig: p.orig, price: p.price, stock: p.stock, category: p.category, variations: p.variations };
    localStorage.setItem(RECENT_KEY, JSON.stringify([slim, ...readRecent().filter((x) => x.id !== p.id)].slice(0, 12))); } catch {} }, [p.id]);
  return null;
}
