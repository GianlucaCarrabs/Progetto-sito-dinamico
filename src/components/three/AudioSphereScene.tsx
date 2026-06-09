import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const COUNT = 3000
const BASE_R = 2.5

function AudioPoints() {
  const ref = useRef<THREE.Points>(null)

  const { geo, original, phases, speeds } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3)
    const phases = new Float32Array(COUNT)
    const speeds = new Float32Array(COUNT)

    for (let i = 0; i < COUNT; i++) {
      // Fibonacci sphere for uniform distribution
      const phi = Math.acos(1 - 2 * (i + 0.5) / COUNT)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      positions[i * 3]     = Math.sin(phi) * Math.cos(theta) * BASE_R
      positions[i * 3 + 1] = Math.cos(phi) * BASE_R
      positions[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * BASE_R
      phases[i] = Math.random() * Math.PI * 2
      speeds[i] = 0.6 + Math.random() * 1.8
    }

    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(positions.slice(), 3))
    return { geo: g, original: positions.slice(), phases, speeds }
  }, [])

  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = clock.elapsedTime
    const pos = ref.current.geometry.attributes.position.array as Float32Array

    for (let i = 0; i < COUNT; i++) {
      const ox = original[i * 3], oy = original[i * 3 + 1], oz = original[i * 3 + 2]
      const r = Math.sqrt(ox * ox + oy * oy + oz * oz)
      const nx = ox / r, ny = oy / r, nz = oz / r
      const wave = Math.sin(phases[i] + t * speeds[i]) * 0.24
      const nr = r + wave
      pos[i * 3]     = nx * nr
      pos[i * 3 + 1] = ny * nr
      pos[i * 3 + 2] = nz * nr
    }
    ref.current.geometry.attributes.position.needsUpdate = true
    ref.current.rotation.y = t * 0.065
    ref.current.rotation.x = t * 0.022
  })

  const mat = useMemo(() => new THREE.PointsMaterial({
    color: '#c8a96e',
    size: 0.055,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
  }), [])

  return <points ref={ref} geometry={geo} material={mat} />
}

function InnerSphere() {
  const ref = useRef<THREE.Points>(null)

  const geo = useMemo(() => {
    const count = 1400
    const r = BASE_R * 0.62
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - 2 * (i + 0.5) / count)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      positions[i * 3]     = Math.sin(phi) * Math.cos(theta) * r
      positions[i * 3 + 1] = Math.cos(phi) * r
      positions[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * r
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return g
  }, [])

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = -clock.elapsedTime * 0.042
      ref.current.rotation.z = clock.elapsedTime * 0.016
    }
  })

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial
        color="#e8c98e" size={0.032} sizeAttenuation
        transparent opacity={0.38} depthWrite={false}
      />
    </points>
  )
}

function OuterGlowRing() {
  const ref = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.x = clock.elapsedTime * 0.08
      ref.current.rotation.z = clock.elapsedTime * 0.05
    }
  })

  return (
    <mesh ref={ref}>
      <torusGeometry args={[BASE_R * 1.12, 0.015, 8, 120]} />
      <meshStandardMaterial
        color="#c8a96e" metalness={0.9} roughness={0.1}
        emissive="#c8a96e" emissiveIntensity={0.4}
        transparent opacity={0.45}
      />
    </mesh>
  )
}

export default function AudioSphereScene() {
  const reduced = useReducedMotion()

  return (
    <Canvas
      camera={{ position: [0, 0, 7.5], fov: 50 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
      style={{ background: 'transparent', width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 4, 6]} intensity={3.5} color="#c8a96e" distance={18} />
      <pointLight position={[-4, -4, 5]} intensity={1.2} color="#ffffff" distance={12} />
      <pointLight position={[0, 0, 7]} intensity={1} color="#e8c98e" distance={10} />

      {!reduced && <AudioPoints />}
      <InnerSphere />
      <OuterGlowRing />
    </Canvas>
  )
}
