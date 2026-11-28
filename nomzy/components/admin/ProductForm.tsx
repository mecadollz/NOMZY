"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import Field from "@/components/Field";
import { pct } from "@/lib/format";
type V = { name: string; options: string };
const BUCKET = "product-images";
export default function ProductForm({ id }: { id?: string }) {
  const sb = supabase(); const router = useRouter();
  const [f, setF] = useState({ name: "", description: "", category_id: "", orig: "", price: "", stock: "", published: false });
  const [images, setImages] = useState<string[]>([]); const [vars, setVars] = useState<V[]>([]); const [cats, setCats] = useState<{ id: string; name: string }[]>([]);
  const [errs, setErrs] = useState<Record<string, string>>({}); const [top, setTop] = useState(""); const [busy, setBusy] = useState(false); const [up, setUp] = useState(false);
  useEffect(() => { (async () => {
    const c = await sb.from("categories").select("id,name").order("name"); setCats(c.data ?? []);
    if (id) { const { data } = await sb.from("products").select("*").eq("id", id).single();
      if (data) { setF({ name: data.name, description: data.description, category_id: data.category_id ?? "", orig: String(data.orig_price), price: String(data.price), stock: String(data.stock), published: data.published });
        setImages(data.images); setVars((data.variations as { name: string; options: string[] }[]).map((v) => ({ name: v.name, options: v.options.join(", ") }))); } } })(); }, [id]);
  const set = (k: string) => (e: React.ChangeEvent<any>) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  const upload = async (e: React.ChangeEvent<HTMLInputElement>) => { const files = Array.from(e.target.files ?? []); e.target.value = ""; setTop("");
    if (images.length + files.length > 6) return setTop("Maximum 6 images per product");
    for (const file of files) if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size > 5 * 1024 * 1024) return setTop("Images must be JPG, PNG or WebP, under 5MB each");
    setUp(true); const urls: string[] = [];
    for (const [i, file] of files.entries()) { const path = `${Date.now()}-${i}-${file.name.replace(/[^\w.-]/g, "_")}`;
      const { error } = await sb.storage.from(BUCKET).upload(path, file); if (error) { setTop(error.message); break; } urls.push(sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl); }
    setImages((x) => [...x, ...urls]); setUp(false); };
  const orig = Number(f.orig), price = Number(f.price), disc = orig > 0 && price > 0 && price <= orig ? pct(orig, price) : 0;
  const submit = async (e: React.FormEvent) => { e.preventDefault(); setTop("");
    const v: Record<string, string> = { name: f.name.trim().length < 3 ? "Enter a product name (3+ characters)" : "", description: f.description.trim().length < 10 ? "Write a description (10+ characters)" : "",
      category_id: f.category_id ? "" : "Select a category", orig: Number.isInteger(orig) && orig > 0 ? "" : "Enter the original price in ₦", price: Number.isInteger(price) && price > 0 && price <= orig ? "" : "Discounted price must be ₦1 or more and not above the original price",
      stock: Number.isInteger(Number(f.stock)) && Number(f.stock) >= 0 && f.stock !== "" ? "" : "Enter stock as a whole number", images: images.length ? "" : "Upload at least one image" };
    Object.keys(v).forEach((k) => !v[k] && delete v[k]); setErrs(v); if (Object.keys(v).length) return; setBusy(true);
    const row = { name: f.name.trim(), description: f.description.trim(), category_id: f.category_id, orig_price: orig, price, stock: Number(f.stock), images, published: f.published,
      variations: vars.filter((x) => x.name.trim()).map((x) => ({ name: x.name.trim(), options: x.options.split(",").map((o) => o.trim()).filter(Boolean) })) };
    const { error } = id ? await sb.from("products").update(row).eq("id", id) : await sb.from("products").insert(row);
    setBusy(false); if (error) setTop(error.message); else router.push("/admin/products"); };
  return (<form onSubmit={submit} noValidate className="max-w-3xl space-y-4 rounded-lg bg-white p-5 shadow-sm"><h1 className="text-2xl font-bold">{id ? "Edit product" : "Add new product"}</h1>
    <Field label="Product name" value={f.name} onChange={set("name")} error={errs.name} />
    <label className="block text-sm"><span className="font-medium">Description</span><textarea rows={4} value={f.description} onChange={set("description")} className="mt-1 w-full rounded border px-3 py-2 outline-none focus:border-nomzy" />{errs.description && <span role="alert" className="text-xs text-red-600">{errs.description}</span>}</label>
    <label className="block text-sm"><span className="font-medium">Category</span><select value={f.category_id} onChange={set("category_id")} className="mt-1 w-full rounded border px-3 py-2"><option value="">Select…</option>{cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>{errs.category_id && <span role="alert" className="text-xs text-red-600">{errs.category_id}</span>}</label>
    <div className="grid gap-3 sm:grid-cols-3"><Field label="Original price (₦)" type="number" min="1" value={f.orig} onChange={set("orig")} error={errs.orig} /><Field label="Discounted price (₦)" type="number" min="1" value={f.price} onChange={set("price")} error={errs.price} />
      <div className="text-sm"><span className="font-medium">Discount</span><div className="mt-1 rounded border bg-nomzy-soft px-3 py-2 font-bold text-nomzy-dark">{disc}% off</div></div></div>
    <Field label="Available stock" type="number" min="0" value={f.stock} onChange={set("stock")} error={errs.stock} />
    <div><p className="text-sm font-medium">Images (up to 6, JPG/PNG/WebP, 5MB each)</p>
      <div className="mt-2 flex flex-wrap gap-2">{images.map((u, i) => <div key={u} className="relative"><img src={u} alt="" className="h-20 w-20 rounded object-cover" />{i === 0 && <span className="absolute bottom-0 left-0 rounded-tr bg-nomzy px-1 text-[10px] text-white">Main</span>}
        <button type="button" aria-label="Remove image" onClick={() => setImages(images.filter((x) => x !== u))} className="absolute -right-1 -top-1 h-5 w-5 rounded-full bg-red-600 text-xs text-white">×</button></div>)}</div>
      <input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={upload} disabled={up} className="mt-2 text-sm" />{up && <span className="ml-2 text-sm">Uploading…</span>}{errs.images && <p role="alert" className="text-xs text-red-600">{errs.images}</p>}</div>
    <div><p className="text-sm font-medium">Variations (e.g. Size: S, M, L)</p>
      {vars.map((x, i) => <div key={i} className="mt-2 flex gap-2"><input aria-label="Variation name" placeholder="Name (Colour)" value={x.name} onChange={(e) => setVars(vars.map((y, j) => j === i ? { ...y, name: e.target.value } : y))} className="w-1/3 rounded border px-2 py-1" />
        <input aria-label="Options" placeholder="Options, comma separated" value={x.options} onChange={(e) => setVars(vars.map((y, j) => j === i ? { ...y, options: e.target.value } : y))} className="flex-1 rounded border px-2 py-1" />
        <button type="button" onClick={() => setVars(vars.filter((_, j) => j !== i))} className="text-red-600">Remove</button></div>)}
      <button type="button" onClick={() => setVars([...vars, { name: "", options: "" }])} className="mt-2 text-sm font-semibold text-nomzy">+ Add variation</button></div>
    <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={f.published} onChange={set("published")} />Publish on the marketplace</label>
    {top && <p role="alert" className="text-sm text-red-600">{top}</p>}
    <div className="flex gap-3"><button disabled={busy || up} className="rounded bg-nomzy px-5 py-2 font-bold text-white disabled:opacity-60">{busy ? "Saving…" : "Save product"}</button><a href="/admin/products" className="rounded border px-5 py-2">Cancel</a></div></form>);
}
