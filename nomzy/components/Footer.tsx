"use client";
import { useState } from "react";
export default function Footer({ siteName, tagline, wa }: { siteName: string; tagline: string; wa: string }) {
  const [email, setEmail] = useState(""); const [state, setState] = useState<"idle" | "ok" | "err">("idle");
  const submit = (e: React.FormEvent) => { e.preventDefault(); setState(/^\S+@\S+\.\S+$/.test(email) ? "ok" : "err"); };
  return (<footer id="help" className="mt-10 bg-nomzy-ink text-gray-300">
    <div className="bg-nomzy py-6 text-center text-white"><h2 className="text-xl font-bold">Get deals first</h2>
      <form onSubmit={submit} className="mx-auto mt-3 flex max-w-md gap-2 px-3"><input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Your email" className="flex-1 rounded px-3 py-2 text-black" />
        <button className="rounded bg-nomzy-ink px-4 font-semibold">Subscribe</button></form>
      {state === "ok" && <p className="mt-2 text-sm">Thanks! You're on the list.</p>}{state === "err" && <p className="mt-2 text-sm">Please enter a valid email.</p>}</div>
    <div className="mx-auto max-w-7xl px-3 py-8 text-center text-sm"><p className="text-2xl font-black text-nomzy">{siteName}</p><p>{tagline}</p><a href={wa} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block rounded-full bg-green-500 px-4 py-1.5 font-semibold text-white">💬 Chat on WhatsApp</a><p className="mt-4 text-xs">© 2026 {siteName}. All rights reserved.</p></div></footer>);
}
