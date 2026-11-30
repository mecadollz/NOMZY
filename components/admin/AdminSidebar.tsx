"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Palette, Package, PlusCircle, Tags, ShoppingBag, Boxes, Users, Star, Ticket, Image as ImageIcon, CreditCard, Truck, Menu, X, ExternalLink, LogOut, type LucideIcon } from "lucide-react";
import { supabase } from "@/lib/supabase/client";
type Item = { label: string; href?: string; icon: LucideIcon; adminOnly?: boolean };
const groups: { title: string; items: Item[] }[] = [
  { title: "Overview", items: [{ label: "Dashboard", href: "/admin", icon: LayoutDashboard }] },
  { title: "Catalogue", items: [{ label: "Products", href: "/admin/products", icon: Package }, { label: "Add new product", href: "/admin/products/new", icon: PlusCircle }, { label: "Categories", href: "/admin/categories", icon: Tags }, { label: "Inventory", href: "/admin/inventory", icon: Boxes }] },
  { title: "Sales", items: [{ label: "Orders", href: "/admin/orders", icon: ShoppingBag }, { label: "Reviews", href: "/admin/reviews", icon: Star }, { label: "Coupons & discounts", href: "/admin/coupons", icon: Ticket, adminOnly: true }, { label: "Payments", icon: CreditCard }, { label: "Delivery fees", href: "/admin/delivery", icon: Truck, adminOnly: true }] },
  { title: "Website", items: [{ label: "Studio", href: "/admin/studio", icon: Palette, adminOnly: true }, { label: "Banners & promotions", icon: ImageIcon }, { label: "Team & customers", href: "/admin/team", icon: Users, adminOnly: true }] }];
export default function AdminSidebar() {
  const path = usePathname(); const [open, setOpen] = useState(false); const [role, setRole] = useState("");
  useEffect(() => { (async () => { const sb = supabase(); const { data: { user } } = await sb.auth.getUser(); if (!user) return; const { data } = await sb.from("profiles").select("role").eq("id", user.id).single(); setRole(data?.role ?? ""); })(); }, []);
  return (<><button aria-label="Menu" onClick={() => setOpen(!open)} className="fixed left-3 top-3 z-[60] rounded-xl bg-black/70 p-2 text-white backdrop-blur lg:hidden">{open ? <X size={20} /> : <Menu size={20} />}</button>
    <aside className={"fixed inset-y-0 left-0 z-50 w-64 overflow-y-auto glass-dark p-4 pt-16 text-sm text-gray-200 transition-transform lg:translate-x-0 lg:pt-5 " + (open ? "translate-x-0" : "-translate-x-full")}>
      <a href="/admin" className="block text-2xl font-black text-nomzy">NOMZY</a><p className="mb-4 text-xs capitalize text-gray-400">{role || "…"} workspace</p>
      {groups.map((g) => { const items = g.items.filter((i) => !i.adminOnly || role === "admin"); if (!items.length) return null; return (<div key={g.title} className="mb-4"><p className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-widest text-gray-500">{g.title}</p><nav className="space-y-0.5">{items.map((i) => { const I = i.icon; return i.href
        ? <a key={i.label} href={i.href} onClick={() => setOpen(false)} className={"flex items-center gap-3 rounded-xl px-3 py-2 transition " + (path === i.href ? "bg-nomzy text-white shadow-lg" : "hover:bg-white/10")}><I size={17} />{i.label}</a>
        : <span key={i.label} aria-disabled className="flex cursor-not-allowed items-center gap-3 rounded-xl px-3 py-2 opacity-40"><I size={17} />{i.label}<em className="ml-auto text-[10px] not-italic">Soon</em></span>; })}</nav></div>); })}
      <a href="/" className="flex items-center justify-center gap-2 rounded-xl border border-white/20 px-3 py-2 hover:bg-white/10"><ExternalLink size={15} />View store</a>
      <button onClick={async () => { await supabase().auth.signOut(); location.href = "/login"; }} className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 px-3 py-2 hover:bg-white/10"><LogOut size={15} />Log out</button></aside></>);
}
