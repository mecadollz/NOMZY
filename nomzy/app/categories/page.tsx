import Link from "next/link";
import { categories } from "@/lib/data";
export default function Categories() {
  return (<main className="mx-auto max-w-7xl px-3 py-4"><h1 className="mb-3 text-2xl font-bold">Shop by category</h1>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{categories.map((c) => <Link key={c.slug} href={`/category/${c.slug}`} className="bg-white flex flex-col items-center gap-2 rounded-lg p-5 text-center font-semibold transition active:scale-95"><span className="text-5xl">{c.emoji}</span>{c.name}</Link>)}</div></main>);
}
