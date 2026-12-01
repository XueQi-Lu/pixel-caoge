import { site } from '../content'

const BINARY = Array.from({ length: 26 }, (_, row) =>
  Array.from({ length: 160 }, (_, col) => ((row * 13 + col * 7) % 3 === 0 ? '1' : '0')).join(''),
).join('\n')

export function Footer() {
  return (
    <footer className="border-t border-white/15">
      <div className="relative h-20 overflow-hidden border-b border-white/10" aria-hidden="true">
        <div className="binary-field text-[10px] opacity-70">{BINARY}</div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black" />
      </div>

      <div className="shell py-8">
        <div className="flex flex-col gap-4 border-2 border-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[10px] uppercase tracking-[0.18em] text-white/60">
            © 2026 {site.name}
            <span className="mx-2 text-white/30" aria-hidden="true">
              //
            </span>
            PRESS START TO BUILD
          </p>
          <div className="flex items-center gap-4">
            <span className="hidden text-[10px] uppercase tracking-[0.18em] text-white/40 sm:inline">
              VITE + REACT + TAILWIND
            </span>
            <a
              href="#top"
              className="inline-flex min-h-[44px] items-center border border-white/40 px-3 text-[10px] uppercase tracking-[0.18em] text-white/80 transition-colors hover:bg-white hover:text-black"
            >
              BACK TO TOP ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
