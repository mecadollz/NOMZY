"use client";
import { createContext, useContext, useEffect, useState } from "react";
export type Snap = { id: string; name: string; price: number; orig: number; image?: string; category?: string };
export type CartItem = Snap & { qty: number };
type Ctx = { cart: CartItem[]; wish: Snap[]; add: (p: Snap, q?: number) => void; setQty: (id: string, q: number) => void; remove: (id: string) => void; clear: () => void;
  toggleWish: (p: Snap) => void; isWished: (id: string) => boolean; count: number; total: number; wa: string };
const C = createContext<Ctx | null>(null);
export const useCart = () => { const c = useContext(C); if (!c) throw new Error("CartProvider missing"); return c; };
const read = <T,>(k: string, d: T): T => { try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : d; } catch { return d; } };
export function CartProvider({ children, whatsapp }: { children: React.ReactNode; whatsapp: string }) {
  const [cart, setCart] = useState<CartItem[]>([]); const [wish, setWish] = useState<Snap[]>([]); const [ready, setReady] = useState(false); const [toast, setToast] = useState("");
  useEffect(() => { setCart(read("nomzy-cart", [])); setWish(read("nomzy-wish", [])); setReady(true); }, []);
  useEffect(() => { if (!ready) return; try { localStorage.setItem("nomzy-cart", JSON.stringify(cart)); localStorage.setItem("nomzy-wish", JSON.stringify(wish)); } catch {} }, [cart, wish, ready]);
  const say = (m: string) => { setToast(m); setTimeout(() => setToast(""), 1600); };
  const add = (p: Snap, q = 1) => { setCart((c) => c.some((x) => x.id === p.id) ? c.map((x) => (x.id === p.id ? { ...x, qty: x.qty + q } : x)) : [...c, { ...p, qty: q }]); say("Added to cart ✓"); };
  const setQty = (id: string, q: number) => setCart((c) => c.map((x) => (x.id === id ? { ...x, qty: Math.max(1, q) } : x)));
  const remove = (id: string) => setCart((c) => c.filter((x) => x.id !== id));
  const toggleWish = (p: Snap) => { const has = wish.some((w) => w.id === p.id); setWish(has ? wish.filter((w) => w.id !== p.id) : [...wish, p]); say(has ? "Removed from wishlist" : "Saved to wishlist ♥"); };
  const value: Ctx = { cart, wish, add, setQty, remove, clear: () => setCart([]), toggleWish, isWished: (id) => wish.some((w) => w.id === id), count: cart.reduce((n, x) => n + x.qty, 0), total: cart.reduce((n, x) => n + x.qty * x.price, 0), wa: whatsapp };
  return (<C.Provider value={value}>{children}{toast && <div role="status" className="bg-white fixed bottom-28 left-1/2 z-[70] -translate-x-1/2 rounded-full px-5 py-2 text-sm font-semibold md:bottom-8">{toast}</div>}</C.Provider>);
}
