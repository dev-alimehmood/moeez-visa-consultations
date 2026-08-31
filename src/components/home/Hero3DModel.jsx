import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Float, Trail, Sphere } from '@react-three/drei'
import * as THREE from 'three'
import { EffectComposer, Bloom } from '@react-three/postprocessing'

// Generates points on a sphere using the Fibonacci lattice
function getSpherePoints(count, radius) {
  const points = []
  const phi = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const theta = phi * i
    const x = Math.cos(theta) * r
    const z = Math.sin(theta) * r
    points.push(x * radius, y * radius, z * radius)
  }
  return new Float32Array(points)
}

function ParticleGlobe({ radius = 1.6 }) {
  const pointsRef = useRef()
  const particles = useMemo(() => getSpherePoints(1200, radius), [radius])

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.1
    }
  })

  return (
    <group ref={pointsRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particles.length / 3}
            array={particles}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial 
          size={0.025} 
          color="#c6a87c" 
          transparent 
          opacity={0.8}
          sizeAttenuation={true} 
        />
      </points>
      <Sphere args={[radius - 0.02, 32, 32]}>
        <meshBasicMaterial color="#050914" transparent opacity={0.9} />
      </Sphere>
    </group>
  )
}

function Flight({ radius, speed, rotation, color = "#ffffff" }) {
  const groupRef = useRef()
  const planeRef = useRef()

  // Determine if we need to flip the plane so it flies forward based on speed direction
  const isReverse = speed < 0
  const yRotation = isReverse ? Math.PI : 0

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * speed
    }
    // Realistic banking into the turn (roll) and subtle pitch
    if (planeRef.current) {
      // Bank angle depends on speed. If reversed, flip the bank direction.
      const bankAngle = Math.abs(speed) * 1.5 * (isReverse ? -1 : 1)
      planeRef.current.rotation.z = bankAngle
      planeRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 1.5 + radius) * 0.1
    }
  })

  return (
    <group rotation={rotation}>
      <group ref={groupRef}>
        <Trail width={0.4} length={8} color={color} attenuation={(t) => t * t}>
          {/* We position the plane at X=radius. By default, positive rotation around Y moves it towards -Z. */}
          <group ref={planeRef} position={[radius, 0, 0]} rotation={[0, yRotation, 0]}>
            {/* Streamlined Fuselage (oriented along Z axis) */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <capsuleGeometry args={[0.025, 0.25, 4, 16]} />
              <meshStandardMaterial color={color} roughness={0.2} metalness={0.6} />
            </mesh>
            {/* Cockpit Window (placed at -Z so it is the "front") */}
            <mesh position={[0, 0.015, -0.08]} rotation={[-Math.PI / 2.2, 0, 0]}>
              <cylinderGeometry args={[0.018, 0.018, 0.04, 16]} />
              <meshStandardMaterial color="#050914" roughness={0.1} metalness={0.9} />
            </mesh>
            {/* Swept Wings */}
            <mesh position={[0, 0, -0.01]}>
              <boxGeometry args={[0.28, 0.006, 0.08]} />
              <meshStandardMaterial color={color} roughness={0.2} metalness={0.6} />
            </mesh>
            {/* Engines under wings */}
            <mesh position={[0.06, -0.015, 0.01]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.01, 0.01, 0.06, 8]} />
              <meshStandardMaterial color="#333" roughness={0.4} />
            </mesh>
            <mesh position={[-0.06, -0.015, 0.01]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.01, 0.01, 0.06, 8]} />
              <meshStandardMaterial color="#333" roughness={0.4} />
            </mesh>
            {/* Vertical Stabilizer (Tail at +Z) */}
            <mesh position={[0, 0.035, 0.12]} rotation={[0.15, 0, 0]}>
              <boxGeometry args={[0.008, 0.08, 0.05]} />
              <meshStandardMaterial color={color} roughness={0.2} metalness={0.6} />
            </mesh>
            {/* Horizontal Stabilizer (Tail at +Z) */}
            <mesh position={[0, 0.005, 0.13]}>
              <boxGeometry args={[0.12, 0.006, 0.04]} />
              <meshStandardMaterial color={color} roughness={0.2} metalness={0.6} />
            </mesh>
          </group>
        </Trail>
        {/* Faint orbit path line */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius, 0.002, 16, 100]} />
          <meshBasicMaterial color={color} transparent opacity={0.05} />
        </mesh>
      </group>
    </group>
  )
}

export default function Hero3DModel() {
  return (
    <div className="relative h-[380px] sm:h-[420px] md:h-[480px] w-full max-w-[560px] cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 1.5, 7.5], fov: 45 }}>
        <fog attach="fog" args={['#050914', 5, 15]} />
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 10, 5]} intensity={2} />
        <directionalLight position={[-10, -5, -5]} intensity={1} color="#c6a87c" />
        
        <Float speed={1.5} rotationIntensity={0.15} floatIntensity={0.3}>
          <ParticleGlobe radius={1.4} />
          {/* Airplanes fly tight to the globe surface so they never leave the frame or get cut off */}
          <Flight radius={1.55} speed={0.8} rotation={[0, 0, 0.2]} color="#ffffff" />
          <Flight radius={1.7} speed={-0.6} rotation={[0, 0, -0.2]} color="#c6a87c" />
          <Flight radius={1.85} speed={0.5} rotation={[Math.PI / 4, 0, 0]} color="#ffffff" />
          <Flight radius={2.0} speed={-0.4} rotation={[-Math.PI / 4, 0, 0]} color="#c6a87c" />
        </Float>

        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          autoRotate 
          autoRotateSpeed={0.5} 
        />

        {/* Cinematic Post-Processing */}
        <EffectComposer disableNormalPass>
          <Bloom 
            luminanceThreshold={0.2} 
            mipmapBlur 
            intensity={1.2} 
            luminanceSmoothing={0.9} 
          />
        </EffectComposer>
      </Canvas>
    </div>
  )
}
