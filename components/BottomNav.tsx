"use client";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, ShoppingBag, Heart, User } from "lucide-react";
import Dock from "./Dock";
import { useCart } from "@/lib/cart";
export default function BottomNav() {
  const path = usePathname(); const { count, wish } = useCart(); if (path.startsWith("/admin")) return null; const on = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));
  return <Dock items={[{ key: "h", label: "Home", icon: Home, href: "/", active: on("/") }, { key: "s", label: "Shop", icon: LayoutGrid, href: "/categories", active: on("/categories") || on("/category") }, { key: "c", label: "Cart", icon: ShoppingBag, href: "/cart", badge: count, active: on("/cart") || on("/checkout") },
    { key: "w", label: "Saved", icon: Heart, href: "/wishlist", badge: wish.length, active: on("/wishlist") }, { key: "a", label: "Account", icon: User, href: "/account", active: on("/account") }]} />;
}
