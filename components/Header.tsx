"use client";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Search, User, Heart, ShoppingBag, LayoutDashboard, LogOut, Bell } from "lucide-react";
import { supabase } from "@/lib/supabase/client";
import { useCart } from "@/lib/cart";
import { categories } from "@/lib/data";
export default function Header({ siteName, logoUrl, announcement }: { siteName: string; logoUrl: string; announcement: string }) {
  const router = useRouter(); const path = usePathname(); const [unread, setUnread] = useState(0); const [q, setQ] = useState(""); const { count, wish } = useCart(); const [me, setMe] = useState<{ name: string; role: string } | null>(null); const [open, setOpen] = useState(false);
  useEffect(() => { const sb = supabase(); const load = async () => { const { data: { user } } = await sb.auth.getUser(); if (!user) return setMe(null);
      const { data } = await sb.from("profiles").select("full_name,role").eq("id", user.id).single(); setMe({ name: (data?.full_name || user.email || "Account").split(" ")[0], role: data?.role ?? "customer" }); };
    load(); const { data: sub } = sb.auth.onAuthStateChange(() => { load(); }); return () => sub.subscription.unsubscribe(); }, []);
  useEffect(() => { (async () => { const sb = supabase(); const { data: { user } } = await sb.auth.getUser(); if (!user) return setUnread(0); const { count } = await sb.from("notifications").select("id", { count: "exact", head: true }).eq("read", false); setUnread(count ?? 0); })(); }, [path]);
  const go = (e: React.FormEvent) => { e.preventDefault(); if (q.trim()) router.push("/search?q=" + encodeURIComponent(q.trim())); };
  const logout = async () => { await supabase().auth.signOut(); location.href = "/login"; };
  const search = (<form role="search" onSubmit={go} className="relative flex-1"><Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products, brands and categories" aria-label="Search" className="w-full rounded-full border py-2.5 pl-11 pr-4 text-sm outline-none" /></form>);
  const icon = "relative rounded-full p-2 hover:bg-white/60";
  return (<header className="sticky top-0 z-40">{announcement && <div className="bg-nomzy-ink truncate px-3 py-1.5 text-center text-xs text-white">{announcement}</div>}
    <div className="bg-white !rounded-none"><div className="mx-auto flex max-w-7xl items-center gap-3 px-3 py-2.5">
      <Link href="/" className="shrink-0 text-2xl font-black tracking-tight text-nomzy">{logoUrl ? <img src={logoUrl} alt={siteName} className="h-9 w-auto" /> : siteName}</Link>
      <div className="hidden flex-1 md:flex">{search}</div><div className="flex-1 md:hidden" />
      <Link href="/account/notifications" aria-label="Notifications" className={icon}><Bell size={22} />{unread > 0 && <span className="absolute -right-0.5 -top-0.5 rounded-full bg-red-500 px-1.5 text-[10px] font-bold text-white">{unread}</span>}</Link>
      <Link href="/wishlist" aria-label="Wishlist" className={icon + " hidden md:block"}><Heart size={22} />{wish.length > 0 && <span className="absolute -right-0.5 -top-0.5 rounded-full bg-nomzy px-1.5 text-[10px] font-bold text-white">{wish.length}</span>}</Link>
      <Link href="/cart" aria-label="Cart" className={icon + " hidden md:block"}><ShoppingBag size={22} />{count > 0 && <span className="absolute -right-0.5 -top-0.5 rounded-full bg-nomzy px-1.5 text-[10px] font-bold text-white">{count}</span>}</Link>
      <div className="relative"><button onClick={() => setOpen(!open)} aria-label="Account" className="flex items-center gap-2 rounded-full p-2 text-sm font-semibold hover:bg-white/60"><User size={22} /><span className="hidden lg:inline">{me ? `Hi, ${me.name}` : "Account"}</span></button>
        {open && <div className="bg-white absolute right-0 top-12 z-50 w-56 rounded-2xl p-2 text-sm"><Link onClick={() => setOpen(false)} href="/account" className="block rounded-xl px-3 py-2 hover:bg-white/60">My account</Link><Link onClick={() => setOpen(false)} href="/account/orders" className="block rounded-xl px-3 py-2 hover:bg-white/60">My orders</Link><Link onClick={() => setOpen(false)} href="/account/addresses" className="block rounded-xl px-3 py-2 hover:bg-white/60">Saved addresses</Link><Link onClick={() => setOpen(false)} href="/account/profile" className="block rounded-xl px-3 py-2 hover:bg-white/60">Profile & password</Link>
          {(me?.role === "admin" || me?.role === "staff") && <Link href="/admin" className="flex items-center gap-2 rounded-xl px-3 py-2 font-semibold text-nomzy hover:bg-white/60"><LayoutDashboard size={16} />Admin dashboard</Link>}
          <button onClick={logout} className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left hover:bg-white/60"><LogOut size={16} />Log out</button></div>}</div></div>
      <div className="mx-auto px-3 pb-2.5 md:hidden">{search}</div>
      <nav className="no-scrollbar hidden border-t border-white/50 md:block"><ul className="mx-auto flex max-w-7xl gap-6 overflow-x-auto px-3 py-2 text-sm font-medium whitespace-nowrap">
        {categories.map((c) => <li key={c.slug}><Link href={"/category/" + c.slug} className="hover:text-nomzy">{c.name}</Link></li>)}</ul></nav></div></header>);
}
