import { motion } from 'framer-motion'
import { profile } from '../data/portfolio'
import { IconChevron } from '../components/icons'

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center">
      <div className="mx-auto max-w-5xl px-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 mono text-xs text-tealL border border-teal/60 rounded-full px-3 py-1 mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-tealL animate-pulse" />
            {profile.badge}
          </div>
          <h1 className="text-5xl sm:text-7xl font-semibold leading-[1.05] tracking-tight">
            {profile.name}
            <br />
            <span className="text-blueL">{profile.role}</span>
          </h1>
          <p className="mt-6 text-base sm:text-lg text-sub leading-relaxed max-w-xl">
            {profile.tagline}
          </p>
          <div className="mt-9 flex items-center gap-4">
            <a
              href="#featured"
              className="mono text-sm px-5 py-2.5 rounded-lg bg-teal/15 border border-teal/50 text-tealL hover:bg-teal/25 transition-colors"
            >
              프로젝트 보기
            </a>
            <a
              href="#contact"
              className="mono text-sm px-5 py-2.5 rounded-lg border border-line text-sub hover:text-ink hover:border-faint transition-colors"
            >
              연락하기
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 mono text-xs text-faint"
      >
        scroll
        <motion.span animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
          <IconChevron width={16} height={16} />
        </motion.span>
      </motion.div>
    </section>
  )
}
