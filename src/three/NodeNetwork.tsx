import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { techConstellation } from '../data/portfolio'

const PALETTE = ['#5dcaa5', '#85b7eb', '#afa9ec']
const RAW = ['#1d9e75', '#378add', '#7f77dd']

// soft round sprite texture so points render as glowing dots, not squares
function makeDotTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const ctx = c.getContext('2d')!
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.25, 'rgba(255,255,255,0.9)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 64, 64)
  const t = new THREE.CanvasTexture(c)
  return t
}

// label pill texture for a tech keyword. `primary` makes it the signature node.
function makeLabelTexture(text: string, color: string, primary = false) {
  const c = document.createElement('canvas')
  const ctx = c.getContext('2d')!
  const fontSize = primary ? 60 : 40
  const font = `${primary ? 700 : 500} ${fontSize}px "JetBrains Mono", monospace`
  ctx.font = font
  const padX = primary ? 40 : 28
  const glow = primary ? 24 : 0
  const w = Math.ceil(ctx.measureText(text).width) + padX * 2 + glow
  const h = (primary ? 104 : 76) + glow
  c.width = w
  c.height = h
  ctx.font = font
  const r = primary ? 22 : 16
  const bx = glow / 2
  const bw = w - glow
  const bh = h - glow
  ctx.beginPath()
  ctx.moveTo(bx + r, bx)
  ctx.arcTo(bx + bw, bx, bx + bw, bx + bh, r)
  ctx.arcTo(bx + bw, bx + bh, bx, bx + bh, r)
  ctx.arcTo(bx, bx + bh, bx, bx, r)
  ctx.arcTo(bx, bx, bx + bw, bx, r)
  ctx.closePath()
  ctx.fillStyle = primary ? 'rgba(8,18,14,0.88)' : 'rgba(8,12,18,0.72)'
  ctx.fill()
  ctx.lineWidth = primary ? 4 : 2
  ctx.strokeStyle = primary ? color : color + '88'
  ctx.stroke()
  ctx.fillStyle = color
  ctx.textBaseline = 'middle'
  if (primary) {
    ctx.shadowColor = color
    ctx.shadowBlur = 18
  }
  ctx.fillText(text, bx + padX, h / 2 + 2)
  const tex = new THREE.CanvasTexture(c)
  tex.minFilter = THREE.LinearFilter
  return { tex, aspect: w / h, primary }
}

function build() {
  const labels = techConstellation
  const N = labels.length
  const positions: THREE.Vector3[] = []
  const R = 13
  // golden-spiral distribution, flattened on Y
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2
    const radius = Math.sqrt(1 - y * y)
    const theta = i * 2.399963
    positions.push(new THREE.Vector3(Math.cos(theta) * radius, y * 0.55, Math.sin(theta) * radius).multiplyScalar(R))
  }

  // pin Node.js front-and-center (and closer → larger) so it reads as the signature tech
  const nodeIdx = labels.indexOf('Node.js')
  if (nodeIdx >= 0) positions[nodeIdx] = new THREE.Vector3(-1.5, -2.2, 9)

  // edges: each node → 2 nearest
  const edges: [number, number][] = []
  const seen = new Set<string>()
  for (let i = 0; i < N; i++) {
    const near = positions
      .map((p, j) => ({ j, d: positions[i].distanceTo(p) }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2)
    for (const { j } of near) {
      const k = i < j ? `${i}-${j}` : `${j}-${i}`
      if (!seen.has(k)) {
        seen.add(k)
        edges.push([i, j])
      }
    }
  }

  const linePositions = new Float32Array(edges.length * 6)
  edges.forEach(([a, b], i) => {
    linePositions.set([positions[a].x, positions[a].y, positions[a].z], i * 6)
    linePositions.set([positions[b].x, positions[b].y, positions[b].z], i * 6 + 3)
  })

  const edgeMeta = edges.map(([a, b]) => ({
    a: positions[a],
    b: positions[b],
    speed: 0.12 + Math.random() * 0.3,
    offset: Math.random(),
    color: RAW[Math.floor(Math.random() * 3)],
  }))
  const pulsePositions = new Float32Array(edges.length * 3)
  const pulseColors = new Float32Array(edges.length * 3)
  edgeMeta.forEach((m, i) => {
    const c = new THREE.Color(m.color)
    pulseColors.set([c.r, c.g, c.b], i * 3)
  })

  return { labels, positions, linePositions, edgeMeta, pulsePositions, pulseColors }
}

export function NodeNetwork({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const group = useRef<THREE.Group>(null!)
  const pulseGeo = useRef<THREE.BufferGeometry>(null!)
  const data = useMemo(build, [])
  const dot = useMemo(makeDotTexture, [])
  const labelTex = useMemo(
    () =>
      data.labels.map((l, i) => {
        const isNode = l === 'Node.js'
        const color = isNode ? '#7ee8c0' : PALETTE[i % 3]
        return makeLabelTexture(l, color, isNode)
      }),
    [data.labels],
  )

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    if (group.current) {
      group.current.rotation.y += delta * 0.012
      group.current.rotation.x += (mouse.current.y * 0.18 - group.current.rotation.x) * 0.03
      group.current.position.x += (mouse.current.x * 1.0 - group.current.position.x) * 0.03
    }
    if (pulseGeo.current) {
      const arr = data.pulsePositions
      data.edgeMeta.forEach((m, i) => {
        const f = (m.offset + t * m.speed) % 1
        arr[i * 3] = m.a.x + (m.b.x - m.a.x) * f
        arr[i * 3 + 1] = m.a.y + (m.b.y - m.a.y) * f
        arr[i * 3 + 2] = m.a.z + (m.b.z - m.a.z) * f
      })
      pulseGeo.current.attributes.position.needsUpdate = true
    }
  })

  return (
    <group ref={group}>
      {/* edges */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={data.linePositions.length / 3}
            array={data.linePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#2a6e5c" transparent opacity={0.18} toneMapped={false} />
      </lineSegments>

      {/* tech keyword labels — Node.js is the signature node */}
      {data.positions.map((p, i) => {
        const primary = labelTex[i].primary
        const h = primary ? 2.9 : 1.5
        const isClaude = data.labels[i] === 'Claude'
        const opacity = primary ? 1 : isClaude ? 0.55 : 0.9
        return (
          <sprite key={i} position={[p.x, p.y, p.z]} scale={[labelTex[i].aspect * h, h, 1]} renderOrder={primary ? 2 : 1}>
            <spriteMaterial map={labelTex[i].tex} transparent depthWrite={false} opacity={opacity} />
          </sprite>
        )
      })}

      {/* flowing round pulses */}
      <points>
        <bufferGeometry ref={pulseGeo}>
          <bufferAttribute
            attach="attributes-position"
            count={data.pulsePositions.length / 3}
            array={data.pulsePositions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={data.pulseColors.length / 3}
            array={data.pulseColors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.5}
          map={dot}
          alphaTest={0.01}
          vertexColors
          transparent
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </points>
    </group>
  )
}
