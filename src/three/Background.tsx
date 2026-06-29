import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { EffectComposer, Bloom, Vignette, ChromaticAberration, Noise } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import * as THREE from 'three'
import { NodeNetwork } from './NodeNetwork'
import { ParticleField } from './ParticleField'
import { Computer } from './Computer'
import { useScrollProgress } from './useScroll'

function Rig({ scroll, mouse }: { scroll: React.MutableRefObject<number>; mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const { camera } = useThree()
  const target = useRef(new THREE.Vector3())
  useFrame(() => {
    const p = scroll.current
    // Hero: low, looking at the computer on the grid. Scroll: rise up into the network/space.
    const targetZ = 14 - p * 2 + p * 14
    const targetY = -1.2 + p * 10
    const targetX = mouse.current.x * 1.4
    camera.position.x += (targetX - camera.position.x) * 0.05
    camera.position.y += (targetY - camera.position.y) * 0.05
    camera.position.z += (targetZ - camera.position.z) * 0.05
    target.current.set(0, -1.2 + p * 8 + mouse.current.y * 0.6, -2)
    camera.lookAt(target.current)
  })
  return null
}

function GridFloor() {
  // Lightweight line grid (cheap vs. drei's fragment-heavy infinite Grid).
  return (
    <group position={[0, -4.8, 0]}>
      <gridHelper args={[220, 110, '#1d9e75', '#12463a']} />
    </group>
  )
}

export default function Background() {
  const scroll = useScrollProgress()
  const mouse = useRef({ x: 0, y: 0 })
  const [isPortrait, setIsPortrait] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  )

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    const onResize = () => setIsPortrait(window.innerWidth < 768)
    onResize()
    window.addEventListener('mousemove', onMove)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <div className="fixed inset-0 -z-10" aria-hidden="true">
      <Canvas
        camera={{ position: [0, -1.2, 14], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.setClearColor(new THREE.Color('#070b11'), 1)
        }}
      >
        <fog attach="fog" args={['#070b11', 26, 70]} />
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 8, 6]} intensity={1.1} color="#9fc4ff" />
        <pointLight position={[0, 0, 6]} intensity={30} color="#1d9e75" distance={20} />

        <ParticleField count={reduced ? 300 : 900} />
        <GridFloor />
        {!isPortrait && <Computer scroll={scroll} />}
        <group position={[0, 6, -10]}>
          <NodeNetwork mouse={mouse} />
        </group>
        <Rig scroll={scroll} mouse={mouse} />

        <EffectComposer multisampling={4}>
          <Bloom intensity={1.15} luminanceThreshold={0.18} luminanceSmoothing={0.9} mipmapBlur radius={0.65} />
          <ChromaticAberration
            blendFunction={BlendFunction.NORMAL}
            offset={new THREE.Vector2(0.0005, 0.0008)}
            radialModulation={false}
            modulationOffset={0}
          />
          <Noise opacity={0.022} blendFunction={BlendFunction.OVERLAY} />
          <Vignette eskil={false} offset={0.25} darkness={0.92} />
        </EffectComposer>
      </Canvas>
    </div>
  )
}
