"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, MessageCircle } from "lucide-react";
import Field from "@/components/Field";
import { supabase } from "@/lib/supabase/client";
import { useCart } from "@/lib/cart";
import { waLink } from "@/lib/settings";
import { naira } from "@/lib/format";
import { phoneError } from "@/lib/validate";
export default function Checkout() {
  const { cart, total, clear, wa } = useCart(); const [f, setF] = useState({ name: "", phone: "", address: "", city: "", note: "" }); const [errs, setErrs] = useState<Record<string, string>>({}); const [top, setTop] = useState(""); const [busy, setBusy] = useState(false); const [done, setDone] = useState<number | null>(null);
  useEffect(() => { (async () => { const sb = supabase(); const { data: { user } } = await sb.auth.getUser(); if (!user) return; const { data } = await sb.from("profiles").select("full_name,phone").eq("id", user.id).single(); if (data) setF((x) => ({ ...x, name: data.full_name ?? "", phone: data.phone ?? "" })); })(); }, []);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const submit = async (e: React.FormEvent) => { e.preventDefault(); setTop("");
    const v: Record<string, string> = { name: f.name.trim().length < 2 ? "Enter your full name" : "", phone: phoneError(f.phone), address: f.address.trim().length < 5 ? "Enter your full delivery address" : "", city: f.city.trim().length < 2 ? "Enter your city" : "" };
    Object.keys(v).forEach((k) => !v[k] && delete v[k]); setErrs(v); if (Object.keys(v).length) return; setBusy(true);
    const items = cart.map((c) => ({ id: c.id.split("|")[0], qty: c.qty, variant: c.id.includes("|") ? c.id.split("|")[1] : "" }));
    const { data, error } = await supabase().rpc("place_order", { p_items: items, p_name: f.name, p_phone: f.phone.replace(/\s/g, ""), p_address: f.address, p_city: f.city, p_note: f.note });
    setBusy(false); if (error) return setTop(error.message); setDone(Number(data)); clear(); };
  if (done) return (<main className="mx-auto max-w-md px-3 py-10"><div className="bg-white rounded-lg p-8 text-center"><CheckCircle2 className="mx-auto text-green-600" size={52} /><h1 className="mt-3 text-2xl font-extrabold">Order placed</h1><p className="mt-1">Your order number is <b>#{done}</b></p>
    <p className="mt-2 text-sm text-gray-600">Our team will confirm your order and delivery fee shortly. You can follow its progress in your account.</p>
    <a href={waLink(wa, `Hello, I just placed order #${done} on NOMZY. Please confirm.`)} target="_blank" rel="noopener noreferrer" className="mt-5 flex items-center justify-center gap-2 rounded-full bg-green-500 py-3 font-semibold text-white"><MessageCircle size={18} />Message us on WhatsApp</a>
    <Link href="/account/orders" className="mt-2 block rounded-full bg-nomzy py-3 font-bold text-white">Track my order</Link></div></main>);
  if (!cart.length) return (<main className="mx-auto max-w-md px-3 py-10"><div className="bg-white rounded-lg p-8 text-center"><h1 className="text-xl font-bold">Your cart is empty</h1><Link href="/" className="mt-4 inline-block rounded-full bg-nomzy px-6 py-2.5 font-semibold text-white">Start shopping</Link></div></main>);
  return (<main className="mx-auto grid max-w-5xl gap-4 px-3 py-5 md:grid-cols-[1fr_320px]"><form onSubmit={submit} noValidate className="bg-white space-y-3 rounded-lg p-5"><h1 className="text-2xl font-extrabold tracking-tight">Delivery details</h1>
    <Field label="Full name" value={f.name} onChange={set("name")} error={errs.name} autoComplete="name" /><Field label="Phone number" type="tel" value={f.phone} onChange={set("phone")} error={errs.phone} placeholder="0803 123 4567" autoComplete="tel" />
    <Field label="Delivery address" value={f.address} onChange={set("address")} error={errs.address} autoComplete="street-address" /><Field label="City" value={f.city} onChange={set("city")} error={errs.city} autoComplete="address-level2" />
    <label className="block text-sm"><span className="font-medium">Note for the seller (optional)</span><textarea rows={2} value={f.note} onChange={set("note")} className="mt-1 w-full border px-3 py-2 outline-none" /></label>
    {top && <p role="alert" className="text-sm text-red-600">{top}</p>}<button disabled={busy} className="w-full rounded-full bg-nomzy py-3 font-bold text-white disabled:opacity-60">{busy ? "Placing order…" : `Place order · ${naira(total)}`}</button>
    <p className="text-xs text-gray-600">Payment is arranged with our team when they confirm your order.</p></form>
    <aside className="bg-white h-fit rounded-lg p-4"><h2 className="font-bold">Your items</h2><ul className="mt-2 space-y-2 text-sm">{cart.map((c) => <li key={c.id} className="flex justify-between gap-2"><span className="line-clamp-1">{c.qty} × {c.name}</span><b>{naira(c.price * c.qty)}</b></li>)}</ul><div className="mt-3 flex justify-between border-t border-white/60 pt-3"><span>Subtotal</span><b>{naira(total)}</b></div></aside></main>);
}
