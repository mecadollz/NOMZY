"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bell } from "lucide-react";
import { supabase } from "@/lib/supabase/client";
type N = { id: string; title: string; body: string | null; link: string | null; read: boolean; created_at: string };
export default function Notifications() {
  const sb = supabase(); const router = useRouter(); const [rows, setRows] = useState<N[] | null>(null); const [err, setErr] = useState("");
  const load = async () => { const { data, error } = await sb.from("notifications").select("*").order("created_at", { ascending: false }).limit(60); error ? setErr(error.message) : setRows(data as N[]); };
  useEffect(() => { load(); }, []);
  const open = async (n: N) => { if (!n.read) await sb.from("notifications").update({ read: true }).eq("id", n.id); if (n.link?.startsWith("/")) router.push(n.link); else load(); };
  const markAll = async () => { await sb.from("notifications").update({ read: true }).eq("read", false); load(); };
  const unread = rows?.filter((n) => !n.read).length ?? 0;
  return (<main className="mx-auto max-w-xl space-y-3 px-3 py-5"><Link href="/account" className="text-sm font-semibold text-nomzy">← My account</Link><div className="flex items-center justify-between"><h1 className="text-2xl font-extrabold tracking-tight">Notifications</h1>{unread > 0 && <button onClick={markAll} className="text-sm font-semibold text-nomzy">Mark all as read</button>}</div>
    {err && <p role="alert" className="text-red-600">{err}</p>}{!rows && !err && <p>Loading…</p>}{rows?.length === 0 && <div className="bg-white rounded-lg p-8 text-center"><Bell className="mx-auto text-nomzy" size={40} /><p className="mt-2 font-semibold">You&apos;re all caught up</p><p className="text-sm text-gray-600">Order updates will show up here.</p></div>}
    {rows?.map((n) => <button key={n.id} onClick={() => open(n)} className="bg-white block w-full rounded-lg p-4 text-left"><div className="flex items-start gap-3">{!n.read && <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-nomzy" />}<div className="min-w-0 flex-1"><p className={n.read ? "" : "font-bold"}>{n.title}</p>{n.body && <p className="text-sm text-gray-700">{n.body}</p>}<p className="mt-1 text-xs text-gray-500">{new Date(n.created_at).toLocaleString("en-NG")}</p></div></div></button>)}</main>);
}
