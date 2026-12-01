import { about } from '../content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-line/50 py-20 sm:py-24">
      <div className="shell">
        <SectionHeading code="01" title="ABOUT" note="关于我 · 主线剧情 / quest log" />

        <div className="grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <div className="panel h-full p-6 sm:p-8">
              <div className="mb-6 flex items-center justify-between">
                <span className="hud-neon">QUEST_LOG.TXT</span>
                <span className="hud">SECTOR 01</span>
              </div>

              <div className="space-y-4 text-sm leading-7 text-muted sm:text-[15px]">
                {about.paragraphs.map((text, index) => (
                  <p key={text}>
                    <span className="mr-2 text-neon">{index === 0 ? '>' : '//'}</span>
                    {text}
                  </p>
                ))}
              </div>

              <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-line/70 pt-6">
                {about.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="hud">{fact.label}</dt>
                    <dd className="mt-2 text-xs tracking-[0.08em] text-ink">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-4">
            <div className="panel flex h-full flex-col p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="hud-neon">CURRENT QUEST</span>
                <span className="tag border-amber/40 text-amber">IN PROGRESS</span>
              </div>

              <h3 className="mt-4 text-lg font-semibold leading-snug text-ink">
                {about.quest.title}
              </h3>
              <p className="mt-2 text-xs leading-6 text-muted">{about.quest.detail}</p>

              <div className="mt-5">
                <div className="flex items-center justify-between font-pixel text-[8px] text-muted">
                  <span>PROGRESS</span>
                  <span className="text-amber">{about.quest.progress}%</span>
                </div>
                <div className="mt-2 h-1.5 border border-line/70 bg-void/70 p-[1px]">
                  <div
                    className="h-full bg-amber/80"
                    style={{ width: `${about.quest.progress}%` }}
                  />
                </div>
              </div>

              <ul className="mt-6 space-y-3 border-t border-line/70 pt-5">
                {about.quest.steps.map((step) => (
                  <li key={step.text} className="flex items-start gap-3 text-xs leading-5">
                    <span className={step.done ? 'text-lime' : 'text-muted'}>
                      {step.done ? '[x]' : '[ ]'}
                    </span>
                    <span
                      className={
                        step.done ? 'text-muted line-through decoration-line' : 'text-ink'
                      }
                    >
                      {step.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
