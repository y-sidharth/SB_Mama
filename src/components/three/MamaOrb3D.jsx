import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, Float, Environment } from '@react-three/drei'

function OrbMesh({ hue = 32, stress = 0.5, speaking = false, phase = null }) {
  const ref = useRef()
  const breathRef = useRef(0)

  useFrame((_, delta) => {
    if (!ref.current) return
    breathRef.current += delta * (speaking ? 2.2 : 0.8)
    const base =
      phase === 'in' ? 1.15 : phase === 'out' ? 0.85 : phase === 'hold' ? 1.12 : 1
    const breathe = Math.sin(breathRef.current) * 0.06 + base
    ref.current.scale.setScalar(breathe)
    ref.current.rotation.y += delta * 0.15
  })

  const color = `hsl(${hue}, 85%, 62%)`
  const emissive = `hsl(${hue}, 90%, 45%)`

  return (
    <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.35}>
      <mesh ref={ref}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={0.35 + stress * 0.25}
          roughness={0.25}
          metalness={0.1}
          distort={0.28 + stress * 0.12}
          speed={speaking ? 3.5 : 1.8}
        />
      </mesh>
      <pointLight position={[2, 2, 2]} intensity={1.2} color="#FFF5E6" />
      <pointLight position={[-2, -1, 1]} intensity={0.6} color={color} />
    </Float>
  )
}

export default function MamaOrb3D({
  size = 220,
  hue = 32,
  stress = 0.4,
  speaking = false,
  phase = null,
  className = '',
}) {
  return (
    <div className={className} style={{ width: size, height: size }}>
      <Canvas
        camera={{ position: [0, 0, 3.2], fov: 42 }}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.55} />
          <Environment preset="sunset" />
          <OrbMesh hue={hue} stress={stress} speaking={speaking} phase={phase} />
        </Suspense>
      </Canvas>
    </div>
  )
}
