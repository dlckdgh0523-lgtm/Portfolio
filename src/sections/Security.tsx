import { Reveal } from '../components/Reveal'
import { security } from '../data/portfolio'
import { securityIcon } from '../components/icons'

export function Security() {
  return (
    <section id="security" className="relative py-32">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
            보안을 기능이 아니라 기본값으로
          </h2>
          <p className="mt-3 text-sub max-w-xl">
            실서비스(진로나침반·ABA)를 운영하며 인증·인가·입력 방어·회복탄력성을 설계 단계부터 기본값으로 두었습니다.
          </p>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 gap-4">
          {security.map((s, i) => {
            const Icon = securityIcon[s.icon as keyof typeof securityIcon]
            return (
              <Reveal key={s.title} delay={i * 0.06}>
                <div className="h-full rounded-xl border border-line bg-panel/40 p-6 hover:border-purple/40 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="grid place-items-center w-9 h-9 rounded-lg bg-purple/15 border border-purple/40 text-purpleL">
                      <Icon width={18} height={18} />
                    </span>
                    <h3 className="font-medium text-ink">{s.title}</h3>
                  </div>
                  <p className="mt-3 text-sm text-sub leading-relaxed">{s.body}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
