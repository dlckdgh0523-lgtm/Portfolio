import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const CODE: { t: string; c: string }[] = [
  { t: '// 이창호 · 클라우드 기반 Node.js 백엔드 (코드잇 7기)', c: '#6a9955' },
  { t: 'const engineer = {', c: '#c586c0' },
  { t: "  backend:  ['Node.js', 'NestJS', 'Express', 'TS'],", c: '#9cdcfe' },
  { t: "  realtime: ['SSE', 'Redis Pub/Sub', 'BullMQ'],", c: '#9cdcfe' },
  { t: "  data:     ['PostgreSQL', 'pgvector', 'Prisma'],", c: '#9cdcfe' },
  { t: "  infra:    ['Docker', 'AWS EC2·RDS·S3', 'Caddy'],", c: '#9cdcfe' },
  { t: "  shipping: ['진로나침반', '정지은 ABA'],  // 운영 중", c: '#ce9178' },
  { t: '}', c: '#c586c0' },
]

const TERM = [
  '$ ssh ec2-user@jinro.it.kr',
  '$ docker compose ps',
  '  jinro-api    Up   (healthy)',
  '  caddy        Up   :443',
  '$ echo "실서비스 운영 중 🚀"',
]

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function drawScreen(ctx: CanvasRenderingContext2D, w: number, h: number, termCount: number, cursor: boolean) {
  ctx.fillStyle = '#1e1e1e'
  ctx.fillRect(0, 0, w, h)

  // title bar
  ctx.fillStyle = '#323233'
  ctx.fillRect(0, 0, w, 56)
  ;['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => {
    ctx.beginPath()
    ctx.fillStyle = c
    ctx.arc(36 + i * 34, 28, 10, 0, Math.PI * 2)
    ctx.fill()
  })
  ctx.fillStyle = '#cdd3dd'
  ctx.font = '500 24px "JetBrains Mono", monospace'
  ctx.fillText('engineer.ts — 이창호 · Backend', 170, 37)

  // activity bar
  ctx.fillStyle = '#2c2c2d'
  ctx.fillRect(0, 56, 66, h - 56)

  // editor
  const top = 120
  const lh = 50
  ctx.font = '500 28px "JetBrains Mono", monospace'
  CODE.forEach((l, i) => {
    const y = top + i * lh
    ctx.fillStyle = '#5c5c5c'
    ctx.fillText(String(i + 1).padStart(2, ' '), 86, y)
    ctx.fillStyle = l.c
    ctx.fillText(l.t, 150, y)
  })

  // terminal
  const tTop = h - 300
  ctx.fillStyle = '#141414'
  rr(ctx, 30, tTop, w - 60, 280, 10)
  ctx.fill()
  ctx.fillStyle = '#7f8a99'
  ctx.font = '500 20px "JetBrains Mono", monospace'
  ctx.fillText('zsh — ec2', 54, tTop + 38)
  ctx.font = '500 26px "JetBrains Mono", monospace'
  TERM.slice(0, termCount).forEach((l, i) => {
    ctx.fillStyle = l.startsWith('$') ? '#5dcaa5' : '#d4d4d4'
    ctx.fillText(l, 54, tTop + 86 + i * 38)
  })
  if (cursor && termCount >= TERM.length) {
    ctx.fillStyle = '#5dcaa5'
    ctx.fillRect(54, tTop + 86 + TERM.length * 38 - 22, 14, 26)
  }
}

export function Computer({ scroll }: { scroll: React.MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null!)
  const acc = useRef(0)

  const { texture, canvas, ctx } = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1280
    canvas.height = 800
    const ctx = canvas.getContext('2d')!
    const texture = new THREE.CanvasTexture(canvas)
    texture.anisotropy = 16
    texture.minFilter = THREE.LinearFilter
    texture.magFilter = THREE.LinearFilter
    return { texture, canvas, ctx }
  }, [])

  useFrame((state, delta) => {
    if (group.current) {
      const t = state.clock.elapsedTime
      const p = scroll.current
      group.current.position.y = -3.1 + Math.sin(t * 0.6) * 0.07 - p * 36
      group.current.rotation.y = Math.sin(t * 0.22) * 0.05
    }
    acc.current += delta
    const target = Math.min(TERM.length, Math.floor(state.clock.elapsedTime / 0.75))
    const cursor = Math.floor(state.clock.elapsedTime * 1.5) % 2 === 0
    if (acc.current > 0.13) {
      acc.current = 0
      drawScreen(ctx, canvas.width, canvas.height, target, cursor)
      texture.needsUpdate = true
    }
  })

  return (
    <group ref={group} position={[3.7, -3.1, 2]}>
      {/* glow disk */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.7, 0]}>
        <circleGeometry args={[6, 48]} />
        <meshBasicMaterial color="#0d3a2e" transparent opacity={0.45} toneMapped={false} />
      </mesh>

      {/* bezel */}
      <mesh position={[0, 1.2, 0]}>
        <boxGeometry args={[7.5, 4.8, 0.24]} />
        <meshStandardMaterial color="#0b0f15" metalness={0.5} roughness={0.4} />
      </mesh>

      {/* screen */}
      <mesh position={[0, 1.2, 0.13]}>
        <planeGeometry args={[7.05, 4.4]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>

      {/* accent light bar */}
      <mesh position={[0, -1.05, 0.13]}>
        <planeGeometry args={[7.05, 0.05]} />
        <meshBasicMaterial color="#1d9e75" toneMapped={false} />
      </mesh>

      {/* neck + base */}
      <mesh position={[0, -1.15, -0.1]}>
        <boxGeometry args={[0.45, 1.3, 0.45]} />
        <meshStandardMaterial color="#0b0f15" metalness={0.5} roughness={0.45} />
      </mesh>
      <mesh position={[0, -1.8, 0]}>
        <cylinderGeometry args={[1.4, 1.6, 0.2, 32]} />
        <meshStandardMaterial color="#0b0f15" metalness={0.5} roughness={0.45} />
      </mesh>

      {/* keyboard */}
      <mesh position={[0, -1.65, 2.1]} rotation={[-0.08, 0, 0]}>
        <boxGeometry args={[4.8, 0.2, 1.6]} />
        <meshStandardMaterial color="#0b0f15" metalness={0.4} roughness={0.55} />
      </mesh>
      <mesh position={[0, -1.54, 2.1]} rotation={[-0.08, 0, 0]}>
        <planeGeometry args={[4.5, 1.3]} />
        <meshBasicMaterial color="#12202f" toneMapped={false} />
      </mesh>
    </group>
  )
}
