import { Suspense, useEffect, useRef, type ReactNode } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float, MeshDistortMaterial } from "@react-three/drei"
import type { Group, Mesh } from "three"

/* Markaziy buralayotgan sfera (yashil) */
function DistortBlob() {
  const ref = useRef<Mesh>(null)
  useFrame((state) => {
    const m = ref.current
    if (!m) return
    m.rotation.x = state.clock.elapsedTime * 0.1
    m.rotation.y = state.clock.elapsedTime * 0.15
  })
  return (
    <Float speed={1.5} rotationIntensity={0.8} floatIntensity={1.4}>
      <mesh ref={ref} position={[3.2, 1.3, -1.6]} scale={1.5}>
        <icosahedronGeometry args={[1, 14]} />
        <MeshDistortMaterial
          color="#22c55e"
          emissive="#047857"
          emissiveIntensity={0.4}
          roughness={0.1}
          metalness={0.55}
          distort={0.45}
          speed={1.8}
          transparent
          opacity={0.95}
        />
      </mesh>
    </Float>
  )
}

/* Atrofdagi suzuvchi geometrik shakllar (yashil/teal) */
function Shapes() {
  return (
    <>
      <Float speed={2.2} rotationIntensity={1.5} floatIntensity={2}>
        <mesh position={[-3.2, 1.4, -1]} scale={0.55}>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#14b8a6" roughness={0.3} metalness={0.5} />
        </mesh>
      </Float>
      <Float speed={1.8} rotationIntensity={1.2} floatIntensity={1.6}>
        <mesh position={[-2, -1.7, 0.5]} scale={0.4}>
          <torusGeometry args={[1, 0.4, 16, 64]} />
          <meshStandardMaterial color="#4ade80" roughness={0.2} metalness={0.6} />
        </mesh>
      </Float>
      <Float speed={2.6} rotationIntensity={2} floatIntensity={2.4}>
        <mesh position={[3.6, -1.5, -1]} scale={0.42}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#34d399" roughness={0.3} metalness={0.5} />
        </mesh>
      </Float>
      <Float speed={2} rotationIntensity={1.6} floatIntensity={1.8}>
        <mesh position={[0.6, 2.1, -2]} scale={0.32}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#2dd4bf" roughness={0.3} metalness={0.5} />
        </mesh>
      </Float>
    </>
  )
}

/* Sichqoncha bo'yicha yengil parallaks aylanish */
function Rig({ children }: { children: ReactNode }) {
  const ref = useRef<Group>(null)
  const target = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      target.current.x = (e.clientX / window.innerWidth) * 2 - 1
      target.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener("pointermove", onMove)
    return () => window.removeEventListener("pointermove", onMove)
  }, [])

  useFrame(() => {
    const g = ref.current
    if (!g) return
    g.rotation.y += (target.current.x * 0.3 - g.rotation.y) * 0.04
    g.rotation.x += (-target.current.y * 0.2 - g.rotation.x) * 0.04
  })

  return <group ref={ref}>{children}</group>
}

export function HeroScene() {
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

  return (
    <Canvas
      frameloop={reduced ? "demand" : "always"}
      dpr={[1, 1.8]}
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 5, 5]} intensity={1.4} />
      <pointLight position={[-6, -2, 3]} color="#4ade80" intensity={3} />
      <pointLight position={[5, -3, -2]} color="#22c55e" intensity={2.5} />
      <Suspense fallback={null}>
        <Rig>
          <DistortBlob />
          <Shapes />
        </Rig>
      </Suspense>
    </Canvas>
  )
}
