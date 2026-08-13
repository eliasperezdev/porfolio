import Image from 'next/image'

type Evidence = { src?: string; alt: string; caption: string }

export function EvidenceGrid({ items }: { items: Evidence[] }) {
  return <div className="grid gap-6 md:grid-cols-2">{items.map((item) => <figure key={item.caption} className="overflow-hidden border border-stroke bg-surface"><div className="flex aspect-[16/10] items-center justify-center bg-bg2 font-mono text-[0.7rem] tracking-[0.08em] text-dim">{item.src ? <Image src={item.src} alt={item.alt} width={1200} height={750} className="h-full w-full object-cover" /> : '[ EVIDENCIA PENDIENTE ]'}</div><figcaption className="p-4 text-sm leading-6 text-muted">{item.caption}</figcaption></figure>)}</div>
}