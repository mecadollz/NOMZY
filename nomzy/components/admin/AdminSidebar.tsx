"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { supabase } from "@/lib/supabase/client";
type Item = [string, string | null, boolean?];
const items: Item[] = [["📊 Overview", "/admin"], ["🎨 Studio", "/admin/studio", true], ["📦 Products", "/admin/products"], ["➕ Add New Product", "/admin/products/new"], ["🗂️ Categories", "/admin/categories"],
 ["👥 Team & Customers", "/admin/team", true], ["🧾 Orders", null], ["⭐ Reviews", null], ["🏷️ Discounts & Coupons", null], ["🖼️ Banners & Promotions", null], ["📋 Inventory", null], ["💳 Payments", null], ["🚚 Delivery", null], ["📈 Analytics", null]];
export default function AdminSidebar() {
  const path = usePathname(); const [open, setOpen] = useState(false); const [role, setRole] = useState("");
  useEffect(() => { (async () => { const sb = supabase(); const { data: { user } } = await sb.auth.getUser(); if (!user) return; const { data } = await sb.from("profiles").select("role").eq("id", user.id).single(); setRole(data?.role ?? ""); })(); }, []);
  return (<>
    <button aria-label="Menu" onClick={() => setOpen(!open)} className="fixed left-3 top-3 z-[60] rounded-xl bg-black/70 p-2 text-white backdrop-blur lg:hidden">{open ? <X size={20} /> : <Menu size={20} />}</button>
    <aside className={"fixed inset-y-0 left-0 z-50 w-64 overflow-y-auto glass-dark p-4 pt-16 text-sm text-gray-200 transition-transform lg:translate-x-0 lg:pt-4 " + (open ? "translate-x-0" : "-translate-x-full")}>
      <a href="/admin" className="mb-1 block text-2xl font-black text-nomzy">NOMZY</a><p className="mb-4 text-xs capitalize text-gray-400">{role || "…"} dashboard</p>
      <nav className="space-y-1">{items.filter(([, , adminOnly]) => !adminOnly || role === "admin").map(([label, href]) => href
        ? <a key={label} href={href} onClick={() => setOpen(false)} className={"block rounded-xl px-3 py-2 transition " + (path === href ? "bg-nomzy text-white shadow-lg" : "hover:bg-white/10")}>{label}</a>
        : <span key={label} aria-disabled className="flex cursor-not-allowed items-center justify-between rounded-xl px-3 py-2 opacity-40">{label}<em className="text-[10px] not-italic">Soon</em></span>)}</nav>
      <a href="/" className="mt-6 block rounded-xl border border-white/20 px-3 py-2 text-center hover:bg-white/10">← View store</a>
      <button onClick={async () => { await supabase().auth.signOut(); location.href = "/login"; }} className="mt-2 w-full rounded-xl border border-white/20 px-3 py-2 hover:bg-white/10">Log out</button></aside></>);
}
