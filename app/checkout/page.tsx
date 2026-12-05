"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, MessageCircle, Tag } from "lucide-react";
import Field from "@/components/Field";
import { supabase } from "@/lib/supabase/client";
import { useCart } from "@/lib/cart";
import { waLink } from "@/lib/settings";
import { naira } from "@/lib/format";
import { phoneError } from "@/lib/validate";
type Zone = { state: string; fee: number };
type Addr = { id: string; label: string; name: string; phone: string; address: string; city: string; state: string | null };
export default function Checkout() {
  const { cart, total, clear, wa } = useCart(); const [f, setF] = useState({ name: "", phone: "", address: "", city: "", state: "", note: "", coupon: "" }); const [zones, setZones] = useState<Zone[]>([]); const [saved, setSaved] = useState<Addr[]>([]); const [saveAddr, setSaveAddr] = useState(true);
  const fill = (a: Addr) => setF((x) => ({ ...x, name: a.name, phone: a.phone, address: a.address, city: a.city, state: a.state ?? x.state }));
  const [applied, setApplied] = useState<{ code: string; discount: number } | null>(null); const [cMsg, setCMsg] = useState(""); const [errs, setErrs] = useState<Record<string, string>>({}); const [top, setTop] = useState(""); const [busy, setBusy] = useState(false); const [done, setDone] = useState<number | null>(null);
  useEffect(() => { (async () => { const sb = supabase(); const { data: { user } } = await sb.auth.getUser(); if (user) { const { data } = await sb.from("profiles").select("full_name,phone").eq("id", user.id).single(); if (data) setF((x) => ({ ...x, name: data.full_name ?? "", phone: data.phone ?? "" })); }
    const z = await sb.from("delivery_zones").select("state,fee").eq("active", true).order("state"); setZones((z.data ?? []) as Zone[]); const a = await sb.from("addresses").select("id,label,name,phone,address,city,state").order("is_default", { ascending: false }); const list = (a.data ?? []) as Addr[]; setSaved(list); if (list[0]) fill(list[0]); })(); }, []);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  const fee = zones.length ? zones.find((z) => z.state === f.state)?.fee ?? 0 : 0; const discount = applied ? Math.min(applied.discount, total) : 0; const grand = total - discount + fee;
  const apply = async () => { setCMsg(""); setApplied(null); if (!f.coupon.trim()) return; const { data, error } = await supabase().rpc("check_coupon", { p_code: f.coupon, p_subtotal: total }); if (error) return setCMsg(error.message);
    if (data?.valid) { setApplied({ code: f.coupon.trim().toUpperCase(), discount: data.discount }); setCMsg(`Coupon applied: you save ${naira(data.discount)}`); } else setCMsg(data?.message ?? "That coupon is not valid"); };
  const submit = async (e: React.FormEvent) => { e.preventDefault(); setTop("");
    const v: Record<string, string> = { name: f.name.trim().length < 2 ? "Enter your full name" : "", phone: phoneError(f.phone), address: f.address.trim().length < 5 ? "Enter your full delivery address" : "", city: f.city.trim().length < 2 ? "Enter your city" : "", state: zones.length && !f.state ? "Choose your state" : "" };
    Object.keys(v).forEach((k) => !v[k] && delete v[k]); setErrs(v); if (Object.keys(v).length) return; setBusy(true);
    const items = cart.map((c) => ({ id: c.id.split("|")[0], qty: c.qty, variant: c.id.includes("|") ? c.id.split("|")[1] : "" }));
    const { data, error } = await supabase().rpc("place_order", { p_items: items, p_name: f.name, p_phone: f.phone.replace(/\s/g, ""), p_address: f.address, p_city: f.city, p_note: f.note, p_state: zones.length ? f.state : null, p_coupon: applied?.code ?? null });
    setBusy(false); if (error) return setTop(error.message); if (saveAddr && !saved.some((a) => a.address === f.address && a.city === f.city)) { const { data: { user } } = await supabase().auth.getUser(); if (user) await supabase().from("addresses").insert({ user_id: user.id, label: "Home", name: f.name.trim(), phone: f.phone.replace(/\s/g, ""), address: f.address.trim(), city: f.city.trim(), state: f.state || null, is_default: saved.length === 0 }); }
    setDone(Number(data)); clear(); };
  if (done) return (<main className="mx-auto max-w-md px-3 py-10"><div className="bg-white rounded-lg p-8 text-center"><CheckCircle2 className="mx-auto text-green-600" size={52} /><h1 className="mt-3 text-2xl font-extrabold">Order placed</h1><p className="mt-1">Your order number is <b>#{done}</b></p>
    <p className="mt-2 text-sm text-gray-600">Our team will confirm your order shortly. You can follow its progress in your account.</p>
    <a href={waLink(wa, `Hello, I just placed order #${done}. Please confirm.`)} target="_blank" rel="noopener noreferrer" className="mt-5 flex items-center justify-center gap-2 rounded-full bg-green-500 py-3 font-semibold text-white"><MessageCircle size={18} />Message us on WhatsApp</a>
    <Link href="/account/orders" className="mt-2 block rounded-full bg-nomzy py-3 font-bold text-white">Track my order</Link></div></main>);
  if (!cart.length) return (<main className="mx-auto max-w-md px-3 py-10"><div className="bg-white rounded-lg p-8 text-center"><h1 className="text-xl font-bold">Your cart is empty</h1><Link href="/" className="mt-4 inline-block rounded-full bg-nomzy px-6 py-2.5 font-semibold text-white">Start shopping</Link></div></main>);
  return (<main className="mx-auto grid max-w-5xl gap-4 px-3 py-5 md:grid-cols-[1fr_340px]"><form onSubmit={submit} noValidate className="bg-white space-y-3 rounded-lg p-5"><h1 className="text-2xl font-extrabold tracking-tight">Delivery details</h1>
    {saved.length > 0 && <label className="block text-sm"><span className="font-medium">Use a saved address</span><select onChange={(e) => { const a = saved.find((x) => x.id === e.target.value); if (a) fill(a); }} defaultValue={saved[0]?.id} className="mt-1 w-full border px-3 py-2">{saved.map((a) => <option key={a.id} value={a.id}>{a.label} — {a.address}, {a.city}</option>)}</select></label>}
    <Field label="Full name" value={f.name} onChange={set("name")} error={errs.name} autoComplete="name" /><Field label="Phone number" type="tel" value={f.phone} onChange={set("phone")} error={errs.phone} placeholder="0803 123 4567" autoComplete="tel" />
    <Field label="Delivery address" value={f.address} onChange={set("address")} error={errs.address} autoComplete="street-address" /><div className="grid gap-3 sm:grid-cols-2"><Field label="City / area" value={f.city} onChange={set("city")} error={errs.city} autoComplete="address-level2" />
      {zones.length > 0 && <label className="block text-sm"><span className="font-medium">State</span><select value={f.state} onChange={set("state")} className="mt-1 w-full border px-3 py-2"><option value="">Choose state…</option>{zones.map((z) => <option key={z.state} value={z.state}>{z.state}</option>)}</select>{errs.state && <span role="alert" className="text-xs text-red-600">{errs.state}</span>}</label>}</div>
    <label className="block text-sm"><span className="font-medium">Note for the seller (optional)</span><textarea rows={2} value={f.note} onChange={set("note")} className="mt-1 w-full border px-3 py-2 outline-none" /></label>
    <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={saveAddr} onChange={(e) => setSaveAddr(e.target.checked)} />Save this address for next time</label>
    <div><p className="flex items-center gap-1 text-sm font-medium"><Tag size={15} />Have a coupon?</p><div className="mt-1 flex gap-2"><input value={f.coupon} onChange={(e) => { setF({ ...f, coupon: e.target.value.toUpperCase() }); setApplied(null); setCMsg(""); }} placeholder="Enter code" className="w-full max-w-[14rem] border px-3 py-2" /><button type="button" onClick={apply} className="rounded-full bg-white px-5 py-2 font-semibold">Apply</button></div>{cMsg && <p className={"mt-1 text-sm " + (applied ? "text-green-700" : "text-red-600")}>{cMsg}</p>}</div>
    {top && <p role="alert" className="text-sm text-red-600">{top}</p>}<button disabled={busy} className="w-full rounded-full bg-nomzy py-3 font-bold text-white disabled:opacity-60">{busy ? "Placing order…" : `Place order · ${naira(grand)}`}</button>
    <p className="text-xs text-gray-600">Payment is arranged with our team when they confirm your order.</p></form>
    <aside className="bg-white h-fit rounded-lg p-4"><h2 className="font-bold">Order summary</h2><ul className="mt-2 space-y-2 text-sm">{cart.map((c) => <li key={c.id} className="flex justify-between gap-2"><span className="line-clamp-1">{c.qty} × {c.name}</span><b>{naira(c.price * c.qty)}</b></li>)}</ul>
      <div className="mt-3 space-y-1 border-t border-white/60 pt-3 text-sm"><p className="flex justify-between"><span>Subtotal</span><span>{naira(total)}</span></p>{discount > 0 && <p className="flex justify-between text-green-700"><span>Discount</span><span>-{naira(discount)}</span></p>}
        <p className="flex justify-between"><span>Delivery</span><span>{zones.length ? (f.state ? naira(fee) : "Choose state") : "Confirmed after order"}</span></p><p className="flex justify-between border-t border-white/60 pt-2 text-base font-bold"><span>Total</span><span>{naira(grand)}</span></p></div></aside></main>);
}
