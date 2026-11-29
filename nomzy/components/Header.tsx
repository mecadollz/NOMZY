"use client";
import { useState } from "react";
import { Search, User, HelpCircle, ShoppingCart, Menu } from "lucide-react";
import { categories } from "@/lib/data";
export default function Header({ siteName, logoUrl, announcement }: { siteName: string; logoUrl: string; announcement: string }) {
  const [q, setQ] = useState("");
  return (<header className="sticky top-0 z-40 bg-white shadow">
    <div className="bg-nomzy-ink py-1 text-center text-xs text-white">{announcement}</div>
    <div className="mx-auto flex max-w-7xl items-center gap-3 px-3 py-2">
      <a href="/" className="shrink-0 text-2xl font-black tracking-tight text-nomzy">{logoUrl ? <img src={logoUrl} alt={siteName} className="h-9 w-auto" /> : siteName}</a>
      <form role="search" onSubmit={(e) => { e.preventDefault(); }} className="flex flex-1">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products, brands and categories" className="w-full rounded-l border px-3 py-2 text-sm outline-none focus:border-nomzy" />
        <button aria-label="Search" className="rounded-r bg-nomzy px-4 text-white"><Search size={18} /></button></form>
      <nav className="hidden items-center gap-5 text-sm md:flex">
        <a className="flex items-center gap-1" href="/login"><User size={18} />Account</a><a className="flex items-center gap-1" href="#help"><HelpCircle size={18} />Help</a></nav>
      <a href="#" aria-label="Cart" className="flex items-center gap-1 text-sm"><ShoppingCart size={20} /><span className="hidden sm:inline">Cart</span></a></div>
    <nav className="no-scrollbar border-t"><ul className="mx-auto flex max-w-7xl gap-5 overflow-x-auto px-3 py-2 text-sm">
      <li className="flex shrink-0 items-center gap-1 font-semibold text-nomzy"><Menu size={16} />All</li>
      {categories.map((c) => <li key={c.slug} className="shrink-0"><a href={"#" + c.slug} className="hover:text-nomzy">{c.name}</a></li>)}</ul></nav></header>);
}
