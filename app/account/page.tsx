"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Bell, Heart, LogOut, MapPin, Package, ShoppingBag, User } from "lucide-react";
import { supabase } from "@/lib/supabase/client";
type Me = { email: string; name: string; role: string };
export default function Account() {
  const [me, setMe] = useState<Me | null>(null);
  useEffect(() => { (async () => { const sb = supabase(); const { data: { user } } = await sb.auth.getUser(); if (!user) return; const { data } = await sb.from("profiles").select("full_name,role").eq("id", user.id).single(); setMe({ email: user.email ?? "", name: data?.full_name || user.email || "Customer", role: data?.role ?? "customer" }); })(); }, []);
  if (!me) return <main className="px-3 py-10 text-center">Loading…</main>;
  const staff = me.role === "admin" || me.role === "staff"; const row = "flex items-center gap-3 p-4";
  return (<main className="mx-auto max-w-xl space-y-3 px-3 py-5"><div className="bg-white flex items-center gap-4 rounded-lg p-4"><div className="flex h-14 w-14 items-center justify-center rounded-full bg-nomzy text-2xl font-black text-white">{me.name[0]?.toUpperCase()}</div>
    <div className="min-w-0"><p className="truncate text-lg font-bold">{me.name}</p><p className="truncate text-sm text-gray-600">{me.email}</p><span className="mt-1 inline-block rounded-full bg-nomzy-soft px-3 py-0.5 text-xs font-semibold capitalize text-nomzy-dark">{me.role}</span></div></div>
    {staff && <Link href="/admin" className="flex items-center justify-between rounded-lg bg-gradient-to-r from-[var(--ink)] to-neutral-700 p-5 text-white shadow-xl"><span><span className="block text-xs uppercase tracking-widest text-white/60">Store management</span><span className="text-xl font-bold">Open Admin Dashboard</span></span><ArrowRight /></Link>}
    <div className="bg-white divide-y divide-white/50 rounded-lg"><Link href="/account/orders" className={row}><Package size={20} className="text-nomzy" />My orders</Link><Link href="/account/notifications" className={row}><Bell size={20} className="text-nomzy" />Notifications</Link><Link href="/account/addresses" className={row}><MapPin size={20} className="text-nomzy" />Saved addresses</Link><Link href="/account/profile" className={row}><User size={20} className="text-nomzy" />Profile & password</Link><Link href="/cart" className={row}><ShoppingBag size={20} className="text-nomzy" />My cart</Link><Link href="/wishlist" className={row}><Heart size={20} className="text-nomzy" />Saved items</Link></div>
    <button onClick={async () => { await supabase().auth.signOut(); location.href = "/login"; }} className="bg-white flex w-full items-center gap-3 rounded-lg p-4 font-semibold text-red-600"><LogOut size={20} />Log out</button></main>);
}
