import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getSettings } from "@/lib/settings-server";
import { fontUrl, themeCss, waLink } from "@/lib/settings";
import WhatsAppButton from "@/components/WhatsAppButton";
import FloatingOrbs from "@/components/FloatingOrbs";
import BottomNav from "@/components/BottomNav";
import { CartProvider } from "@/lib/cart";
export const dynamic = "force-dynamic";
export async function generateMetadata() { const s = await getSettings(); return { title: `${s.siteName} – ${s.tagline}`, description: "Nigeria's marketplace for phones, fashion, electronics and more." }; }
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings(); const wa = waLink(s.whatsapp, `Hello ${s.siteName}, I need help with…`);
  return (<html lang="en"><head><link rel="stylesheet" href={fontUrl(s.font)} /><style dangerouslySetInnerHTML={{ __html: themeCss(s) }} /></head>
    <body className="pb-24 md:pb-0"><CartProvider whatsapp={s.whatsapp}><FloatingOrbs /><Header siteName={s.siteName} logoUrl={s.logoUrl} announcement={s.announcement} />{children}<Footer siteName={s.siteName} tagline={s.tagline} wa={wa} /><WhatsAppButton href={wa} /><BottomNav /></CartProvider></body></html>);
}
