interface Props {
  tag: string
  title: string
}

export default function SectionHeader({ tag, title }: Props) {
  return (
    <div className="flex items-center gap-3 sm:gap-6 mb-16 pt-28 min-w-0">
      <span className="font-mono text-[0.7rem] text-amber tracking-[0.15em] whitespace-nowrap">
        {tag}
      </span>
      <div className="flex-1 min-w-0 h-px bg-stroke" />
      <h2 className="font-syne font-extrabold text-[clamp(1.75rem,8vw,2.5rem)] text-snow text-right leading-none break-words">
        {title}
      </h2>
    </div>
  )
}
