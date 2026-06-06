import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'

function Particles() {
  const ref = useRef()
  const count = 48
  const positions = useRef(
    Float32Array.from({ length: count * 3 }, () => (Math.random() - 0.5) * 8)
  )

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.02
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions.current}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#F2B85C" transparent opacity={0.45} />
    </points>
  )
}

export default function CalmParticles({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`}>
      <Canvas camera={{ position: [0, 0, 4] }} gl={{ alpha: true }}>
        <ambientLight intensity={0.4} />
        <Particles />
      </Canvas>
    </div>
  )
}
