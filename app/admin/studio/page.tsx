"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { defaults, fonts, fontUrl, merge, type Settings } from "@/lib/settings";
export default function Studio() {
  const sb = supabase(); const [s, setS] = useState<Settings>(defaults); const [loaded, setLoaded] = useState(false); const [busy, setBusy] = useState(false); const [msg, setMsg] = useState(""); const [err, setErr] = useState("");
  useEffect(() => { sb.from("site_settings").select("settings").eq("id", 1).single().then(({ data }) => { setS(merge(data?.settings)); setLoaded(true); }); }, []);
  useEffect(() => { const r = document.documentElement.style; r.setProperty("--primary", s.primary); r.setProperty("--ink", s.ink); r.setProperty("--soft", s.soft); r.setProperty("--radius", s.radius + "px"); r.setProperty("--blur", s.blur + "px"); r.setProperty("--glass", String(s.glass / 100)); r.setProperty("--font", `'${s.font}'`);
    let l = document.getElementById("studio-font") as HTMLLinkElement | null; if (!l) { l = document.createElement("link"); l.id = "studio-font"; l.rel = "stylesheet"; document.head.appendChild(l); } l.href = fontUrl(s.font); }, [s]);
  useEffect(() => () => { const r = document.documentElement.style; ["--primary", "--ink", "--soft", "--radius", "--blur", "--glass", "--font"].forEach((k) => r.removeProperty(k)); document.getElementById("studio-font")?.remove(); }, []);
  const up = <K extends keyof Settings>(k: K, v: Settings[K]) => { setS((x) => ({ ...x, [k]: v })); setMsg(""); };
  const logo = async (e: React.ChangeEvent<HTMLInputElement>) => { const f = e.target.files?.[0]; e.target.value = ""; if (!f) return; setErr("");
    if (!/^image\/(png|jpeg|webp)$/.test(f.type) || f.size > 2 * 1024 * 1024) return setErr("Logo must be PNG, JPG or WebP, under 2MB");
    const path = `logo-${Date.now()}.${f.type.split("/")[1]}`; const { error } = await sb.storage.from("site-assets").upload(path, f); if (error) return setErr(error.message);
    up("logoUrl", sb.storage.from("site-assets").getPublicUrl(path).data.publicUrl); };
  const heroImg = async (e: React.ChangeEvent<HTMLInputElement>) => { const f = e.target.files?.[0]; e.target.value = ""; if (!f) return; setErr("");
    if (!/^image\/(png|jpeg|webp)$/.test(f.type) || f.size > 3 * 1024 * 1024) return setErr("Hero image must be PNG, JPG or WebP, under 3MB");
    const path = `hero-${Date.now()}.${f.type.split("/")[1]}`; const { error } = await sb.storage.from("site-assets").upload(path, f); if (error) return setErr(error.message);
    up("heroImage", sb.storage.from("site-assets").getPublicUrl(path).data.publicUrl); };
  const save = async () => { setBusy(true); setErr(""); if (s.siteName.trim().length < 2) { setBusy(false); return setErr("Enter a site name"); }
    const { error } = await sb.from("site_settings").upsert({ id: 1, settings: s, updated_at: new Date().toISOString() }); setBusy(false); error ? setErr(error.message) : setMsg("Saved! Your store has been updated."); };
  if (!loaded) return <p>Loading Studio…</p>;
  const card = "rounded-lg bg-white p-4"; const lab = "block text-sm font-medium";
  const range = (k: "radius" | "blur" | "glass" | "splash", name: string, min: number, max: number) => <label className={lab}>{name}: {s[k]}<input type="range" min={min} max={max} value={s[k]} onChange={(e) => up(k, Number(e.target.value))} className="mt-1 w-full" /></label>;
  return (<div className="max-w-4xl space-y-4"><div className="flex flex-wrap items-center justify-between gap-2"><div><h1 className="text-2xl font-bold">🎨 Studio</h1><p className="text-sm text-gray-600">Changes preview live on this page. Click Save to publish them to your store.</p></div>
      <div className="flex gap-2"><button onClick={() => { setS(defaults); setMsg(""); }} className="rounded bg-white px-4 py-2 text-sm font-semibold">Reset</button><button onClick={save} disabled={busy} className="rounded bg-nomzy px-5 py-2 font-bold text-white disabled:opacity-60">{busy ? "Saving…" : "Save & publish"}</button></div></div>
    {msg && <p className="rounded bg-green-100 p-2 text-sm text-green-800">{msg}</p>}{err && <p role="alert" className="rounded bg-red-100 p-2 text-sm text-red-700">{err}</p>}
    <section className={card}><h2 className="font-bold">Brand</h2><div className="mt-3 grid gap-3 sm:grid-cols-2">
      <label className={lab}>Site name<input value={s.siteName} onChange={(e) => up("siteName", e.target.value)} className="mt-1 w-full border px-3 py-2" /></label>
      <label className={lab}>Tagline<input value={s.tagline} onChange={(e) => up("tagline", e.target.value)} className="mt-1 w-full border px-3 py-2" /></label>
      <label className={lab + " sm:col-span-2"}>Login page headline<input value={s.authTitle} onChange={(e) => up("authTitle", e.target.value)} className="mt-1 w-full border px-3 py-2" /></label>
      <label className={lab + " sm:col-span-2"}>Login page text<input value={s.authText} onChange={(e) => up("authText", e.target.value)} className="mt-1 w-full border px-3 py-2" /></label>
      <label className={lab + " sm:col-span-2"}>WhatsApp number<input value={s.whatsapp} onChange={(e) => up("whatsapp", e.target.value)} placeholder="08137311617" className="mt-1 w-full border px-3 py-2" /></label>
      <label className={lab + " sm:col-span-2"}>Announcement bar text<input value={s.announcement} onChange={(e) => up("announcement", e.target.value)} className="mt-1 w-full border px-3 py-2" /></label>
      <div className="sm:col-span-2"><p className={lab}>Logo (PNG/JPG/WebP, 2MB)</p><div className="mt-1 flex items-center gap-3">{s.logoUrl ? <img src={s.logoUrl} alt="Logo" className="h-12 w-auto rounded bg-white/60 p-1" /> : <span className="text-sm text-gray-500">No logo — the site name is shown</span>}
        <input type="file" accept="image/png,image/jpeg,image/webp" onChange={logo} className="text-sm" />{s.logoUrl && <button onClick={() => up("logoUrl", "")} className="text-sm text-red-600">Remove</button>}</div></div></div></section>
    <section className={card}><h2 className="font-bold">Colours & font</h2><div className="mt-3 grid gap-3 sm:grid-cols-3">
      {([["primary", "Main colour"], ["ink", "Text & dark colour"], ["soft", "Soft tint"]] as const).map(([k, n]) => <label key={k} className={lab}>{n}<div className="mt-1 flex items-center gap-2"><input type="color" value={s[k]} onChange={(e) => up(k, e.target.value)} className="h-10 w-14 cursor-pointer p-0" /><code className="text-xs">{s[k]}</code></div></label>)}
      <label className={lab + " sm:col-span-3"}>Font<select value={s.font} onChange={(e) => up("font", e.target.value)} className="mt-1 w-full border px-3 py-2">{fonts.map((f) => <option key={f}>{f}</option>)}</select></label></div></section>
    <section className={card}><h2 className="font-bold">Glass & shape</h2><div className="mt-3 grid gap-3 sm:grid-cols-3">{range("radius", "Corner roundness", 4, 36)}{range("blur", "Glass blur", 0, 40)}{range("glass", "Glass opacity %", 15, 95)}{range("splash", "Loading screen seconds (0 = off)", 0, 6)}</div></section>
    <section className={card}><h2 className="font-bold">Homepage layout</h2><div className="mt-3 grid gap-2 sm:grid-cols-2">
      {([["flash", "Today's deals"], ["categories", "Shop by category"], ["recommended", "New arrivals"], ["top", "Budget picks"]] as const).map(([k, n]) => <label key={k} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={s.sections[k]} onChange={(e) => up("sections", { ...s.sections, [k]: e.target.checked })} />Show “{n}”</label>)}</div>
      <div className="mt-4"><p className="text-sm font-medium">Hero background image (from Higgsfield or anywhere, PNG/JPG/WebP, 3MB)</p><div className="mt-1 flex items-center gap-3">{s.heroImage && <img src={s.heroImage} alt="Hero" className="h-14 w-24 rounded object-cover" />}<input type="file" accept="image/png,image/jpeg,image/webp" onChange={heroImg} className="text-sm" />{s.heroImage && <button onClick={() => up("heroImage", "")} className="text-sm text-red-600">Remove</button>}</div></div>
      <p className="mt-4 text-sm font-medium">Hero banner slides</p>{s.hero.map((h, i) => <div key={i} className="mt-2 grid gap-2 sm:grid-cols-2"><input aria-label={`Slide ${i + 1} title`} value={h.t} onChange={(e) => up("hero", s.hero.map((x, j) => j === i ? { ...x, t: e.target.value } : x))} className="border px-3 py-2" /><input aria-label={`Slide ${i + 1} subtitle`} value={h.s} onChange={(e) => up("hero", s.hero.map((x, j) => j === i ? { ...x, s: e.target.value } : x))} className="border px-3 py-2" /></div>)}</section>
    <section className={card}><h2 className="font-bold">Preview</h2><div className="mt-3 flex flex-wrap items-center gap-3"><button className="rounded bg-nomzy px-5 py-2 font-bold text-white">Add to cart</button><span className="rounded bg-nomzy-soft px-2 py-1 text-sm font-bold text-nomzy-dark">-35%</span><span className="text-xl font-black text-nomzy">{s.siteName}</span><span>The quick brown fox jumps over the lazy dog</span></div></section></div>);
}
