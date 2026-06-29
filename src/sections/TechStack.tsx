import { Reveal } from '../components/Reveal'
import { techStack } from '../data/portfolio'

export function TechStack() {
  return (
    <section id="stack" className="relative py-32">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">기술 스택</h2>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {techStack.map((g, i) => (
            <Reveal key={g.area} delay={i * 0.05}>
              <div className="h-full rounded-xl border border-line bg-panel/40 p-5 hover:border-blue/40 transition-colors">
                <div className="mono text-xs text-blueL mb-3">{g.area}</div>
                <div className="flex flex-wrap gap-1.5">
                  {g.items.map((it) => (
                    <span
                      key={it}
                      className="mono text-xs text-sub bg-base2 border border-line rounded px-2 py-1"
                    >
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
