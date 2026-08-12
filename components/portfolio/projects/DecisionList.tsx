type Decision = { title: string; description: string; chosen?: boolean }

export function DecisionList({ items }: { items: Decision[] }) {
  return <div className="grid gap-px bg-stroke">{items.map((item) => <article key={item.title} className="case-decision"><div className="flex flex-wrap items-baseline justify-between gap-3"><h3 className="font-syne font-bold text-snow">{item.title}</h3><span className={`case-status ${item.chosen === false ? 'case-status-muted' : ''}`}>{item.chosen === false ? 'DESCARTADA' : 'ELEGIDA'}</span></div><p className="mt-2 text-sm leading-7 text-muted">{item.description}</p></article>)}</div>
}