import { site } from '../content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-line/50 py-20 sm:py-24">
      <div className="shell">
        <SectionHeading code="04" title="CO-OP" note="联系 · 一起开下一局 / 换成你的真实链接" />

        <div className="grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="panel h-full overflow-hidden">
              <div className="flex items-center justify-between border-b border-line/70 bg-panel2/70 px-4 py-2.5">
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-magenta/80" />
                  <span className="h-2 w-2 rounded-full bg-amber/80" />
                  <span className="h-2 w-2 rounded-full bg-lime/80" />
                </div>
                <span className="font-pixel text-[8px] uppercase tracking-[0.16em] text-muted">
                  player@nightfall: ~/contact
                </span>
                <span className="hud hidden sm:block">04</span>
              </div>

              <div className="p-5 sm:p-6">
                <p className="text-xs text-muted">
                  <span className="text-neon">$</span> contact --list
                </p>

                <ul className="mt-4 divide-y divide-line/60 border-y border-line/60">
                  <li>
                    <a
                      href={`mailto:${site.email}`}
                      className="group flex items-center justify-between gap-4 py-3.5"
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-pixel text-[8px] text-muted">[01]</span>
                        <span className="text-[11px] tracking-[0.14em] text-ink group-hover:text-neon">
                          EMAIL
                        </span>
                      </span>
                      <span className="truncate text-xs text-muted group-hover:text-ink">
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
                        className="group flex items-center justify-between gap-4 py-3.5"
                      >
                        <span className="flex items-center gap-3">
                          <span className="font-pixel text-[8px] text-muted">
                            [{String(index + 2).padStart(2, '0')}]
                          </span>
                          <span className="text-[11px] tracking-[0.14em] text-ink group-hover:text-neon">
                            {social.label}
                          </span>
                        </span>
                        <span className="truncate text-xs text-muted group-hover:text-ink">
                          {social.value} ↗
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 text-xs text-muted">
                  <span className="text-neon">$</span>{' '}
                  <span className="caret">run deploy --target=cloudflare-pages</span>
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="panel flex h-full flex-col justify-between p-6 sm:p-7">
              <div>
                <span className="hud-neon">AVAILABLE SLOT</span>
                <h3 className="mt-4 text-xl font-semibold leading-snug text-ink">
                  有新任务？
                  <br />
                  把需求丢过来。
                </h3>
                <p className="mt-3 text-xs leading-6 text-muted">
                  占位文案：写清你接受哪些类型的合作（全职 / 远程 / 外包）、一般多久回复，以及你希望对方在邮件里带什么信息。
                </p>
              </div>

              <a href={`mailto:${site.email}`} className="btn btn-primary mt-8 w-full">
                SEND MESSAGE ↗
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
