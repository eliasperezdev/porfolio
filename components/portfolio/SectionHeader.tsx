interface Props {
  tag: string
  title: string
}

export default function SectionHeader({ tag, title }: Props) {
  return (
    <div className="flex items-center gap-6 mb-16 pt-28">
      <span className="font-mono text-[0.7rem] text-amber tracking-[0.15em] whitespace-nowrap">
        {tag}
      </span>
      <div className="flex-1 h-px bg-stroke" />
      <h2 className="font-syne font-extrabold text-[2.5rem] text-snow whitespace-nowrap">
        {title}
      </h2>
    </div>
  )
}
