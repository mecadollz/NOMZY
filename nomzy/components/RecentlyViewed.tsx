"use client";
import { useEffect, useState } from "react";
import ProductRail from "./ProductRail";
import type { Product } from "@/lib/data";
export const RECENT_KEY = "nomzy-recent";
export const readRecent = (): Product[] => { try { return JSON.parse(localStorage.getItem(RECENT_KEY) || "[]") as Product[]; } catch { return []; } };
export default function RecentlyViewed({ exclude }: { exclude?: string }) {
  const [items, setItems] = useState<Product[]>([]);
  useEffect(() => { setItems(readRecent().filter((p) => p.id !== exclude).slice(0, 10)); }, [exclude]);
  if (!items.length) return null; return <ProductRail title="Recently viewed" items={items} />;
}
