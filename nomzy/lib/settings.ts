export type Settings = { siteName: string; tagline: string; announcement: string; authTitle: string; authText: string; logoUrl: string; heroImage: string; whatsapp: string; splash: number; primary: string; ink: string; soft: string; font: string;
  radius: number; blur: number; glass: number; sections: { flash: boolean; categories: boolean; recommended: boolean; top: boolean }; hero: { t: string; s: string }[] };
export const fonts = ["Inter", "Poppins", "Montserrat", "DM Sans", "Plus Jakarta Sans", "Playfair Display", "Nunito", "Outfit"];
export const defaults: Settings = { siteName: "NOMZY", tagline: "Everything You Need, All in One Place.", announcement: "🚚 Free delivery on orders over ₦50,000 · Use code NOMZY10",
  authTitle: "Everything you need, all in one place.", authText: "Create your free account to browse the marketplace, save your favourites and order with confidence.", logoUrl: "", heroImage: "", whatsapp: "08137311617", splash: 4, primary: "#F68B1E", ink: "#111111", soft: "#FFF4E6", font: "Inter", radius: 20, blur: 24, glass: 55,
  sections: { flash: true, categories: true, recommended: true, top: true },
  hero: [{ t: "Black Friday Mega Deals", s: "Up to 60% off phones, TVs & laptops" }, { t: "Fashion Week", s: "Senator sets, Ankara & sneakers from ₦9,900" }, { t: "Home & Kitchen Fest", s: "Air fryers, blenders & more" }] };
export const merge = (raw: any): Settings => ({ ...defaults, ...(raw ?? {}), sections: { ...defaults.sections, ...(raw?.sections ?? {}) }, hero: Array.isArray(raw?.hero) && raw.hero.length ? raw.hero : defaults.hero });
const hex = (v: string, d: string) => (/^#[0-9a-f]{6}$/i.test(v) ? v : d);
const num = (v: number, lo: number, hi: number, d: number) => (Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d);
export const safeFont = (f: string) => (fonts.includes(f) ? f : defaults.font);
export const fontUrl = (f: string) => `https://fonts.googleapis.com/css2?family=${safeFont(f).replace(/ /g, "+")}:wght@400;600;700;800&display=swap`;
export const themeCss = (s: Settings) => `:root{--primary:${hex(s.primary, defaults.primary)};--ink:${hex(s.ink, defaults.ink)};--soft:${hex(s.soft, defaults.soft)};--radius:${num(s.radius, 4, 36, 20)}px;--blur:${num(s.blur, 0, 40, 24)}px;--glass:${num(s.glass, 15, 95, 55) / 100};--font:'${safeFont(s.font)}'}`;
export const waLink = (num: string, msg: string) => { const d = num.replace(/\D/g, ""); const intl = d.startsWith("0") ? "234" + d.slice(1) : d; return `https://wa.me/${intl}?text=${encodeURIComponent(msg)}`; };
