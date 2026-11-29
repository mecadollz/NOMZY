import ProductGrid from "@/components/ProductGrid";
import { search } from "@/lib/products";
export const dynamic = "force-dynamic";
export default async function Search({ searchParams }: { searchParams: { q?: string } }) {
  const q = (searchParams.q ?? "").trim(); const items = q ? await search(q) : [];
  return (<main className="mx-auto max-w-7xl px-3 py-4"><h1 className="mb-3 text-xl font-bold">{q ? `Results for “${q}”` : "Search NOMZY"}</h1>{q ? <ProductGrid items={items} /> : <p className="bg-white rounded-lg p-6 text-center">Type what you're looking for in the search bar above.</p>}</main>);
}
