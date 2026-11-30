import Link from "next/link";
export default function NotFound() {
  return (<main className="mx-auto max-w-md px-3 py-16"><div className="bg-white rounded-lg p-8 text-center"><p className="text-6xl font-black text-nomzy">404</p><h1 className="mt-2 text-xl font-bold">We couldn&apos;t find that page</h1><p className="mt-1 text-sm text-gray-600">It may have moved or no longer exists.</p>
    <Link href="/" className="mt-5 inline-block rounded-full bg-nomzy px-6 py-2.5 font-semibold text-white">Back to the store</Link></div></main>);
}
