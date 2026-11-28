"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
const items: [string, string | null][] = [["Overview", "/admin"], ["Products", "/admin/products"], ["Add New Product", "/admin/products/new"], ["Categories", "/admin/categories"],
 ["Orders", null], ["Customers", null], ["Reviews", null], ["Discounts & Coupons", null], ["Banners & Promotions", null], ["Inventory Management", null], ["Payments", null], ["Delivery Management", null], ["Analytics", null], ["Website Settings", null]];
export default function AdminSidebar() {
  const path = usePathname(); const [open, setOpen] = useState(false);
  return (<>
    <button aria-label="Menu" onClick={() => setOpen(!open)} className="fixed left-3 top-3 z-[60] rounded bg-nomzy-ink p-2 text-white lg:hidden">{open ? <X size={20} /> : <Menu size={20} />}</button>
    <aside className={"fixed inset-y-0 left-0 z-50 w-64 overflow-y-auto bg-nomzy-ink p-4 pt-16 text-sm text-gray-300 transition-transform lg:translate-x-0 lg:pt-4 " + (open ? "translate-x-0" : "-translate-x-full")}>
      <a href="/admin" className="mb-1 block text-2xl font-black text-nomzy">NOMZY</a><p className="mb-4 text-xs">Admin dashboard</p>
      <nav className="space-y-1">{items.map(([label, href]) => href
        ? <a key={label} href={href} onClick={() => setOpen(false)} className={"block rounded px-3 py-2 " + (path === href ? "bg-nomzy text-white" : "hover:bg-white/10")}>{label}</a>
        : <span key={label} aria-disabled className="flex cursor-not-allowed items-center justify-between rounded px-3 py-2 opacity-40">{label}<em className="text-[10px] not-italic">Soon</em></span>)}</nav>
      <a href="/" className="mt-6 block rounded border border-white/20 px-3 py-2 text-center hover:bg-white/10">← View store</a></aside></>);
}
