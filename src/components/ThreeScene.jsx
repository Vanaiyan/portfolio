import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function FloatingShape({ geometry, position, rotation, speed, color, scale = 1 }) {
  const meshRef = useRef()
  const mouseRef = useRef({ x: 0, y: 0 })

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.elapsedTime * speed

    // Slow rotation
    meshRef.current.rotation.x = rotation[0] + t * 0.3
    meshRef.current.rotation.y = rotation[1] + t * 0.2
    meshRef.current.rotation.z = rotation[2] + t * 0.1

    // Floating bob
    meshRef.current.position.y = position[1] + Math.sin(t) * 0.4

    // Subtle mouse reactivity
    const mx = (state.pointer.x * 0.3)
    const my = (state.pointer.y * 0.3)
    meshRef.current.position.x = position[0] + mx
    meshRef.current.position.z = position[2] + my
  })

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      {geometry}
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.15}
        wireframe
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}

function Scene() {
  const shapes = useMemo(() => [
    {
      geometry: <dodecahedronGeometry args={[1.2, 0]} />,
      position: [-4, 2, -5],
      rotation: [0.5, 0.3, 0],
      speed: 0.4,
      color: '#ad2831',
      scale: 1.2,
    },
    {
      geometry: <icosahedronGeometry args={[1, 0]} />,
      position: [4.5, -1, -8],
      rotation: [0.2, 0.7, 0.1],
      speed: 0.3,
      color: '#800e13',
      scale: 1.5,
    },
    {
      geometry: <torusGeometry args={[1.5, 0.3, 8, 20]} />,
      position: [-3, -3, -6],
      rotation: [1.2, 0, 0.5],
      speed: 0.25,
      color: '#640d14',
      scale: 1,
    },
    {
      geometry: <octahedronGeometry args={[0.9, 0]} />,
      position: [3, 3, -4],
      rotation: [0, 0.5, 0.8],
      speed: 0.5,
      color: '#ad2831',
      scale: 0.8,
    },
    {
      geometry: <dodecahedronGeometry args={[0.7, 0]} />,
      position: [-5, 0, -10],
      rotation: [0.8, 0.2, 0.4],
      speed: 0.35,
      color: '#800e13',
      scale: 1.3,
    },
    {
      geometry: <torusKnotGeometry args={[0.6, 0.2, 50, 8]} />,
      position: [5, 1.5, -7],
      rotation: [0.3, 0.6, 0],
      speed: 0.2,
      color: '#640d14',
      scale: 1.1,
    },
  ], [])

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[0, 0, 5]} intensity={0.5} color="#ad2831" />
      {shapes.map((shape, i) => (
        <FloatingShape key={i} {...shape} />
      ))}
    </>
  )
}

export default function ThreeScene() {
  return (
    <div className="three-canvas-container">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}
