"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase/client";
import Field from "@/components/Field";
import GoogleButton from "@/components/GoogleButton";
import { dobError, emailError, passwordError, phoneError } from "@/lib/validate";
export default function Register() {
  const [f, setF] = useState({ name: "", email: "", phone: "", dob: "", gender: "", password: "", confirm: "", terms: false });
  const [errs, setErrs] = useState<Record<string, string>>({}); const [busy, setBusy] = useState(false); const [msg, setMsg] = useState(""); const [top, setTop] = useState("");
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value });
  const submit = async (e: React.FormEvent) => { e.preventDefault(); setTop("");
    const v: Record<string, string> = { name: f.name.trim().length < 2 ? "Enter your full name" : "", email: emailError(f.email), phone: phoneError(f.phone), dob: dobError(f.dob),
      gender: f.gender ? "" : "Select your gender", password: passwordError(f.password), confirm: f.password === f.confirm ? "" : "Passwords do not match", terms: f.terms ? "" : "You must accept the terms" };
    Object.keys(v).forEach((k) => !v[k] && delete v[k]); setErrs(v); if (Object.keys(v).length) return;
    setBusy(true);
    const { error } = await supabase().auth.signUp({ email: f.email, password: f.password, options: { emailRedirectTo: location.origin + "/auth/callback",
      data: { full_name: f.name.trim(), phone: f.phone.replace(/\s/g, ""), dob: f.dob, gender: f.gender } } });
    setBusy(false); if (error) setTop(error.message); else setMsg("Account created! Check your email and click the confirmation link to sign in."); };
  if (msg) return <main className="mx-auto my-10 max-w-md rounded-lg bg-white p-6 text-center shadow"><h1 className="text-xl font-bold">Almost done 🎉</h1><p className="mt-2">{msg}</p></main>;
  return (<main className="mx-auto my-8 max-w-md rounded-lg bg-white p-6 shadow"><h1 className="text-2xl font-bold">Create your NOMZY account</h1>
    <div className="mt-4"><GoogleButton label="Sign up with Google" /></div><p className="my-3 text-center text-xs text-gray-500">or use your email</p>
    <form onSubmit={submit} noValidate className="space-y-3">
      <Field label="Full name" value={f.name} onChange={set("name")} error={errs.name} autoComplete="name" />
      <Field label="Email (Gmail or any)" type="email" value={f.email} onChange={set("email")} error={errs.email} autoComplete="email" />
      <Field label="Phone number" type="tel" value={f.phone} onChange={set("phone")} error={errs.phone} placeholder="0803 123 4567" autoComplete="tel" />
      <Field label="Date of birth (18+)" type="date" value={f.dob} onChange={set("dob")} error={errs.dob} max={new Date().toISOString().slice(0, 10)} />
      <label className="block text-sm"><span className="font-medium">Gender</span><select value={f.gender} onChange={set("gender")} className="mt-1 w-full rounded border px-3 py-2">
        <option value="">Select…</option><option>Female</option><option>Male</option><option>Prefer not to say</option></select>{errs.gender && <span role="alert" className="text-xs text-red-600">{errs.gender}</span>}</label>
      <Field label="Password" type="password" value={f.password} onChange={set("password")} error={errs.password} autoComplete="new-password" />
      <Field label="Confirm password" type="password" value={f.confirm} onChange={set("confirm")} error={errs.confirm} autoComplete="new-password" />
      <label className="flex gap-2 text-sm"><input type="checkbox" checked={f.terms} onChange={set("terms")} />I confirm I am 18 or older and accept the Terms and Privacy Policy.</label>
      {errs.terms && <p role="alert" className="text-xs text-red-600">{errs.terms}</p>}
      {top && <p role="alert" className="text-sm text-red-600">{top}</p>}
      <button disabled={busy} className="w-full rounded bg-nomzy py-2 font-bold text-white disabled:opacity-60">{busy ? "Creating account…" : "Create account"}</button></form>
    <p className="mt-4 text-center text-sm">Already have an account? <a href="/login" className="font-semibold text-nomzy">Log in</a></p></main>);
}
