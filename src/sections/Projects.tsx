import { Reveal } from '../components/Reveal'
import { ArchitectureDiagram } from '../components/ArchitectureDiagram'
import { ProjectCarousel } from '../components/ProjectCarousel'
import { projects, type Project } from '../data/portfolio'
import { IconArrow } from '../components/icons'

function ProjectCard({ p, index }: { p: Project; index: number }) {
  return (
    <Reveal delay={0.05}>
      <article id={`project-${p.key}`} className="group relative scroll-mt-24 rounded-2xl border border-line bg-panel/40 backdrop-blur-sm p-6 sm:p-8 transition-colors hover:border-teal/40">
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-[0_0_60px_-15px_rgba(29,158,117,0.4)_inset]" />

        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="mono text-xs text-faint">{String(index + 1).padStart(2, '0')}</span>
          <h3 className="text-2xl font-semibold tracking-tight">{p.name}</h3>
          <span className="mono text-[11px] text-tealL border border-teal/40 rounded-full px-2.5 py-0.5">
            {p.badge}
          </span>
          <span className="mono text-[11px] text-faint">{p.type}</span>
        </div>
        <p className="mt-2 text-sub">{p.tagline}</p>

        <div className="mt-7 grid lg:grid-cols-[1fr_1.15fr] gap-8 items-center">
          <div>
            <ul className="space-y-2.5">
              {p.highlights.map((h) => (
                <li key={h} className="flex gap-2.5 text-sm text-sub leading-relaxed">
                  <span className="mt-2 w-1 h-1 rounded-full bg-blue shrink-0" />
                  {h}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <span key={s} className="mono text-[11px] text-sub bg-base2 border border-line rounded px-2 py-1">
                  {s}
                </span>
              ))}
            </div>

            {p.links && (
              <div className="mt-5 flex flex-wrap gap-4">
                {p.links.map((l) => (
                  <a
                    key={l.url}
                    href={l.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 mono text-xs text-tealL hover:text-ink transition-colors"
                  >
                    {l.label}
                    <IconArrow width={14} height={14} />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-xl border border-line bg-base/60 p-4 overflow-x-auto">
            <ArchitectureDiagram arch={p.arch} />
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export function Projects() {
  return (
    <section id="featured" className="relative py-32">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
            만든 것, 그리고 운영하는 것
          </h2>
          <p className="mt-3 text-sub max-w-xl">
            실서비스 2개를 단독 운영 중입니다. 카드를 돌려보고, 데이터 흐름은 아래 다이어그램으로 확인하세요.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12">
            <ProjectCarousel />
          </div>
        </Reveal>

        <div className="mt-16 space-y-8">
          {projects.map((p, i) => (
            <ProjectCard key={p.key} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
