"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase/client";
import Field from "@/components/Field";
import GoogleButton from "@/components/GoogleButton";
import { emailError } from "@/lib/validate";
export default function Login() {
  const [email, setEmail] = useState(""); const [pw, setPw] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const submit = async (e: React.FormEvent) => { e.preventDefault(); const v = emailError(email) || (pw ? "" : "Enter your password"); if (v) return setErr(v);
    setBusy(true); const { error } = await supabase().auth.signInWithPassword({ email, password: pw }); setBusy(false); if (error) setErr(error.message); else location.href = "/"; };
  const reset = async () => { if (emailError(email)) return setErr("Enter your email first"); await supabase().auth.resetPasswordForEmail(email, { redirectTo: location.origin + "/auth/callback" }); setErr("If that email exists, a reset link has been sent."); };
  return (<main className="mx-auto my-8 max-w-md rounded-lg bg-white p-6 shadow"><h1 className="text-2xl font-bold">Welcome back</h1>
    <div className="mt-4"><GoogleButton label="Continue with Google" /></div><p className="my-3 text-center text-xs text-gray-500">or use your email</p>
    <form onSubmit={submit} noValidate className="space-y-3"><Field label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
      <Field label="Password" type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password" />
      {err && <p role="alert" className="text-sm text-red-600">{err}</p>}
      <button disabled={busy} className="w-full rounded bg-nomzy py-2 font-bold text-white disabled:opacity-60">{busy ? "Signing in…" : "Log in"}</button></form>
    <button onClick={reset} className="mt-3 text-sm text-nomzy">Forgot password?</button>
    <p className="mt-4 text-center text-sm">New to NOMZY? <a href="/register" className="font-semibold text-nomzy">Create account</a></p></main>);
}
