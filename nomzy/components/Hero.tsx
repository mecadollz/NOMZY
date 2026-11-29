"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
const slides = [
 { t: "Black Friday Mega Deals", s: "Up to 60% off phones, TVs & laptops", e: "📱", c: "from-nomzy to-orange-300" },
 { t: "Fashion Week", s: "Senator sets, Ankara & sneakers from ₦9,900", e: "👗", c: "from-black to-neutral-700" },
 { t: "Home & Kitchen Fest", s: "Air fryers, blenders & more", e: "🍳", c: "from-nomzy-dark to-nomzy" },
];
export default function Hero({ texts, image }: { texts?: { t: string; s: string }[]; image?: string }) {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bg = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const tilt = useTransform(scrollYProgress, [0, 1], [0, 14]);
  const fg = useTransform(scrollYProgress, [0, 1], [0, -40]);
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % slides.length), 5000); return () => clearInterval(t); }, []);
  const base = slides[i]; const s = { ...base, t: texts?.[i]?.t || base.t, s: texts?.[i]?.s || base.s };
  return (<div ref={ref} className="mx-auto max-w-7xl px-3 pt-3" style={{ perspective: 1100 }}><motion.div style={{ rotateX: tilt, transformOrigin: "top" }} className={"relative h-56 overflow-hidden rounded-lg bg-gradient-to-r text-white sm:h-80 " + s.c}>
    {image && <motion.img style={{ y: bg }} src={image} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60" />}
    <motion.div style={{ y: bg }} className="absolute -right-6 top-0 select-none text-[11rem] opacity-30 sm:text-[17rem]">{s.e}</motion.div>
    <motion.div style={{ y: fg }} key={i} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="relative flex h-full flex-col justify-center gap-2 p-6 sm:p-12">
      <h1 className="text-2xl font-extrabold sm:text-5xl">{s.t}</h1><p className="sm:text-xl">{s.s}</p>
      <a href="#flash" className="mt-2 w-fit rounded bg-white px-5 py-2 font-bold text-nomzy-ink">Shop now</a></motion.div>
    <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">{slides.map((_, n) => <button key={n} aria-label={"Slide " + (n + 1)} onClick={() => setI(n)} className={"h-2 rounded-full " + (n === i ? "w-6 bg-white" : "w-2 bg-white/50")} />)}</div>
  </motion.div></div>);
}
