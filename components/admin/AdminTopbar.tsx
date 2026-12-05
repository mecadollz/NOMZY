"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LayoutDashboard, Menu, Package, Search, ShoppingBag } from "lucide-react";
import { supabase } from "@/lib/supabase/client";
type Res = { key: string; kind: string; label: string; sub: string; href: string };
export function AdminTopbar() {
  const router = useRouter(); const [open, setOpen] = useState(false); const [q, setQ] = useState(""); const [res, setRes] = useState<Res[]>([]); const [busy, setBusy] = useState(false); const input = useRef<HTMLInputElement>(null);
  useEffect(() => { const k = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen(true); } if (e.key === "Escape") setOpen(false); }; const o = () => setOpen(true);
    window.addEventListener("keydown", k); window.addEventListener("admin-search", o); return () => { window.removeEventListener("keydown", k); window.removeEventListener("admin-search", o); }; }, []);
  useEffect(() => { if (open) setTimeout(() => input.current?.focus(), 50); else { setQ(""); setRes([]); } }, [open]);
  useEffect(() => { const term = q.replace(/[%,()*]/g, "").trim(); if (term.length < 2) { setRes([]); return; } setBusy(true);
    const t = setTimeout(async () => { const sb = supabase(); const like = `%${term}%`; const num = /^\d{1,12}$/.test(term);
      const [o, p, c] = await Promise.all([sb.from("orders").select("id,order_no,customer_name,total,status").or(`customer_name.ilike.${like},phone.ilike.${like}${num ? `,order_no.eq.${term}` : ""}`).limit(5), sb.from("products").select("id,name,price").ilike("name", like).limit(5), sb.from("profiles").select("id,email,full_name").or(`email.ilike.${like},full_name.ilike.${like}`).limit(5)]);
      setRes([...(o.data ?? []).map((x: any) => ({ key: "o" + x.id, kind: "Order", label: `#${x.order_no} · ${x.customer_name}`, sub: x.status, href: `/admin/orders?q=${x.order_no}` })), ...(p.data ?? []).map((x: any) => ({ key: "p" + x.id, kind: "Product", label: x.name, sub: `₦${x.price.toLocaleString("en-NG")}`, href: `/admin/products?q=${encodeURIComponent(x.name)}` })),
        ...(c.data ?? []).map((x: any) => ({ key: "c" + x.id, kind: "Customer", label: x.full_name || x.email, sub: x.email, href: `/admin/customers/${x.id}` }))]); setBusy(false); }, 250); return () => clearTimeout(t); }, [q]);
  return (<><div className="sticky top-0 z-30 flex items-center justify-end gap-2 border-b border-white/40 bg-white/40 px-3 py-2 pl-14 backdrop-blur-xl lg:pl-8">
    <button onClick={() => setOpen(true)} className="flex flex-1 items-center gap-2 rounded-full bg-white/60 px-4 py-2 text-left text-sm text-gray-600 sm:max-w-md"><Search size={16} />Search orders, products, customers…<kbd className="ml-auto hidden rounded bg-white/70 px-1.5 text-[11px] sm:block">Ctrl K</kbd></button>
    <Link href="/" className="hidden rounded-full bg-white/60 px-4 py-2 text-sm font-semibold sm:block">View store</Link></div>
    {open && <div className="fixed inset-0 z-[80] flex items-start justify-center bg-black/40 p-3 pt-20 backdrop-blur-sm" onClick={() => setOpen(false)}><div role="dialog" aria-label="Search" className="bg-white w-full max-w-xl rounded-2xl p-3" onClick={(e) => e.stopPropagation()}>
      <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Type an order number, name, phone, product or email…" className="w-full border px-4 py-3" />
      <ul className="mt-2 max-h-80 overflow-y-auto">{res.map((r) => <li key={r.key}><button onClick={() => { setOpen(false); router.push(r.href); }} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left hover:bg-white/70"><span className="w-20 shrink-0 text-xs font-semibold uppercase tracking-wide text-nomzy">{r.kind}</span><span className="flex-1 truncate">{r.label}</span><span className="text-xs text-gray-600">{r.sub}</span></button></li>)}
        {!res.length && <li className="px-3 py-4 text-center text-sm text-gray-600">{busy ? "Searching…" : q.trim().length < 2 ? "Start typing to search." : "No matches."}</li>}</ul></div></div>}</>);
}
export function AdminTabBar() {
  const tabs: [string, React.ReactNode, string | null][] = [["Home", <LayoutDashboard key="h" size={20} />, "/admin"], ["Orders", <ShoppingBag key="o" size={20} />, "/admin/orders"], ["Products", <Package key="p" size={20} />, "/admin/products"], ["Search", <Search key="s" size={20} />, null], ["Menu", <Menu key="m" size={20} />, null]];
  return (<nav aria-label="Admin" className="glass-dark fixed inset-x-3 bottom-3 z-40 flex justify-around rounded-3xl px-1 py-2 text-[11px] text-gray-200 lg:hidden" style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}>
    {tabs.map(([label, icon, href]) => href ? <Link key={label} href={href} className="flex w-16 flex-col items-center gap-0.5 py-1">{icon}{label}</Link> : <button key={label} onClick={() => window.dispatchEvent(new Event(label === "Search" ? "admin-search" : "admin-menu"))} className="flex w-16 flex-col items-center gap-0.5 py-1">{icon}{label}</button>)}</nav>);
}
