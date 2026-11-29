import "./globals.css";
import { getSettings } from "@/lib/settings-server";
import { fontUrl, themeCss, waLink } from "@/lib/settings";
import FloatingOrbs from "@/components/FloatingOrbs";
import Chrome from "@/components/Chrome";
import { CartProvider } from "@/lib/cart";
export const dynamic = "force-dynamic";
export async function generateMetadata() { const s = await getSettings(); return { title: `${s.siteName} – ${s.tagline}`, description: "Shop phones, fashion, electronics, home essentials and more." }; }
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings(); const wa = waLink(s.whatsapp, `Hello ${s.siteName}, I need help with…`);
  return (<html lang="en"><head><meta name="viewport" content="width=device-width, initial-scale=1" /><link rel="stylesheet" href={fontUrl(s.font)} /><style dangerouslySetInnerHTML={{ __html: themeCss(s) }} /></head>
    <body><CartProvider whatsapp={s.whatsapp}><FloatingOrbs /><Chrome wa={wa} brand={{ siteName: s.siteName, logoUrl: s.logoUrl, announcement: s.announcement, tagline: s.tagline, authTitle: s.authTitle, authText: s.authText }}>{children}</Chrome></CartProvider></body></html>);
}
