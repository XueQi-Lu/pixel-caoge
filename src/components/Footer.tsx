import { footer } from '../content'

// 和 Hero 的底纹一样用连续字符流：分行拼会在每行硬换行，只铺到 160×6.6px ≈ 1056px。
// 11px 等宽、行高 15.95px，80px 高的条只露出 5 行，6000 字符够铺到 3840 宽。
const BINARY = Array.from({ length: 6000 }, (_, i) => {
  const row = Math.floor(i / 160)
  const col = i % 160
  return (row * 13 + col * 7) % 3 === 0 ? '1' : '0'
}).join('')

export function Footer() {
  return (
    <footer className="border-t border-white/15">
      <div className="relative h-20 overflow-hidden border-b border-white/10" aria-hidden="true">
        <div className="binary-field opacity-70">{BINARY}</div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black" />
      </div>

      <div className="shell py-8">
        <div className="flex flex-col gap-4 border-2 border-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[10px] uppercase tracking-[0.18em] text-white/60">
            {footer.copyright}
            <span className="mx-2 text-white/30" aria-hidden="true">
              //
            </span>
            {footer.note}
          </p>
          <div className="flex items-center gap-4">
            <span className="hidden text-[10px] uppercase tracking-[0.18em] text-white/40 sm:inline">
              {footer.tech}
            </span>
            <a
              href="#top"
              className="inline-flex min-h-[44px] items-center border border-white/40 px-3 text-[10px] uppercase tracking-[0.18em] text-white/80 transition-colors hover:bg-white hover:text-black"
            >
              {footer.backToTop}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
