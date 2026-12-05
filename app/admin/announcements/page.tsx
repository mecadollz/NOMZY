"use client";
import { useState } from "react";
import { Bell } from "lucide-react";
import { supabase } from "@/lib/supabase/client";
export default function Announcements() {
  const [f, setF] = useState({ title: "", body: "", link: "" }); const [err, setErr] = useState(""); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  const send = async (e: React.FormEvent) => { e.preventDefault(); setErr(""); setMsg(""); if (f.title.trim().length < 3) return setErr("Enter a title (3+ characters)"); if (f.link.trim() && !f.link.trim().startsWith("/")) return setErr("Link must start with /, for example /category/phones-tablets");
    if (!confirm("Send this announcement to every customer now?")) return; setBusy(true); const { data, error } = await supabase().rpc("broadcast_notification", { p_title: f.title.trim(), p_body: f.body.trim() || null, p_link: f.link.trim() || null }); setBusy(false);
    if (error) return setErr(error.message); setMsg(`Sent to ${data} customer${data === 1 ? "" : "s"}.`); setF({ title: "", body: "", link: "" }); };
  return (<div className="max-w-2xl space-y-4"><div><h1 className="text-2xl font-extrabold tracking-tight">Announcements</h1><p className="text-sm text-gray-600">Send a notification to every customer. It appears under the bell in their account. Use it for new arrivals, sales and important updates, and keep it occasional.</p></div>
    <form onSubmit={send} className="bg-white space-y-3 rounded-lg p-5"><label className="block text-sm font-medium">Title<input value={f.title} maxLength={80} onChange={(e) => setF({ ...f, title: e.target.value })} placeholder="New arrivals just landed" className="mt-1 w-full border px-3 py-2" /></label>
      <label className="block text-sm font-medium">Message (optional)<textarea rows={3} maxLength={200} value={f.body} onChange={(e) => setF({ ...f, body: e.target.value })} className="mt-1 w-full border px-3 py-2" /></label>
      <label className="block text-sm font-medium">Link when tapped (optional)<input value={f.link} onChange={(e) => setF({ ...f, link: e.target.value })} placeholder="/category/phones-tablets" className="mt-1 w-full border px-3 py-2" /></label>
      {err && <p role="alert" className="text-sm text-red-600">{err}</p>}{msg && <p className="text-sm text-green-700">{msg}</p>}<button disabled={busy} className="flex items-center gap-2 rounded-full bg-nomzy px-6 py-2.5 font-bold text-white disabled:opacity-60"><Bell size={17} />{busy ? "Sending…" : "Send to all customers"}</button></form></div>);
}
