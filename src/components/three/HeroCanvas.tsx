import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useReducedMotion } from '../../hooks/useReducedMotion'

function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null)

  const [geo, mat] = useMemo(() => {
    const count = 2400
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 28
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const m = new THREE.PointsMaterial({
      color: '#c8a96e',
      size: 0.04,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
    })
    return [g, m]
  }, [])

  useFrame(({ clock }) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = clock.elapsedTime * 0.012
      pointsRef.current.rotation.x = clock.elapsedTime * 0.004
    }
  })

  return <points ref={pointsRef} geometry={geo} material={mat} />
}

const BAND_POINTS = [
  new THREE.Vector3(-1.88, 0.05, 0),
  new THREE.Vector3(-1.56, 0.82, 0),
  new THREE.Vector3(-0.62, 1.42, 0),
  new THREE.Vector3(0, 1.52, 0),
  new THREE.Vector3(0.62, 1.42, 0),
  new THREE.Vector3(1.56, 0.82, 0),
  new THREE.Vector3(1.88, 0.05, 0),
]

function HeadphoneModel() {
  const groupRef = useRef<THREE.Group>(null)

  const bandGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(BAND_POINTS)
    return new THREE.TubeGeometry(curve, 80, 0.042, 10, false)
  }, [])

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const t = clock.elapsedTime
    groupRef.current.rotation.y = Math.sin(t * 0.28) * 0.14
    groupRef.current.position.y = Math.sin(t * 0.48) * 0.07 - 0.12
  })

  return (
    <group ref={groupRef}>
      {([-1.88, 1.88] as number[]).map((x) => (
        <group key={x} position={[x, 0, 0]}>
          {/* Outer torus ring */}
          <mesh>
            <torusGeometry args={[0.68, 0.11, 24, 64]} />
            <meshStandardMaterial
              color="#c8a96e" metalness={0.95} roughness={0.06}
              emissive="#c8a96e" emissiveIntensity={0.12}
            />
          </mesh>
          {/* Cup body disc */}
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.04]}>
            <cylinderGeometry args={[0.57, 0.57, 0.1, 48]} />
            <meshStandardMaterial color="#111111" metalness={0.5} roughness={0.5} />
          </mesh>
          {/* Central driver circle */}
          <mesh position={[0, 0, 0.1]}>
            <circleGeometry args={[0.2, 32]} />
            <meshStandardMaterial
              color="#c8a96e" metalness={0.9} roughness={0.1}
              emissive="#c8a96e" emissiveIntensity={0.25}
            />
          </mesh>
          {/* Concentric detail rings */}
          <mesh position={[0, 0, 0.11]}>
            <ringGeometry args={[0.28, 0.44, 48]} />
            <meshStandardMaterial color="#c8a96e" metalness={0.8} roughness={0.15} transparent opacity={0.25} />
          </mesh>
        </group>
      ))}
      {/* Headband tube */}
      <mesh geometry={bandGeo}>
        <meshStandardMaterial
          color="#c8a96e" metalness={0.95} roughness={0.06}
          emissive="#c8a96e" emissiveIntensity={0.08}
        />
      </mesh>
    </group>
  )
}

function CameraController() {
  const { camera } = useThree()
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', handler, { passive: true })
    return () => window.removeEventListener('mousemove', handler)
  }, [])

  useFrame(() => {
    camera.position.x += (mouse.current.x * 0.55 - camera.position.x) * 0.028
    camera.position.y += (-mouse.current.y * 0.28 + 0.1 - camera.position.y) * 0.028
    camera.lookAt(0, 0, 0)
  })

  return null
}

export default function HeroCanvas() {
  const reduced = useReducedMotion()

  return (
    <div className="absolute inset-0" style={{ pointerEvents: 'none' }}>
      <Canvas
        camera={{ position: [0, 0.1, 5.6], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[4, 6, 3]} intensity={2.5} color="#c8a96e" />
        <directionalLight position={[-3, -2, 4]} intensity={0.7} color="#ffffff" />
        <pointLight position={[0, 0, 4.5]} intensity={2.2} color="#c8a96e" distance={14} />
        <pointLight position={[0, 2.5, 2]} intensity={0.6} color="#e8c98e" distance={8} />

        {!reduced && <ParticleField />}
        <HeadphoneModel />
        {!reduced && <CameraController />}
      </Canvas>
    </div>
  )
}
