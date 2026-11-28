import "./globals.css";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
export const metadata: Metadata = { title: "NOMZY – Everything You Need, All in One Place.", description: "Nigeria's marketplace for phones, fashion, electronics and more." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body><Header />{children}<Footer /></body></html>);
}
