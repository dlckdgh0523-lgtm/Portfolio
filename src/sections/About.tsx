import { Reveal } from '../components/Reveal'
import { aboutText, timeline, profile } from '../data/portfolio'

export function About() {
  return (
    <section id="about" className="relative py-32">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">비전공 → 실서비스 운영까지</h2>
        </Reveal>

        <div className="mt-12 grid md:grid-cols-[1fr_1.1fr] gap-12">
          <Reveal>
            <div className="flex items-center gap-4 mb-6">
              <div className="relative w-20 h-20 rounded-2xl overflow-hidden border border-teal/40 shrink-0 bg-panel grid place-items-center">
                <span className="mono text-tealL text-lg absolute">{profile.initials}</span>
                <img
                  src={profile.photo}
                  alt={profile.name}
                  onError={(e) => (e.currentTarget.style.display = 'none')}
                  className="relative w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="text-xl font-medium text-ink">{profile.name}</div>
                <div className="mono text-sm text-tealL">{profile.role}</div>
              </div>
            </div>
            <p className="text-sub leading-relaxed">{profile.intro}</p>
            <p className="mt-5 text-sub leading-relaxed">{aboutText}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <ol className="relative border-l border-line pl-6 space-y-6">
              {timeline.map((t) => (
                <li key={t.when} className="relative">
                  <span className="absolute -left-[27px] top-1.5 w-2.5 h-2.5 rounded-full bg-teal shadow-[0_0_12px_2px_rgba(29,158,117,0.6)]" />
                  <div className="mono text-xs text-tealL">{t.when}</div>
                  <div className="text-ink mt-0.5">{t.what}</div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
