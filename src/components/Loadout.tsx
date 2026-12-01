import type { CSSProperties } from 'react'
import { skills, stats, traits } from '../content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Loadout() {
  return (
    <section id="skills" className="section scroll-mt-24">
      <div className="shell">
        <SectionHeading code="03" title="LOADOUT" note="技能 · 装备栏 / 换成你真正顺手的技术" />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="window h-full">
              <div className="window-bar">
                <div className="window-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="window-title">loadout.cfg</span>
                <span className="shrink-0 text-[10px] font-bold">{skills.length} SLOTS</span>
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-white/50">
                    EQUIPMENT
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-white/50">
                    LV / 100
                  </span>
                </div>

                <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center gap-3 border border-white/20 p-3 transition-colors hover:border-white/60"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center border-2 border-white/40 text-[9px] uppercase tracking-[0.08em] text-white">
                        {skill.slot}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs text-white/90">{skill.name}</p>
                        <div className="mt-1.5 h-1 bg-white/15">
                          <div
                            className="stat-fill h-full bg-white/80"
                            style={{ '--w': `${skill.level}%` } as CSSProperties}
                          />
                        </div>
                      </div>
                      <span className="text-[9px] tabular-nums text-white/60">{skill.level}</span>
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-[11px] leading-5 text-white/60">
                  <span className="mr-2 text-white/40" aria-hidden="true">
                    //
                  </span>
                  这里展示的是熟练度占位，别写「精通一切」；挑 5–8 个能聊深的技术就够。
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
                <span className="window-title">base_stats</span>
                <span className="shrink-0 text-[10px] font-bold">RANK A</span>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-white/50">
                    BASE STATS
                  </span>
                  <span className="tag">RANK A</span>
                </div>

                <div className="mt-5 space-y-4">
                  {stats.map((stat, index) => (
                    <StatBar key={stat.label} {...stat} index={index} />
                  ))}
                </div>

                <div className="mt-6 border-t border-white/15 pt-5">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-white/50">
                    TRAITS
                  </span>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {traits.map((trait) => (
                      <li key={trait} className="tag border-white/30 text-white/90">
                        {trait}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function StatBar({ label, value, index }: { label: string; value: number; index: number }) {
  return (
    <div>
      <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.18em] text-white/60">
        <span>{label}</span>
        <span className="tabular-nums text-white">{value}</span>
      </div>
      <div className="mt-2 h-2 border border-white/30 p-[2px]">
        <div
          className="stat-fill h-full bg-white"
          style={
            {
              '--w': `${value}%`,
              transitionDelay: `${index * 70}ms`,
            } as CSSProperties
          }
        />
      </div>
    </div>
  )
}
