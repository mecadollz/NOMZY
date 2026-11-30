export type Product = { id: string; name: string; image?: string; images?: string[]; description?: string; variations?: { name: string; options: string[] }[]; orig: number; price: number; stock: number; category: string; categoryName?: string; rating?: number; reviews?: number };
export const categories = [
 { slug: "phones-tablets", name: "Phones & Tablets" }, { slug: "electronics", name: "Electronics" }, { slug: "computers", name: "Computers" }, { slug: "fashion", name: "Fashion" },
 { slug: "mens-fashion", name: "Men's Fashion" }, { slug: "womens-fashion", name: "Women's Fashion" }, { slug: "home-kitchen", name: "Home & Kitchen" }, { slug: "beauty", name: "Beauty & Personal Care" },
 { slug: "gaming", name: "Gaming" }, { slug: "supermarket", name: "Supermarket" }, { slug: "baby", name: "Baby Products" }, { slug: "sports", name: "Sports & Outdoors" },
 { slug: "automotive", name: "Automotive" }, { slug: "accessories", name: "Accessories" },
];
// Legacy export kept empty so any old file still in the repository compiles. Products now come from the database.
export const products: Product[] = [];
