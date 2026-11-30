export default function LegalPage({ title, intro, sections, contact }: { title: string; intro: string; sections: { h: string; p: string[] }[]; contact: string }) {
  return (<main className="mx-auto max-w-3xl px-3 py-6"><article className="bg-white rounded-lg p-6 sm:p-8"><h1 className="text-3xl font-black tracking-tight">{title}</h1><p className="mt-1 text-xs text-gray-600">Last updated {new Date().toLocaleDateString("en-NG", { dateStyle: "long" })}</p><p className="mt-4 text-gray-800">{intro}</p>
    {sections.map((s) => <section key={s.h} className="mt-6"><h2 className="text-lg font-bold">{s.h}</h2>{s.p.map((t, i) => <p key={i} className="mt-2 text-gray-800">{t}</p>)}</section>)}
    <section className="mt-6"><h2 className="text-lg font-bold">Contact us</h2><p className="mt-2 text-gray-800">Questions about this page? <a href={contact} target="_blank" rel="noopener noreferrer" className="font-semibold text-nomzy">Message us on WhatsApp</a>.</p></section></article></main>);
}
