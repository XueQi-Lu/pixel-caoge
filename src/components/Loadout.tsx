import { motion, useReducedMotion } from 'framer-motion'
import { skills, stats, traits } from '../content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Loadout() {
  return (
    <section id="skills" className="scroll-mt-20 border-t border-line/50 py-20 sm:py-24">
      <div className="shell">
        <SectionHeading code="03" title="LOADOUT" note="技能 · 装备栏 / 换成你真正顺手的技术" />

        <div className="grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="panel h-full p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="hud-neon">EQUIPMENT</span>
                <span className="hud">{skills.length} SLOTS</span>
              </div>

              <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex items-center gap-3 border border-line/70 bg-void/40 p-3 transition-colors hover:border-neon/50"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center border border-line bg-panel2 font-pixel text-[8px] text-neon">
                      {skill.slot}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs text-ink">{skill.name}</p>
                      <div className="mt-1.5 h-1 bg-line/70">
                        <div className="h-full bg-neon/70" style={{ width: `${skill.level}%` }} />
                      </div>
                    </div>
                    <span className="font-pixel text-[8px] text-muted">LV.{skill.level}</span>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-[11px] leading-5 text-muted">
                <span className="text-neon">//</span> 这里展示的是熟练度占位，别写「精通一切」；挑 5–8 个能聊深的技术就够。
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="panel flex h-full flex-col p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="hud-neon">BASE STATS</span>
                <span className="tag border-lime/40 text-lime">RANK A</span>
              </div>

              <div className="mt-5 space-y-4">
                {stats.map((stat, index) => (
                  <StatBar key={stat.label} label={stat.label} value={stat.value} index={index} />
                ))}
              </div>

              <div className="mt-6 border-t border-line/70 pt-5">
                <span className="hud">TRAITS</span>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {traits.map((trait) => (
                    <li key={trait} className="tag border-line text-ink">
                      {trait}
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

function StatBar({ label, value, index }: { label: string; value: number; index: number }) {
  const reduceMotion = useReducedMotion()

  return (
    <div>
      <div className="flex items-center justify-between font-pixel text-[8px] text-muted">
        <span>{label}</span>
        <span className="text-neon">{value}</span>
      </div>
      <div className="mt-2 h-2 border border-line/70 bg-void/70 p-[2px]">
        <motion.div
          className="h-full bg-gradient-to-r from-neon/50 to-neon"
          initial={reduceMotion ? false : { width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.9, delay: index * 0.08, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}
