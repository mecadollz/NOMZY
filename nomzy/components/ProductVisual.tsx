import { iconFor } from "@/lib/icons";
export default function ProductVisual({ image, category = "", name, className = "", size = 40 }: { image?: string; category?: string; name: string; className?: string; size?: number }) {
  if (image) return <img src={image} alt={name} loading="lazy" className={"object-cover " + className} />;
  const I = iconFor(category);
  return (<div role="img" aria-label={name} className={"flex items-center justify-center " + className} style={{ background: "radial-gradient(circle at 30% 20%, #fff, color-mix(in srgb, var(--primary) 22%, white))" }}>
    <I size={size} strokeWidth={1.3} style={{ color: "var(--primary)", opacity: 0.75 }} /></div>);
}
