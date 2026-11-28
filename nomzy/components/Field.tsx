export default function Field({ label, error, ...p }: { label: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (<label className="block text-sm"><span className="font-medium">{label}</span>
    <input {...p} aria-invalid={!!error} className={"mt-1 w-full rounded border px-3 py-2 outline-none focus:border-nomzy " + (error ? "border-red-500" : "")} />
    {error && <span role="alert" className="text-xs text-red-600">{error}</span>}</label>);
}
