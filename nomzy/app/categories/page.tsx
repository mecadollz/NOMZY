import Link from "next/link";
import { categories } from "@/lib/data";
import { iconFor } from "@/lib/icons";
export default function Categories() {
  return (<main className="mx-auto max-w-7xl px-3 py-5"><h1 className="mb-4 text-2xl font-extrabold tracking-tight">Shop by category</h1>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{categories.map((c) => { const I = iconFor(c.slug); return <Link key={c.slug} href={`/category/${c.slug}`} className="bg-white flex flex-col items-center gap-3 rounded-2xl p-5 text-center font-semibold transition active:scale-95"><span className="flex h-14 w-14 items-center justify-center rounded-full bg-nomzy text-white"><I size={26} /></span>{c.name}</Link>; })}</div></main>);
}
