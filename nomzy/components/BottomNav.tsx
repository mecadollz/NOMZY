"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, ShoppingCart, Heart, User } from "lucide-react";
import { useCart } from "@/lib/cart";
const tabs = [["/", "Home", Home], ["/categories", "Shop", LayoutGrid], ["/cart", "Cart", ShoppingCart], ["/wishlist", "Saved", Heart], ["/account", "Account", User]] as const;
export default function BottomNav() {
  const path = usePathname(); const { count, wish } = useCart(); if (path.startsWith("/admin")) return null;
  return (<nav aria-label="Main" className="bg-white fixed inset-x-3 bottom-3 z-40 flex justify-around rounded-3xl px-1 pt-2 md:hidden" style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}>
    {tabs.map(([href, label, Icon]) => { const on = href === "/" ? path === "/" : path.startsWith(href); const n = href === "/cart" ? count : href === "/wishlist" ? wish.length : 0;
      return (<Link key={href} href={href} className={"relative flex w-16 flex-col items-center gap-0.5 rounded-2xl py-1 text-[11px] font-semibold transition " + (on ? "text-nomzy" : "text-gray-700")}>
        <Icon size={22} strokeWidth={on ? 2.6 : 2} />{label}{n > 0 && <span className="absolute right-2 top-0 rounded-full bg-nomzy px-1.5 text-[10px] font-bold text-white">{n}</span>}</Link>); })}</nav>);
}
