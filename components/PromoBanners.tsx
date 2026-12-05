import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Countdown from "./Countdown";
import { supabaseServer } from "@/lib/supabase/server";
import { safeHref } from "@/lib/states";
export default async function PromoBanners() {
  let rows: any[] = []; try { const { data } = await supabaseServer().from("banners").select("id,title,subtitle,image_url,link,starts_at,ends_at,sort").eq("active", true).order("sort").limit(12); rows = data ?? []; } catch {}
  const now = Date.now(); const live = rows.filter((b) => (!b.starts_at || new Date(b.starts_at).getTime() <= now) && (!b.ends_at || new Date(b.ends_at).getTime() > now)).slice(0, 3); if (!live.length) return null;
  return (<div className="mx-auto mt-6 grid max-w-7xl gap-3 px-3 sm:grid-cols-2 lg:grid-cols-3">{live.map((b) => { const href = safeHref(b.link) || "/categories"; const inner = (<>
    {b.image_url && <img src={b.image_url} alt="" className="absolute inset-0 h-full w-full object-cover" />}<div className={"absolute inset-0 " + (b.image_url ? "bg-gradient-to-t from-black/75 via-black/30 to-transparent" : "bg-gradient-to-br from-[var(--primary)] to-[var(--primary-dark)]")} />
    <div className="relative flex h-full min-h-[150px] flex-col justify-between p-5 text-white"><div>{b.ends_at && <Countdown end={b.ends_at} />}</div><div className="flex items-end justify-between gap-2"><div><p className="text-xl font-black leading-tight sm:text-2xl">{b.title}</p>{b.subtitle && <p className="mt-0.5 text-sm text-white/85">{b.subtitle}</p>}</div><ArrowUpRight className="shrink-0" /></div></div></>);
    return href.startsWith("/") ? <Link key={b.id} href={href} className="relative block overflow-hidden rounded-[28px] transition hover:-translate-y-0.5">{inner}</Link> : <a key={b.id} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="relative block overflow-hidden rounded-[28px] transition hover:-translate-y-0.5">{inner}</a>; })}</div>);
}
