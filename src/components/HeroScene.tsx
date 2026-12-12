import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { MeshDistortMaterial } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { mulberry32 } from '../lib/hooks'

function Particles({ count, reduced }: { count: number; reduced: boolean }) {
  const ref = useRef<THREE.Points>(null)
  const positions = useMemo(() => {
    const rand = mulberry32(42)
    const a = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 3 + rand() * 6
      const t = rand() * Math.PI * 2
      const p = Math.acos(2 * rand() - 1)
      a[i * 3] = r * Math.sin(p) * Math.cos(t)
      a[i * 3 + 1] = r * Math.sin(p) * Math.sin(t)
      a[i * 3 + 2] = r * Math.cos(p)
    }
    return a
  }, [count])
  useFrame((_, d) => {
    if (ref.current && !reduced) ref.current.rotation.y += d * 0.02
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#8fb0ff" transparent opacity={0.85} sizeAttenuation depthWrite={false} />
    </points>
  )
}

function Ring({ radius, tilt, speed, color, reduced }: { radius: number; tilt: [number, number, number]; speed: number; color: string; reduced: boolean }) {
  const group = useRef<THREE.Group>(null)
  const sat = useRef<THREE.Mesh>(null)
  useFrame((s) => {
    if (reduced) return
    if (sat.current) {
      const t = s.clock.elapsedTime * speed
      sat.current.position.set(Math.cos(t) * radius, Math.sin(t) * radius, 0)
    }
  })
  return (
    <group ref={group} rotation={tilt}>
      <mesh>
        <torusGeometry args={[radius, 0.006, 8, 220]} />
        <meshBasicMaterial color={color} transparent opacity={0.45} />
      </mesh>
      <mesh ref={sat} position={[radius, 0, 0]}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  )
}

function Centerpiece({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null)
  const shell = useRef<THREE.Mesh>(null)
  const { viewport } = useThree()
  const wide = viewport.width > 9
  const baseX = wide ? viewport.width * 0.26 : 0
  const baseY = wide ? 0 : viewport.height * 0.24
  const scale = wide ? 1 : 0.5

  useFrame((state, d) => {
    const g = group.current
    if (!g) return
    const tx = reduced ? 0 : state.pointer.x * 0.6
    const ty = reduced ? 0 : -state.pointer.y * 0.4
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, tx, 0.05)
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, ty, 0.05)
    g.position.x = THREE.MathUtils.lerp(g.position.x, baseX, 0.08)
    g.position.y = THREE.MathUtils.lerp(g.position.y, baseY, 0.08)
    if (shell.current && !reduced) {
      shell.current.rotation.y += d * 0.12
      shell.current.rotation.x += d * 0.05
    }
  })

  return (
    <group ref={group} position={[baseX, baseY, 0]} scale={scale}>
      <mesh ref={shell}>
        <icosahedronGeometry args={[1.75, 2]} />
        <meshBasicMaterial color="#4f8cff" wireframe transparent opacity={0.4} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.2, 64, 64]} />
        <MeshDistortMaterial
          color="#6d4bff"
          emissive="#2a1b8f"
          emissiveIntensity={0.9}
          roughness={0.25}
          metalness={0.7}
          distort={reduced ? 0 : 0.28}
          speed={reduced ? 0 : 1.4}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.32, 32, 32]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.06} side={THREE.BackSide} />
      </mesh>
      <Ring radius={2.4} tilt={[1.2, 0.2, 0]} speed={0.6} color="#22d3ee" reduced={reduced} />
      <Ring radius={2.9} tilt={[0.4, 0.9, 0.3]} speed={-0.4} color="#8b5cf6" reduced={reduced} />
      <Ring radius={3.4} tilt={[1.9, -0.5, 0.6]} speed={0.3} color="#3b6bff" reduced={reduced} />
    </group>
  )
}

export default function HeroScene({ onReady, reduced }: { onReady: () => void; reduced: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 7.5], fov: 45 }}
      dpr={[1, 1.75]}
      frameloop={reduced ? 'demand' : 'always'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={onReady}
      aria-hidden="true"
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 3, 4]} intensity={60} color="#4f8cff" />
      <pointLight position={[-5, -2, 3]} intensity={45} color="#8b5cf6" />
      <pointLight position={[0, 4, -4]} intensity={40} color="#22d3ee" />
      <Centerpiece reduced={reduced} />
      <Particles count={1400} reduced={reduced} />
    </Canvas>
  )
}
