"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { useCart } from "@/lib/cart";
import { Search, User, HelpCircle, ShoppingCart, Menu } from "lucide-react";
import { categories } from "@/lib/data";
export default function Header({ siteName, logoUrl, announcement }: { siteName: string; logoUrl: string; announcement: string }) {
  const [q, setQ] = useState(""); const { count } = useCart();
  const [me, setMe] = useState<{ name: string; role: string } | null>(null); const [open, setOpen] = useState(false);
  useEffect(() => { const sb = supabase();
    const load = async () => { const { data: { user } } = await sb.auth.getUser(); if (!user) return setMe(null);
      const { data } = await sb.from("profiles").select("full_name,role").eq("id", user.id).single();
      setMe({ name: (data?.full_name || user.email || "Account").split(" ")[0], role: data?.role ?? "customer" }); };
    load(); const { data: sub } = sb.auth.onAuthStateChange(() => { load(); }); return () => sub.subscription.unsubscribe(); }, []);
  const logout = async () => { await supabase().auth.signOut(); setMe(null); setOpen(false); location.href = "/"; };
  return (<header className="sticky top-0 z-40 bg-white shadow">
    <div className="bg-nomzy-ink py-1 text-center text-xs text-white">{announcement}</div>
    <div className="mx-auto flex max-w-7xl items-center gap-3 px-3 py-2">
      <a href="/" className="shrink-0 text-2xl font-black tracking-tight text-nomzy">{logoUrl ? <img src={logoUrl} alt={siteName} className="h-9 w-auto" /> : siteName}</a>
      <form role="search" onSubmit={(e) => { e.preventDefault(); if (q.trim()) location.href = "/search?q=" + encodeURIComponent(q.trim()); }} className="flex flex-1">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products, brands and categories" className="w-full rounded-l border px-3 py-2 text-sm outline-none focus:border-nomzy" />
        <button aria-label="Search" className="rounded-r bg-nomzy px-4 text-white"><Search size={18} /></button></form>
      <nav className="hidden items-center gap-5 text-sm md:flex">
        <a className="flex items-center gap-1" href="#help"><HelpCircle size={18} />Help</a></nav>
      <div className="relative">{me ? (<><button onClick={() => setOpen(!open)} className="flex items-center gap-1 text-sm font-semibold"><User size={20} /><span className="hidden sm:inline">Hi, {me.name}</span></button>
        {open && <div className="bg-white absolute right-0 top-9 z-50 w-56 rounded-lg p-2 text-sm">
          {(me.role === "admin" || me.role === "staff") && <a href="/admin" className="block rounded px-3 py-2 font-semibold text-nomzy hover:bg-white/60">⚙️ Admin dashboard</a>}
          <button onClick={logout} className="block w-full rounded px-3 py-2 text-left hover:bg-white/60">Log out</button></div>}</>)
        : (<a href="/login" className="flex items-center gap-1 text-sm"><User size={20} /><span className="hidden sm:inline">Log in</span></a>)}</div>
      <a href="/cart" aria-label="Cart" className="relative hidden items-center gap-1 text-sm md:flex"><ShoppingCart size={20} />{count > 0 && <span className="absolute -right-2 -top-2 rounded-full bg-nomzy px-1.5 text-[10px] font-bold text-white">{count}</span>}<span>Cart</span></a></div>
    <nav className="no-scrollbar border-t"><ul className="mx-auto flex max-w-7xl gap-5 overflow-x-auto px-3 py-2 text-sm">
      <li className="flex shrink-0 items-center gap-1 font-semibold text-nomzy"><Menu size={16} />All</li>
      {categories.map((c) => <li key={c.slug} className="shrink-0"><a href={"/category/" + c.slug} className="hover:text-nomzy">{c.name}</a></li>)}</ul></nav></header>);
}
