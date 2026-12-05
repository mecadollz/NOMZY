import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { categories } from "@/lib/data";
export default function Footer({ siteName, tagline, wa }: { siteName: string; tagline: string; wa: string }) {
  return (<footer id="help" className="mt-12 bg-nomzy-ink text-gray-300"><div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
    <div><p className="text-2xl font-black text-nomzy">{siteName}</p><p className="mt-2 text-sm">{tagline}</p><a href={wa} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-full bg-green-500 px-4 py-2 text-sm font-semibold text-white"><MessageCircle size={16} />Chat on WhatsApp</a></div>
    <div><p className="mb-3 font-semibold text-white">Shop</p><ul className="space-y-1.5 text-sm">{categories.slice(0, 7).map((c) => <li key={c.slug}><Link href={"/category/" + c.slug} className="hover:text-white">{c.name}</Link></li>)}</ul></div>
    <div><p className="mb-3 font-semibold text-white">More categories</p><ul className="space-y-1.5 text-sm">{categories.slice(7).map((c) => <li key={c.slug}><Link href={"/category/" + c.slug} className="hover:text-white">{c.name}</Link></li>)}</ul></div>
    <div><p className="mb-3 font-semibold text-white">Your account</p><ul className="space-y-1.5 text-sm"><li><Link href="/account" className="hover:text-white">My account</Link></li><li><Link href="/account/orders" className="hover:text-white">Track my orders</Link></li><li><Link href="/wishlist" className="hover:text-white">Saved items</Link></li><li><Link href="/cart" className="hover:text-white">Cart</Link></li></ul></div></div>
    <div className="border-t border-white/10 px-4 pb-28 pt-4 text-center text-xs">© {new Date().getFullYear()} {siteName}. All rights reserved.<span className="mx-2">·</span><Link href="/terms" className="hover:text-white">Terms</Link><span className="mx-2">·</span><Link href="/privacy" className="hover:text-white">Privacy</Link><span className="mx-2">·</span><Link href="/returns" className="hover:text-white">Returns</Link></div></footer>);
}
