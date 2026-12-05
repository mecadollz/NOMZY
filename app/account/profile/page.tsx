"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Field from "@/components/Field";
import { supabase } from "@/lib/supabase/client";
import { passwordError, phoneError } from "@/lib/validate";
export default function Profile() {
  const sb = supabase(); const [f, setF] = useState({ name: "", phone: "" }); const [email, setEmail] = useState(""); const [uid, setUid] = useState(""); const [errs, setErrs] = useState<Record<string, string>>({}); const [msg, setMsg] = useState(""); const [top, setTop] = useState(""); const [busy, setBusy] = useState(false);
  const [pw, setPw] = useState({ a: "", b: "" }); const [pe, setPe] = useState(""); const [pm, setPm] = useState("");
  useEffect(() => { (async () => { const { data: { user } } = await sb.auth.getUser(); if (!user) return; setUid(user.id); setEmail(user.email ?? ""); const { data } = await sb.from("profiles").select("full_name,phone").eq("id", user.id).single(); setF({ name: data?.full_name ?? "", phone: data?.phone ?? "" }); })(); }, []);
  const save = async (e: React.FormEvent) => { e.preventDefault(); setMsg(""); setTop(""); const v: Record<string, string> = { name: f.name.trim().length < 2 ? "Enter your full name" : "", phone: phoneError(f.phone) }; Object.keys(v).forEach((k) => !v[k] && delete v[k]); setErrs(v); if (Object.keys(v).length) return;
    setBusy(true); const { error } = await sb.from("profiles").update({ full_name: f.name.trim(), phone: f.phone.replace(/\s/g, "") }).eq("id", uid); setBusy(false); error ? setTop(error.message) : setMsg("Profile saved."); };
  const changePw = async (e: React.FormEvent) => { e.preventDefault(); setPe(""); setPm(""); const v = passwordError(pw.a) || (pw.a !== pw.b ? "Passwords do not match" : ""); if (v) return setPe(v); const { error } = await sb.auth.updateUser({ password: pw.a }); error ? setPe(error.message) : (setPm("Password updated."), setPw({ a: "", b: "" })); };
  return (<main className="mx-auto max-w-xl space-y-4 px-3 py-5"><Link href="/account" className="text-sm font-semibold text-nomzy">← My account</Link><h1 className="text-2xl font-extrabold tracking-tight">Profile</h1>
    <form onSubmit={save} noValidate className="bg-white space-y-3 rounded-lg p-5"><p className="text-sm text-gray-600">Signed in as <b>{email}</b></p><Field label="Full name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} error={errs.name} /><Field label="Phone number" type="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} error={errs.phone} />
      {top && <p role="alert" className="text-sm text-red-600">{top}</p>}{msg && <p className="text-sm text-green-700">{msg}</p>}<button disabled={busy} className="rounded-full bg-nomzy px-6 py-2.5 font-bold text-white disabled:opacity-60">{busy ? "Saving…" : "Save changes"}</button></form>
    <form onSubmit={changePw} noValidate className="bg-white space-y-3 rounded-lg p-5"><h2 className="font-bold">Change password</h2><Field label="New password" type="password" value={pw.a} onChange={(e) => setPw({ ...pw, a: e.target.value })} autoComplete="new-password" /><Field label="Confirm new password" type="password" value={pw.b} onChange={(e) => setPw({ ...pw, b: e.target.value })} autoComplete="new-password" />
      {pe && <p role="alert" className="text-sm text-red-600">{pe}</p>}{pm && <p className="text-sm text-green-700">{pm}</p>}<button className="rounded-full bg-white px-6 py-2.5 font-bold">Update password</button></form></main>);
}
