import { projects, projectsNote, type Project } from '../content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const GLYPHS = ['</>', '//', '{}', '[]'] as const
// 空位卡固定用 []：空的方括号比按序号轮到的符号更像「这里还空着」。
const glyphOf = (project: Project, index: number) =>
  project.href === '' ? '[]' : GLYPHS[index % GLYPHS.length]

export function Projects() {
  return (
    <section id="projects" className="section scroll-mt-24">
      <div className="shell">
        <SectionHeading code="02" title="MISSIONS" note="项目 · 已通关副本 / 五个能跑起来的东西" />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.code} delay={index * 60} className="h-full">
              {/* 链接留空就是空位卡：虚线框、不给 VIEW MISSION，视觉上明确它不是第六个真项目。 */}
              <article
                className={`window card-lift group flex h-full flex-col ${
                  project.href === '' ? 'border-dashed' : ''
                }`}
              >
                <div className="window-bar">
                  <div className="window-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="window-title">mission_{project.code}.md</span>
                  <span className="shrink-0 text-[10px] font-bold">{project.year}</span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <span className="tag border-white/60 text-white">{project.rarity}</span>
                    <span
                      className="display text-3xl leading-none text-white/20 transition-colors group-hover:text-white/40"
                      aria-hidden="true"
                    >
                      {glyphOf(project, index)}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-bold tracking-wide text-white">
                    <span className="mr-2 text-white/40" aria-hidden="true">
                      ❯
                    </span>
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[13px] leading-6 text-white/70">{project.summary}</p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <li key={tag} className="tag">
                        {tag}
                      </li>
                    ))}
                  </ul>

                  {project.href !== '' && (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex min-h-[44px] w-fit items-center gap-2 border-t border-white/15 pt-2 text-[10px] uppercase tracking-[0.18em] text-white/80 transition-colors hover:text-white"
                    >
                      VIEW MISSION
                      <span className="arrow-shift" aria-hidden="true">
                        →
                      </span>
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-[11px] text-white/60">
          <span className="mr-2 text-white/40" aria-hidden="true">
            //
          </span>
          {projectsNote}
        </p>
      </div>
    </section>
  )
}
