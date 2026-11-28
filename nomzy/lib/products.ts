import { supabaseServer } from "@/lib/supabase/server";
import type { Product } from "@/lib/data";
export async function getPublished(): Promise<Product[]> {
  try { const { data } = await supabaseServer().from("products").select("id,name,orig_price,price,stock,images,categories(slug)").eq("published", true).order("created_at", { ascending: false }).limit(20);
    return (data ?? []).map((p: any) => ({ id: p.id, name: p.name, emoji: "🛍️", image: p.images?.[0], orig: p.orig_price, price: p.price, rating: 0, reviews: 0, stock: p.stock, category: p.categories?.slug ?? "" }));
  } catch { return []; } }
