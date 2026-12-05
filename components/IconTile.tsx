import type { LucideIcon } from "lucide-react";
export default function IconTile({ icon: I, size = 22, tone = "brand", className = "" }: { icon: LucideIcon; size?: number; tone?: "brand" | "soft"; className?: string }) {
  return (<span className={"flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl " + (tone === "brand" ? "text-white" : "bg-nomzy-soft text-nomzy-dark") + " " + className} style={tone === "brand" ? { background: "linear-gradient(180deg, color-mix(in srgb, var(--primary) 82%, white), var(--primary))" } : undefined}><I size={size} strokeWidth={1.75} /></span>);
}
