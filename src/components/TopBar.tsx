import { site } from '../content'

const links = [
  { href: '#about', code: '01', label: 'ABOUT' },
  { href: '#projects', code: '02', label: 'MISSIONS' },
  { href: '#skills', code: '03', label: 'LOADOUT' },
  { href: '#contact', code: '04', label: 'CO-OP' },
]

export function TopBar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/60 bg-void/80 backdrop-blur-md">
      <div className="shell flex h-14 items-center justify-between gap-4">
        <a href="#top" className="group flex items-center gap-2.5" aria-label="回到顶部">
          <span className="grid h-7 w-7 place-items-center border border-neon/40 bg-neon/10 text-[11px] text-neon">
            ▚
          </span>
          <span className="font-pixel text-[10px] tracking-[0.12em] text-ink group-hover:text-neon">
            PLAYER_01
          </span>
          <span className="hidden font-pixel text-[8px] text-muted sm:inline">v1.0</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="主导航">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              <span className="mr-1.5 text-[9px] text-neon/70">{link.code}</span>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 sm:flex">
            <span className="status-dot" aria-hidden="true" />
            <span className="font-pixel text-[8px] tracking-[0.12em] text-lime">{site.status}</span>
          </span>
          <a href="#contact" className="btn btn-ghost px-3 py-2 text-[8px]">
            CONTACT ↗
          </a>
        </div>
      </div>
    </header>
  )
}
