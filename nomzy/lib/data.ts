export type Product = { id: string; name: string; emoji: string; image?: string; images?: string[]; description?: string; variations?: { name: string; options: string[] }[]; categoryName?: string; orig: number; price: number; rating: number; reviews: number; stock: number; category: string };
export const categories = [
 { slug: "phones-tablets", name: "Phones & Tablets", emoji: "📱" },{ slug: "electronics", name: "Electronics", emoji: "📺" },
 { slug: "computers", name: "Computers", emoji: "💻" },{ slug: "fashion", name: "Fashion", emoji: "👗" },{ slug: "mens-fashion", name: "Men's Fashion", emoji: "👔" },{ slug: "womens-fashion", name: "Women's Fashion", emoji: "👗" },
 { slug: "home-kitchen", name: "Home & Kitchen", emoji: "🍳" },{ slug: "beauty", name: "Beauty & Personal Care", emoji: "💄" },
 { slug: "gaming", name: "Gaming", emoji: "🎮" },{ slug: "supermarket", name: "Supermarket", emoji: "🛒" },
 { slug: "baby", name: "Baby Products", emoji: "🍼" },{ slug: "sports", name: "Sports & Outdoors", emoji: "⚽" },
 { slug: "automotive", name: "Automotive", emoji: "🚗" },{ slug: "accessories", name: "Accessories", emoji: "⌚" },
];
export const products: Product[] = [
 { id:"1",name:"Tecno Spark 20 Pro 8GB/256GB",emoji:"📱",orig:215000,price:169900,rating:4.5,reviews:312,stock:24,category:"phones-tablets" },
 { id:"2",name:"Samsung 43\" Smart LED TV",emoji:"📺",orig:420000,price:329000,rating:4.6,reviews:188,stock:9,category:"electronics" },
 { id:"3",name:"HP 15 Core i5 8GB 512GB SSD",emoji:"💻",orig:690000,price:559000,rating:4.4,reviews:97,stock:12,category:"computers" },
 { id:"4",name:"Men's Ankara Senator Set",emoji:"👔",orig:38000,price:24500,rating:4.3,reviews:76,stock:40,category:"fashion" },
 { id:"5",name:"Binatone 3L Air Fryer",emoji:"🍳",orig:95000,price:68500,rating:4.7,reviews:254,stock:17,category:"home-kitchen" },
 { id:"6",name:"PlayStation 5 DualSense Controller",emoji:"🎮",orig:78000,price:62000,rating:4.8,reviews:141,stock:30,category:"gaming" },
 { id:"7",name:"Mama's Pride Rice 50kg",emoji:"🍚",orig:92000,price:84900,rating:4.5,reviews:403,stock:60,category:"supermarket" },
 { id:"8",name:"Oraimo FreePods 4 Earbuds",emoji:"🎧",orig:32000,price:21900,rating:4.6,reviews:520,stock:75,category:"accessories" },
 { id:"9",name:"Pampers Baby Dry Size 4 (74pcs)",emoji:"🍼",orig:29000,price:23800,rating:4.7,reviews:166,stock:50,category:"baby" },
 { id:"10",name:"Itel A60s 4GB/64GB",emoji:"📱",orig:88000,price:67900,rating:4.2,reviews:210,stock:35,category:"phones-tablets" },
];
