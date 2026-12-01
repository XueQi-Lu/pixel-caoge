import { projects } from '../content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const GLYPHS = ['</>', '//', '{}', '[]'] as const

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 border-t border-line/50 py-20 sm:py-24">
      <div className="shell">
        <SectionHeading code="02" title="MISSIONS" note="项目 · 已通关副本 / 替换成你的作品" />

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.code} delay={index * 0.06} className="h-full">
              <article className="panel mission-card group flex h-full flex-col overflow-hidden">
                <div className="relative h-40 overflow-hidden border-b border-line/70 bg-[#080b14]">
                  <div className="grid-surface absolute inset-0 opacity-70" aria-hidden="true" />
                  <div className="hatch absolute inset-0 opacity-60" aria-hidden="true" />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `radial-gradient(120% 90% at 12% 0%, ${project.tint}26, transparent 62%)`,
                    }}
                    aria-hidden="true"
                  />
                  <span
                    className="absolute inset-0 grid place-items-center font-pixel text-2xl sm:text-3xl"
                    style={{ color: `${project.tint}3d` }}
                    aria-hidden="true"
                  >
                    {GLYPHS[index % GLYPHS.length]}
                  </span>
                  <span className="absolute right-4 top-3 font-pixel text-5xl text-white/[0.06]">
                    {project.code}
                  </span>
                  <span
                    className="tag absolute left-4 top-4 bg-void/60"
                    style={{ borderColor: `${project.tint}66`, color: project.tint }}
                  >
                    {project.rarity}
                  </span>
                  <span className="absolute bottom-3 left-4 font-pixel text-[8px] tracking-[0.18em] text-muted">
                    MISSION {project.code} / {project.year}
                  </span>
                  <div className="sweep" aria-hidden="true" />
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="text-base font-semibold tracking-wide text-ink transition-colors group-hover:text-neon">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[13px] leading-6 text-muted">{project.summary}</p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <li key={tag} className="tag">
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex w-fit items-center gap-2 font-pixel text-[9px] uppercase tracking-[0.14em] text-neon/90 hover:text-neon"
                  >
                    VIEW MISSION
                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                      →
                    </span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-[11px] text-muted">
          <span className="text-neon">//</span> 还有更多副本没有列出？把这里的 4 张卡片换成你最想被看到的项目。
        </p>
      </div>
    </section>
  )
}
