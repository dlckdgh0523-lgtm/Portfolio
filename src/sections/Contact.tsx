import { Reveal } from '../components/Reveal'
import { contact } from '../data/portfolio'
import { IconGithub, IconMail, IconLink, IconPhone } from '../components/icons'

export function Contact() {
  const items = [
    { Icon: IconGithub, label: 'GitHub', value: 'dlckdgh0523-lgtm', href: contact.github },
    { Icon: IconLink, label: 'Blog', value: 'blog.naver.com/moodie_lv3', href: contact.blog },
    { Icon: IconMail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
    { Icon: IconPhone, label: 'Phone', value: contact.phone, href: `tel:${contact.phone}` },
  ]
  return (
    <section id="contact" className="relative py-32">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
            함께 만들 준비가 되어 있습니다
          </h2>
        </Reveal>

        <div className="mt-10 grid sm:grid-cols-2 gap-3">
          {items.map(({ Icon, label, value, href }, i) => (
            <Reveal key={label} delay={i * 0.05}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 rounded-xl border border-line bg-panel/40 p-5 hover:border-teal/40 transition-colors"
              >
                <span className="grid place-items-center w-10 h-10 rounded-lg bg-teal/15 border border-teal/40 text-tealL">
                  <Icon width={18} height={18} />
                </span>
                <span className="min-w-0">
                  <span className="block mono text-xs text-faint">{label}</span>
                  <span className="block text-ink truncate group-hover:text-tealL transition-colors">
                    {value}
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <footer className="mt-20 pt-8 border-t border-line flex flex-wrap items-center justify-between gap-3 text-faint mono text-xs">
            <span>© 2026 이창호 · Backend Engineer</span>
            <span>Built with React · Three.js · Vite</span>
          </footer>
        </Reveal>
      </div>
    </section>
  )
}
