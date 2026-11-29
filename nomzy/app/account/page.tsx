"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase/client";
type Me = { email: string; name: string; role: string };
export default function Account() {
  const [me, setMe] = useState<Me | null>(null); const [state, setState] = useState<"load" | "in" | "out">("load");
  useEffect(() => { (async () => { const sb = supabase(); const { data: { user } } = await sb.auth.getUser(); if (!user) return setState("out");
    const { data } = await sb.from("profiles").select("full_name,role").eq("id", user.id).single(); setMe({ email: user.email ?? "", name: data?.full_name || user.email || "Customer", role: data?.role ?? "customer" }); setState("in"); })(); }, []);
  if (state === "load") return <main className="px-3 py-10 text-center">Loading…</main>;
  if (state === "out") return (<main className="mx-auto max-w-md px-3 py-10"><div className="bg-white rounded-lg p-8 text-center"><p className="text-5xl">👋</p><h1 className="mt-2 text-xl font-bold">Welcome to NOMZY</h1><p className="text-sm text-gray-600">Log in to see your account.</p>
    <Link href="/login" className="mt-4 block rounded bg-nomzy py-3 font-bold text-white">Log in</Link><Link href="/register" className="mt-2 block rounded bg-white py-3 font-semibold">Create account</Link></div></main>);
  const staff = me!.role === "admin" || me!.role === "staff";
  return (<main className="mx-auto max-w-xl space-y-3 px-3 py-4"><div className="bg-white flex items-center gap-3 rounded-lg p-4"><div className="flex h-14 w-14 items-center justify-center rounded-full bg-nomzy text-2xl font-black text-white">{me!.name[0]?.toUpperCase()}</div>
    <div><p className="text-lg font-bold">{me!.name}</p><p className="text-sm text-gray-600">{me!.email}</p><span className="mt-1 inline-block rounded-full bg-nomzy-soft px-3 py-0.5 text-xs font-semibold capitalize text-nomzy-dark">{me!.role}</span></div></div>
    {staff && <Link href="/admin" className="flex items-center justify-between rounded-lg bg-gradient-to-r from-[var(--ink)] to-neutral-700 p-5 text-white shadow-xl"><span><span className="block text-xs uppercase tracking-widest text-white/60">Store management</span><span className="text-xl font-bold">Open Admin Dashboard</span></span><span className="text-3xl">→</span></Link>}
    <div className="bg-white divide-y divide-white/50 rounded-lg"><Link href="/cart" className="block p-4">🛒 My cart</Link><Link href="/wishlist" className="block p-4">💛 Saved items</Link><p className="p-4 text-gray-500">📦 Order history — available once online checkout launches</p></div>
    <button onClick={async () => { await supabase().auth.signOut(); location.href = "/"; }} className="bg-white w-full rounded-lg p-4 font-semibold text-red-600">Log out</button></main>);
}
