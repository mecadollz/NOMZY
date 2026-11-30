"use client";
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (<main className="mx-auto max-w-md px-3 py-16"><div className="bg-white rounded-lg p-8 text-center"><h1 className="text-2xl font-extrabold">Something went wrong</h1><p className="mt-2 text-sm text-gray-600">Please try again. If it keeps happening, message us on WhatsApp.</p>
    <button onClick={reset} className="mt-5 rounded-full bg-nomzy px-6 py-2.5 font-semibold text-white">Try again</button></div></main>);
}
