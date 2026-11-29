import { supabaseServer } from "@/lib/supabase/server";
import { products as samples, type Product } from "@/lib/data";
const SEL = "id,name,description,orig_price,price,stock,images,variations,categories(slug,name)";
const map = (p: any): Product => ({ id: p.id, name: p.name, emoji: "🛍️", image: p.images?.[0], images: p.images ?? [], description: p.description, variations: p.variations ?? [],
  orig: p.orig_price, price: p.price, rating: 0, reviews: 0, stock: p.stock, category: p.categories?.slug ?? "", categoryName: p.categories?.name });
async function db(f?: (q: any) => any): Promise<Product[]> {
  try { let q: any = supabaseServer().from("products").select(SEL).eq("published", true).order("created_at", { ascending: false }); if (f) q = f(q); const { data } = await q; return (data ?? []).map(map); } catch { return []; } }
export const getPublished = () => db((q) => q.limit(20));
export async function getProduct(id: string): Promise<Product | null> { if (/^[0-9a-f-]{36}$/i.test(id)) return (await db((q) => q.eq("id", id)))[0] ?? null; return samples.find((s) => s.id === id) ?? null; }
export async function byCategory(slug: string): Promise<Product[]> { const all = await db(); return [...all.filter((p) => p.category === slug), ...samples.filter((s) => s.category === slug)]; }
export async function search(q: string): Promise<Product[]> { const t = q.trim().toLowerCase(); if (!t) return []; const all = [...(await db()), ...samples];
  return all.filter((p) => p.name.toLowerCase().includes(t) || (p.categoryName ?? "").toLowerCase().includes(t) || p.category.includes(t)); }
