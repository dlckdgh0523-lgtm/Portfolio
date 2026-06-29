import { useState } from 'react'
import { projects, type Accent } from '../data/portfolio'
import { IconChevron } from './icons'

const ACCENT: Record<Accent, { from: string; ring: string; text: string }> = {
  teal: { from: '#0d2a22', ring: '#1d9e75', text: '#5dcaa5' },
  blue: { from: '#0d1d33', ring: '#378add', text: '#85b7eb' },
  purple: { from: '#1a1530', ring: '#7f77dd', text: '#afa9ec' },
  gray: { from: '#11161d', ring: '#2a3645', text: '#8a99ad' },
}

const CARD_W = 240
const CARD_H = 340
const N = projects.length
const STEP = 360 / N
const RADIUS = Math.round(CARD_W / 2 / Math.tan((Math.PI * STEP) / 360) + 60)

export function ProjectCarousel() {
  const [active, setActive] = useState(0)
  const rotate = (dir: number) => setActive((a) => (a + dir + N) * 1) // allow unbounded for continuous spin
  const norm = ((active % N) + N) % N

  return (
    <div className="select-none">
      <div
        style={{ perspective: '1400px', height: CARD_H + 60 }}
        className="relative w-full"
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transformStyle: 'preserve-3d',
            transform: `translateZ(-${RADIUS}px) rotateY(${-active * STEP}deg)`,
            transition: 'transform 0.8s cubic-bezier(0.22,1,0.36,1)',
          }}
        >
          {projects.map((p, i) => {
            const a = ACCENT[p.accent]
            const isFront = i === norm
            return (
              <button
                key={p.key}
                onClick={() => {
                  if (isFront) {
                    document.getElementById(`project-${p.key}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                  } else {
                    // rotate to bring this card to the front via the shortest path
                    const diff = ((i - norm + N + N / 2) % N) - N / 2
                    setActive((cur) => cur + diff)
                  }
                }}
                aria-label={p.name}
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: CARD_W,
                  height: CARD_H,
                  marginLeft: -CARD_W / 2,
                  marginTop: -CARD_H / 2,
                  transform: `rotateY(${i * STEP}deg) translateZ(${RADIUS}px)`,
                  transition: 'opacity 0.5s, filter 0.5s',
                  opacity: isFront ? 1 : 0.55,
                  filter: isFront ? 'none' : 'saturate(0.7)',
                  cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: 16,
                    overflow: 'hidden',
                    border: `1px solid ${isFront ? a.ring : '#1c2530'}`,
                    boxShadow: isFront ? `0 0 40px -8px ${a.ring}` : 'none',
                    background: `linear-gradient(160deg, ${a.from} 0%, #070b11 70%)`,
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  {/* optional screenshot; hides itself on 404 to reveal the designed cover */}
                  {p.cover && (
                    <img
                      src={p.cover}
                      alt={p.name}
                      onError={(e) => ((e.currentTarget.style.display = 'none'))}
                      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 1 }}
                    />
                  )}
                  {/* designed cover (under image) */}
                  <div style={{ position: 'relative', zIndex: 0, padding: '20px 18px', height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: a.text, border: `1px solid ${a.ring}66`, borderRadius: 20, padding: '3px 9px', alignSelf: 'flex-start' }}>
                      {p.badge}
                    </span>
                    <div style={{ marginTop: 'auto' }}>
                      <div style={{ fontSize: 22, fontWeight: 500, color: '#eaf1f8', lineHeight: 1.2 }}>{p.name}</div>
                      <div style={{ fontSize: 12, color: '#8a99ad', marginTop: 8, lineHeight: 1.5 }}>{p.tagline}</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 12 }}>
                        {p.stack.slice(0, 4).map((s) => (
                          <span key={s} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: '#8a99ad', background: '#0a0e14', border: '1px solid #1c2530', borderRadius: 4, padding: '2px 6px' }}>
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex items-center justify-center gap-4 mt-6">
        <button
          onClick={() => rotate(-1)}
          className="grid place-items-center w-10 h-10 rounded-full border border-line text-sub hover:text-ink hover:border-faint transition-colors"
          aria-label="이전 프로젝트"
        >
          <span style={{ transform: 'rotate(90deg)' }}><IconChevron width={18} height={18} /></span>
        </button>
        <span className="mono text-xs text-faint w-16 text-center">
          {norm + 1} / {N}
        </span>
        <button
          onClick={() => rotate(1)}
          className="grid place-items-center w-10 h-10 rounded-full border border-line text-sub hover:text-ink hover:border-faint transition-colors"
          aria-label="다음 프로젝트"
        >
          <span style={{ transform: 'rotate(-90deg)' }}><IconChevron width={18} height={18} /></span>
        </button>
      </div>
      <p className="text-center mono text-xs text-faint mt-3">카드를 클릭하면 상세로 이동합니다</p>
    </div>
  )
}
