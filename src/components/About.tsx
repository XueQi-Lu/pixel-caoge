import type { CSSProperties } from 'react'
import { about } from '../content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function About() {
  return (
    <section id="about" className="section scroll-mt-24">
      <div className="shell">
        <SectionHeading code="01" title="ABOUT" note="关于我 · 主线剧情 / quest log" />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <div className="window h-full">
              <div className="window-bar">
                <div className="window-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="window-title">quest_log.txt</span>
                <span className="shrink-0 text-[10px] font-bold">SECTOR 01</span>
              </div>

              <div className="p-6 sm:p-8">
                <div className="space-y-4 text-sm leading-7 text-white/70 sm:text-[15px]">
                  {about.paragraphs.map((text, index) => (
                    <p key={text}>
                      <span className="mr-2 text-white/40" aria-hidden="true">
                        {index === 0 ? '❯' : '//'}
                      </span>
                      {text}
                    </p>
                  ))}
                </div>

                <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-white/15 pt-6">
                  {about.facts.map((fact) => (
                    <div key={fact.label}>
                      <dt className="text-[9px] uppercase tracking-[0.2em] text-white/50">
                        {fact.label}
                      </dt>
                      <dd className="mt-2 text-xs uppercase tracking-[0.08em] text-white">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-4">
            <div className="window flex h-full flex-col">
              <div className="window-bar">
                <div className="window-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="window-title">current_quest</span>
                <span className="shrink-0 text-[10px] font-bold">01</span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-white/50">
                    QUEST STATUS
                  </span>
                  <span className="tag border-white/60 text-white">IN PROGRESS</span>
                </div>

                <h3 className="mt-4 text-base font-bold leading-snug text-white">
                  {about.quest.title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-white/70">{about.quest.detail}</p>

                <div className="mt-5">
                  <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.18em] text-white/60">
                    <span>PROGRESS</span>
                    <span className="text-white">{about.quest.progress}%</span>
                  </div>
                  <div className="mt-2 h-2 border border-white/30 p-[2px]">
                    <div
                      className="stat-fill h-full bg-white"
                      style={{ '--w': `${about.quest.progress}%` } as CSSProperties}
                    />
                  </div>
                </div>

                <ul className="mt-6 space-y-3 border-t border-white/15 pt-5">
                  {about.quest.steps.map((step) => (
                    <li key={step.text} className="flex items-start gap-3 text-xs leading-5">
                      <span className={step.done ? 'text-white' : 'text-white/50'}>
                        {step.done ? '[x]' : '[ ]'}
                      </span>
                      <span
                        className={
                          step.done ? 'text-white/50 line-through' : 'text-white/80'
                        }
                      >
                        {step.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
