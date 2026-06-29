import { useMemo } from 'react'
import type { Accent, Architecture } from '../data/portfolio'

const COLORS: Record<Accent, { border: string; fill: string; text: string; glow: string }> = {
  teal: { border: '#1d9e75', fill: '#0d1a14', text: '#5dcaa5', glow: '#1d9e75' },
  blue: { border: '#378add', fill: '#0d1726', text: '#85b7eb', glow: '#378add' },
  purple: { border: '#7f77dd', fill: '#15122b', text: '#afa9ec', glow: '#7f77dd' },
  gray: { border: '#2a3645', fill: '#0d1219', text: '#8a99ad', glow: '#3a4a5c' },
}

const W = 132
const H = 38
const COL_GAP = 172
const ROW_GAP = 20
const PAD = 24

export function ArchitectureDiagram({ arch }: { arch: Architecture }) {
  const { width, height, placed, edgePaths } = useMemo(() => {
    const tiers = Array.from(new Set(arch.nodes.map((n) => n.tier))).sort((a, b) => a - b)
    const byTier = new Map<number, typeof arch.nodes>()
    tiers.forEach((t) => byTier.set(t, arch.nodes.filter((n) => n.tier === t)))
    const maxRows = Math.max(...tiers.map((t) => byTier.get(t)!.length))

    const height = PAD * 2 + maxRows * H + (maxRows - 1) * ROW_GAP
    const width = PAD * 2 + (tiers.length - 1) * COL_GAP + W

    const placed = new Map<string, { x: number; y: number; cx: number; cy: number; accent: Accent }>()
    tiers.forEach((t, ti) => {
      const nodes = byTier.get(t)!
      const totalH = nodes.length * H + (nodes.length - 1) * ROW_GAP
      const startY = (height - totalH) / 2
      const x = PAD + ti * COL_GAP
      nodes.forEach((node, ri) => {
        const y = startY + ri * (H + ROW_GAP)
        placed.set(node.id, { x, y, cx: x + W / 2, cy: y + H / 2, accent: node.accent })
      })
    })

    const edgePaths = arch.edges
      .map((e, i) => {
        const a = placed.get(e.from)
        const b = placed.get(e.to)
        if (!a || !b) return null
        const x1 = a.x + W
        const y1 = a.cy
        const x2 = b.x
        const y2 = b.cy
        const mx = (x1 + x2) / 2
        const d = `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`
        const len = Math.hypot(x2 - x1, y2 - y1)
        return { id: `${e.from}-${e.to}-${i}`, d, color: COLORS[b.accent].glow, dur: Math.max(1.4, len / 90) }
      })
      .filter(Boolean) as { id: string; d: string; color: string; dur: number }[]

    return { width, height, placed, edgePaths }
  }, [arch])

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      style={{ maxWidth: width, display: 'block' }}
      role="img"
      aria-label="프로젝트 아키텍처 다이어그램"
    >
      {/* edges + flowing pulses */}
      {edgePaths.map((e) => (
        <g key={e.id}>
          <path d={e.d} fill="none" stroke={e.color} strokeWidth={1.4} opacity={0.4} />
          <circle r={2.8} fill={e.color}>
            <animateMotion dur={`${e.dur}s`} repeatCount="indefinite" path={e.d} />
          </circle>
          <circle r={2.8} fill={e.color} opacity={0.5}>
            <animateMotion dur={`${e.dur}s`} begin={`${e.dur / 2}s`} repeatCount="indefinite" path={e.d} />
          </circle>
        </g>
      ))}

      {/* node boxes */}
      {arch.nodes.map((node) => {
        const p = placed.get(node.id)!
        const c = COLORS[node.accent]
        return (
          <g key={node.id}>
            <rect
              x={p.x}
              y={p.y}
              width={W}
              height={H}
              rx={8}
              fill={c.fill}
              stroke={c.border}
              strokeWidth={1.2}
            />
            <text
              x={p.cx}
              y={p.cy + 4}
              textAnchor="middle"
              fill={c.text}
              fontSize={12}
              fontFamily="'JetBrains Mono', monospace"
            >
              {node.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
