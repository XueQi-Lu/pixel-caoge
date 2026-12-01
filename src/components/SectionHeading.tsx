type Props = {
  code: string
  title: string
  note: string
}

export function SectionHeading({ code, title, note }: Props) {
  return (
    <div className="mb-9 flex flex-wrap items-end justify-between gap-4 sm:mb-11">
      <div>
        <p className="hud">
          <span className="text-neon">//</span> {code}
        </p>
        <h2 className="mt-3 font-pixel text-[15px] leading-relaxed tracking-wide text-ink sm:text-xl">
          {title}
        </h2>
      </div>
      <p className="max-w-xs text-[11px] leading-relaxed text-muted">{note}</p>
    </div>
  )
}
