type Impact = { value: string; label: string }

export function ImpactGrid({ items }: { items: Impact[] }) {
  return <div className="grid gap-px bg-stroke md:grid-cols-3">{items.map((item) => <article key={item.label} className="bg-surface p-7"><div className="font-syne text-3xl font-extrabold text-snow">{item.value}</div><div className="mt-2 font-mono text-[0.7rem] uppercase leading-5 tracking-[0.06em] text-muted">{item.label}</div></article>)}</div>
}