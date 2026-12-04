import { Fragment, useEffect, useState } from 'react'
import { site } from '../content'

const links = [
  { href: '#about', label: 'ABOUT' },
  { href: '#projects', label: 'MISSIONS' },
  { href: '#skills', label: 'LOADOUT' },
  { href: '#contact', label: 'CO-OP' },
  { href: 'https://bbs.luxueqi.cc.cd', label: 'BBS' },
]

const isExternal = (href: string) => href.startsWith('http')

export function TopBar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const brandClass = scrolled
    ? 'border-white bg-black text-white'
    : 'border-white bg-white text-black'

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/20 bg-black/90 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-3">
        <a
          href="#top"
          className={`flex min-h-[44px] items-center border-2 px-3 transition-colors duration-200 ${brandClass}`}
          aria-label={`${site.name} — 回到顶部`}
          onClick={() => setOpen(false)}
        >
          <span className="display text-2xl leading-none">{site.name}</span>
        </a>

        <nav className="hidden items-center md:flex" aria-label="主导航">
          {links.map((link, index) => (
            <Fragment key={link.href}>
              {index > 0 ? (
                <span className="divider-slash text-sm" aria-hidden="true">
                  /
                </span>
              ) : null}
              <a
                href={link.href}
                className="nav-link"
                {...(isExternal(link.href) ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                {link.label}
              </a>
            </Fragment>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-white/60 lg:flex">
            <span className="h-2 w-2 bg-white" aria-hidden="true" />
            {site.status}
          </span>
          <a href="#contact" className="btn btn-solid hidden px-4 text-[10px] sm:inline-flex">
            CONTACT ↗
          </a>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center border-2 border-white text-xl leading-none md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? '关闭导航菜单' : '打开导航菜单'}
            onClick={() => setOpen((value) => !value)}
          >
            <span aria-hidden="true">{open ? '×' : '≡'}</span>
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-white/20 bg-black md:hidden"
          aria-label="移动端导航"
        >
          <div className="shell flex flex-col py-2">
            {links.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                className="flex min-h-[48px] items-center justify-between border-b border-white/10 text-[12px] uppercase tracking-[0.18em] text-white/80"
                {...(isExternal(link.href) ? { target: '_blank', rel: 'noreferrer' } : {})}
                onClick={() => setOpen(false)}
              >
                <span>{link.label}</span>
                <span className="text-white/40" aria-hidden="true">
                  0{index + 1}
                </span>
              </a>
            ))}
            <a
              href="#contact"
              className="btn btn-solid mt-4 mb-2 w-full"
              onClick={() => setOpen(false)}
            >
              CONTACT ↗
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  )
}
