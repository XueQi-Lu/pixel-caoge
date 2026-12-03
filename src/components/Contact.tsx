import { site } from '../content'
import { NetCard } from './NetCard'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Contact() {
  return (
    <section id="contact" className="section scroll-mt-24">
      <div className="shell">
        <SectionHeading code="04" title="CO-OP" note="联系 · 一起开下一局 / 有任务直接丢过来" />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="window h-full">
              <div className="window-bar">
                <div className="window-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="window-title">contact --list</span>
                <span className="shrink-0 text-[10px] font-bold">04</span>
              </div>

              <div className="p-5 sm:p-6">
                <p className="text-xs text-white/60">
                  <span className="mr-2 text-white">$</span>
                  contact --list
                </p>

                <ul className="mt-4 divide-y divide-white/15 border-y border-white/15">
                  <li>
                    <a
                      href={`mailto:${site.email}`}
                      className="group flex min-h-[56px] items-center justify-between gap-4 px-2 text-white/80 transition-colors hover:bg-white hover:text-black"
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-[9px] tracking-[0.14em] text-white/40 group-hover:text-black/60">
                          [01]
                        </span>
                        <span className="text-[11px] uppercase tracking-[0.16em]">EMAIL</span>
                      </span>
                      <span className="min-w-0 truncate text-xs text-white/60 group-hover:text-black/70">
                        {site.email} ↗
                      </span>
                    </a>
                  </li>

                  {site.socials.map((social, index) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex min-h-[56px] items-center justify-between gap-4 px-2 text-white/80 transition-colors hover:bg-white hover:text-black"
                      >
                        <span className="flex items-center gap-3">
                          <span className="text-[9px] tracking-[0.14em] text-white/40 group-hover:text-black/60">
                            [{String(index + 2).padStart(2, '0')}]
                          </span>
                          <span className="text-[11px] uppercase tracking-[0.16em]">
                            {social.label}
                          </span>
                        </span>
                        <span className="min-w-0 truncate text-xs text-white/60 group-hover:text-black/70">
                          {social.value} ↗
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 text-xs text-white/60">
                  <span className="mr-2 text-white">$</span>
                  <span className="caret">run deploy --target=cloudflare-pages</span>
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-5">
            <div className="window flex h-full flex-col">
              <div className="window-bar">
                <div className="window-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="window-title">available_slot</span>
                <span className="shrink-0 text-[10px] font-bold">01</span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-white/50">
                    AVAILABLE SLOT
                  </span>
                  <h3 className="display mt-4 text-4xl leading-tight">
                    有新任务？
                    <br />
                    把需求丢过来。
                  </h3>
                  <p className="mt-4 text-xs leading-6 text-white/70">
                    {site.blurb}
                  </p>
                </div>

                <a href={`mailto:${site.email}`} className="btn btn-solid mt-8 w-full">
                  SEND MESSAGE ↗
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <NetCard />
        </Reveal>
      </div>
    </section>
  )
}
