import { Smartphone, Tv, Laptop, Shirt, Gem, UtensilsCrossed, Sparkles, Gamepad2, ShoppingBasket, Baby, Dumbbell, Car, Watch, Package, type LucideIcon } from "lucide-react";
const map: Record<string, LucideIcon> = { "phones-tablets": Smartphone, electronics: Tv, computers: Laptop, fashion: Shirt, "mens-fashion": Shirt, "womens-fashion": Gem, "home-kitchen": UtensilsCrossed,
  beauty: Sparkles, gaming: Gamepad2, supermarket: ShoppingBasket, baby: Baby, sports: Dumbbell, automotive: Car, accessories: Watch };
export const iconFor = (slug: string): LucideIcon => map[slug] ?? Package;
