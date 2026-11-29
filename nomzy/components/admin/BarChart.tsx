export default function BarChart({ data, money = false }: { data: { label: string; value: number }[]; money?: boolean }) {
  const max = Math.max(1, ...data.map((d) => d.value)); const n = data.length; const w = 700 / n;
  return (<svg viewBox="0 0 700 230" className="w-full" role="img" aria-label="Chart"><line x1="0" y1="190" x2="700" y2="190" stroke="rgba(0,0,0,.12)" />
    {data.map((d, i) => { const h = (d.value / max) * 165; return (<g key={i}><rect x={i * w + 8} y={190 - h} width={w - 16} height={Math.max(h, d.value ? 3 : 0)} rx="7" fill="var(--primary)" opacity={d.value ? 0.9 : 0.25}><title>{`${d.label}: ${money ? "₦" + d.value.toLocaleString("en-NG") : d.value}`}</title></rect>
      {i % 2 === 0 && <text x={i * w + w / 2} y="212" textAnchor="middle" fontSize="12" fill="#555">{d.label}</text>}</g>); })}</svg>);
}
