"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase/client";
import Field from "@/components/Field";
import DobPicker from "@/components/DobPicker";
import OtpInput from "@/components/OtpInput";
import { dobError, emailError, passwordError, phoneError } from "@/lib/validate";
export default function Register() {
  const [f, setF] = useState({ name: "", email: "", phone: "", dob: "", gender: "", password: "", confirm: "", terms: false });
  const [errs, setErrs] = useState<Record<string, string>>({}); const [busy, setBusy] = useState(false); const [step, setStep] = useState<"form" | "code">("form"); const [code, setCode] = useState(""); const [vErr, setVErr] = useState(""); const [vBusy, setVBusy] = useState(false); const [note, setNote] = useState(""); const [top, setTop] = useState("");
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value });
  const submit = async (e: React.FormEvent) => { e.preventDefault(); setTop("");
    const v: Record<string, string> = { name: f.name.trim().length < 2 ? "Enter your full name" : "", email: emailError(f.email), phone: phoneError(f.phone), dob: dobError(f.dob),
      gender: f.gender ? "" : "Select your gender", password: passwordError(f.password), confirm: f.password === f.confirm ? "" : "Passwords do not match", terms: f.terms ? "" : "You must accept the terms" };
    Object.keys(v).forEach((k) => !v[k] && delete v[k]); setErrs(v); if (Object.keys(v).length) return;
    setBusy(true);
    const { error } = await supabase().auth.signUp({ email: f.email, password: f.password, options: { emailRedirectTo: location.origin + "/auth/callback",
      data: { full_name: f.name.trim(), phone: f.phone.replace(/\s/g, ""), dob: f.dob, gender: f.gender } } });
    setBusy(false); if (error) setTop(error.message); else setStep("code"); };
  const verify = async (e?: React.FormEvent, tok?: string) => { e?.preventDefault(); setVErr(""); setNote(""); const t = (tok ?? code).trim(); if (!/^\d{6}$/.test(t)) return setVErr("Enter all 6 digits from your email");
    setVBusy(true); const { error } = await supabase().auth.verifyOtp({ email: f.email, token: t, type: "signup" }); setVBusy(false);
    if (error) setVErr("That code is wrong or has expired. Request a new one."); else location.href = "/"; };
  const resend = async () => { setVErr(""); const { error } = await supabase().auth.resend({ type: "signup", email: f.email }); error ? setVErr(error.message) : setNote("A new code has been sent."); };
  if (step === "code") return (<main className="w-full max-w-md"><div className="otp-wrap text-center text-white">
    <p className="text-xs uppercase tracking-[.3em] text-white/60">Secure verification</p><h1 className="mt-1 text-2xl font-bold">Enter your code</h1>
    <p className="mt-2 text-sm text-white/70">We sent a 6-digit code to <b>{f.email}</b></p>
    <form onSubmit={verify} className="mt-5"><OtpInput value={code} onChange={(v) => { setCode(v); if (v.length === 6) verify(undefined, v); }} />
      {vErr && <p role="alert" className="mt-3 text-sm text-red-300">{vErr}</p>}{note && <p className="mt-3 text-sm text-green-300">{note}</p>}
      <button disabled={vBusy} className="mt-5 w-full rounded bg-nomzy py-2.5 font-bold text-white disabled:opacity-60">{vBusy ? "Verifying…" : "Verify & continue"}</button></form>
    <button onClick={resend} className="mt-3 text-sm text-white/80 underline">Resend code</button></div></main>);
  return (<main className="bg-white w-full max-w-md rounded-lg p-6"><h1 className="text-2xl font-bold">Create your NOMZY account</h1>
        <form onSubmit={submit} noValidate className="mt-4 space-y-3">
      <Field label="Full name" value={f.name} onChange={set("name")} error={errs.name} autoComplete="name" />
      <Field label="Email (Gmail or any)" type="email" value={f.email} onChange={set("email")} error={errs.email} autoComplete="email" />
      <Field label="Phone number" type="tel" value={f.phone} onChange={set("phone")} error={errs.phone} placeholder="0803 123 4567" autoComplete="tel" />
      <DobPicker onChange={(v) => setF((x) => ({ ...x, dob: v }))} error={errs.dob} />
      <label className="block text-sm"><span className="font-medium">Gender</span><select value={f.gender} onChange={set("gender")} className="mt-1 w-full rounded border px-3 py-2">
        <option value="">Select…</option><option>Female</option><option>Male</option><option>Prefer not to say</option></select>{errs.gender && <span role="alert" className="text-xs text-red-600">{errs.gender}</span>}</label>
      <Field label="Password" type="password" value={f.password} onChange={set("password")} error={errs.password} autoComplete="new-password" />
      <Field label="Confirm password" type="password" value={f.confirm} onChange={set("confirm")} error={errs.confirm} autoComplete="new-password" />
      <label className="flex gap-2 text-sm"><input type="checkbox" checked={f.terms} onChange={set("terms")} />I confirm I am 18 or older and accept the <a href="/terms" target="_blank" className="font-semibold text-nomzy">Terms</a> and <a href="/privacy" target="_blank" className="font-semibold text-nomzy">Privacy Policy</a>.</label>
      {errs.terms && <p role="alert" className="text-xs text-red-600">{errs.terms}</p>}
      {top && <p role="alert" className="text-sm text-red-600">{top}</p>}
      <button disabled={busy} className="w-full rounded bg-nomzy py-2 font-bold text-white disabled:opacity-60">{busy ? "Creating account…" : "Create account"}</button></form>
    <p className="mt-4 text-center text-sm">Already have an account? <a href="/login" className="font-semibold text-nomzy">Log in</a></p></main>);
}
