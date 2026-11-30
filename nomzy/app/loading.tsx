export default function Loading() {
  return (<main className="mx-auto max-w-7xl px-3 py-6" aria-busy="true"><div className="bg-white h-48 animate-pulse rounded-lg" /><div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{Array.from({ length: 10 }, (_, i) => <div key={i} className="bg-white h-64 animate-pulse rounded-lg" />)}</div></main>);
}
