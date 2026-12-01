type Props = {
  code: string
  title: string
  note: string
}

export function SectionHeading({ code, title, note }: Props) {
  return (
    <div className="mb-10 text-center sm:mb-14">
      <p className="text-[10px] uppercase tracking-[0.3em] text-white/50">[ {code} ]</p>
      <h2 className="display mt-3 text-[clamp(2.5rem,6vw,4.5rem)] uppercase">
        <span className="text-white/40" aria-hidden="true">
          {'< '}
        </span>
        {title}
        <span className="text-white/40" aria-hidden="true">
          {' />'}
        </span>
      </h2>
      <p className="mx-auto mt-3 max-w-md text-xs leading-6 text-white/60">{note}</p>
    </div>
  )
}
