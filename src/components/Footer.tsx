import { binaryChars } from '../binary'
import { footer } from '../content'
import '../widgets/pixel-badges.css'

// 11px 等宽、行高 15.95px，80px 高的条只露出 5 行，6000 字符够铺到 3840 宽。
const BINARY = binaryChars(6000)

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

        {footer.badges.length > 0 ? (
          <div className="pb-wrap mt-6 justify-center">
            {footer.badges.map((badge) => (
              <a
                key={badge.href}
                className="pb-badge"
                href={badge.href}
                target="_blank"
                rel="noreferrer"
                data-icon={badge.icon || undefined}
                data-pattern={badge.pattern || undefined}
                aria-label={badge.label || `${badge.top} ${badge.sub}`.trim()}
              >
                <span className="pb-icon" aria-hidden="true" />
                <span className="pb-copy">
                  <span className="pb-top">{badge.top}</span>
                  <span className="pb-sub">{badge.sub}</span>
                </span>
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </footer>
  )
}
