import { site } from '../content'

export function Footer() {
  return (
    <footer className="border-t border-line/60 py-8">
      <div className="shell flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <p className="font-pixel text-[8px] uppercase tracking-[0.16em] text-muted">
          © 2026 {site.name} <span className="text-line">//</span> PRESS START TO BUILD
        </p>
        <div className="flex items-center gap-5 text-[10px] uppercase tracking-[0.14em] text-muted">
          <span>VITE + REACT + TAILWIND</span>
          <a href="#top" className="text-neon/80 hover:text-neon">
            BACK TO TOP ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
