"use client";
import { usePathname } from "next/navigation";
import Header from "./Header";
import Footer from "./Footer";
import BottomNav from "./BottomNav";
import WhatsAppButton from "./WhatsAppButton";
import AuthFrame from "./AuthFrame";
export type Brand = { siteName: string; logoUrl: string; announcement: string; tagline: string; authTitle: string; authText: string };
export default function Chrome({ children, brand, wa }: { children: React.ReactNode; brand: Brand; wa: string }) {
  const path = usePathname();
  if (path.startsWith("/admin")) return <>{children}</>;
  if (["/terms", "/privacy", "/returns"].includes(path)) return (<><div className="bg-white !rounded-none"><div className="mx-auto flex max-w-3xl items-center justify-between px-3 py-3"><a href="/" className="text-2xl font-black text-nomzy">{brand.siteName}</a><a href="/" className="text-sm font-semibold text-nomzy">Back to store</a></div></div>{children}<Footer siteName={brand.siteName} tagline={brand.tagline} wa={wa} /></>);
  if (["/login", "/register", "/complete-profile"].includes(path)) return <AuthFrame brand={brand}>{children}</AuthFrame>;
  return (<><Header siteName={brand.siteName} logoUrl={brand.logoUrl} announcement={brand.announcement} /><div className="pb-24 md:pb-0">{children}</div><Footer siteName={brand.siteName} tagline={brand.tagline} wa={wa} /><WhatsAppButton href={wa} /><BottomNav /></>);
}
