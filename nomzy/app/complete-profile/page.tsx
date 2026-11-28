"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase/client";
import Field from "@/components/Field";
import { dobError, phoneError } from "@/lib/validate";
export default function CompleteProfile() {
  const [dob, setDob] = useState(""); const [phone, setPhone] = useState(""); const [errs, setErrs] = useState<Record<string, string>>({}); const [top, setTop] = useState(""); const [busy, setBusy] = useState(false);
  const submit = async (e: React.FormEvent) => { e.preventDefault(); const v: Record<string, string> = { dob: dobError(dob), phone: phoneError(phone) };
    Object.keys(v).forEach((k) => !v[k] && delete v[k]); setErrs(v); if (Object.keys(v).length) return; setBusy(true);
    const { data: { user } } = await supabase().auth.getUser(); if (!user) { location.href = "/login"; return; }
    const { error } = await supabase().from("profiles").update({ dob, phone: phone.replace(/\s/g, "") }).eq("id", user.id);
    setBusy(false); if (error) setTop(error.message); else location.href = "/"; };
  return (<main className="mx-auto my-8 max-w-md rounded-lg bg-white p-6 shadow"><h1 className="text-2xl font-bold">One last step</h1><p className="mt-1 text-sm text-gray-600">Add your date of birth and phone number to finish setting up your account.</p>
    <form onSubmit={submit} noValidate className="mt-4 space-y-3"><Field label="Date of birth (18+)" type="date" value={dob} onChange={(e) => setDob(e.target.value)} error={errs.dob} />
      <Field label="Phone number" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} error={errs.phone} placeholder="0803 123 4567" />
      {top && <p role="alert" className="text-sm text-red-600">{top}</p>}<button disabled={busy} className="w-full rounded bg-nomzy py-2 font-bold text-white disabled:opacity-60">{busy ? "Saving…" : "Finish"}</button></form></main>);
}
