'use client'

/**
 * CyberShield — Cyber Globe
 * Interactive 3D globe with attack visualizations using React Three Fiber.
 * Shows simulated global cyberattack origins and destinations.
 */

import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Sphere, Line, Html } from '@react-three/drei'
import * as THREE from 'three'

/* ── Simulated attack data ─────────────────── */
const ATTACKS = [
  { from: [51.5, -0.1],   to: [40.7, -74.0],  type: 'DDoS',    severity: 'high' },
  { from: [55.7, 37.6],   to: [34.0, -118.2], type: 'Phishing', severity: 'medium' },
  { from: [39.9, 116.3],  to: [48.8, 2.3],    type: 'Malware',  severity: 'critical' },
  { from: [35.6, 139.7],  to: [37.7, -122.4], type: 'RansomW.', severity: 'critical' },
  { from: [-23.5, -46.6], to: [52.5, 13.4],   type: 'Botnet',   severity: 'low' },
  { from: [1.3, 103.8],   to: [41.0, 28.9],   type: 'SQLi',     severity: 'medium' },
  { from: [19.4, -99.1],  to: [43.6, -79.3],  type: 'XSS',      severity: 'low' },
  { from: [28.6, 77.2],   to: [25.0, 55.3],   type: 'APT',      severity: 'critical' },
]

/* ── Convert lat/lng to 3D position ─────────── */
function latLngToVec3(lat, lng, radius = 1.5) {
  const phi   = (90 - lat)  * (Math.PI / 180)
  const theta = (lng + 180) * (Math.PI / 180)
  return new THREE.Vector3(
    -(radius * Math.sin(phi) * Math.cos(theta)),
     (radius * Math.cos(phi)),
     (radius * Math.sin(phi) * Math.sin(theta))
  )
}

/* ── Arc between two globe points ──────────── */
function AttackArc({ from, to, severity, speed = 1 }) {
  const ref       = useRef()
  const progress  = useRef(0)
  const reversed  = useRef(false)

  const start = useMemo(() => latLngToVec3(...from), [from])
  const end   = useMemo(() => latLngToVec3(...to),   [to])

  const color = {
    critical: '#ef4444',
    high:     '#f97316',
    medium:   '#f59e0b',
    low:      '#22d3a7',
  }[severity] ?? '#00d4cc'

  /* Compute arc control point (elevate midpoint) */
  const mid = useMemo(() => {
    const m = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5)
    m.normalize().multiplyScalar(2.2)
    return m
  }, [start, end])

  const curve = useMemo(() =>
    new THREE.QuadraticBezierCurve3(start, mid, end), [start, mid, end])

  const points = useMemo(() => curve.getPoints(60), [curve])

  /* Animate a "head" marker along the arc */
  useFrame(({ clock }) => {
    if (!ref.current) return
    progress.current = (Math.sin(clock.elapsedTime * speed * 0.4) * 0.5 + 0.5)
  })

  return (
    <group>
      <Line
        points={points}
        color={color}
        lineWidth={0.6}
        opacity={0.3}
        transparent
      />
    </group>
  )
}

/* ── Globe geometry ───────────────────────── */
function GlobeCore() {
  const meshRef  = useRef()
  const gridRef  = useRef()

  useFrame(({ clock }) => {
    if (meshRef.current) meshRef.current.rotation.y = clock.elapsedTime * 0.07
    if (gridRef.current) gridRef.current.rotation.y = clock.elapsedTime * 0.07
  })

  /* Dot grid texture via canvas */
  const dotTexture = useMemo(() => {
    const size   = 2048
    const canvas = document.createElement('canvas')
    canvas.width  = size
    canvas.height = size / 2
    const ctx = canvas.getContext('2d')

    ctx.fillStyle = '#080c14'
    ctx.fillRect(0, 0, size, size / 2)

    // Draw latitude/longitude grid dots
    const dotSpacing = 16
    for (let x = 0; x < size; x += dotSpacing) {
      for (let y = 0; y < size / 2; y += dotSpacing) {
        const lng = (x / size) * 360 - 180
        const lat = 90 - (y / (size / 2)) * 180
        const phi = (90 - lat)  * (Math.PI / 180)
        const sinPhi = Math.sin(phi)
        if (sinPhi < 0.08) continue

        ctx.beginPath()
        ctx.arc(x, y, 1.5, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(0,212,204,0.5)'
        ctx.fill()
      }
    }

    return new THREE.CanvasTexture(canvas)
  }, [])

  return (
    <group>
      {/* Core sphere */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[1.5, 64, 64]} />
        <meshStandardMaterial
          map={dotTexture}
          transparent
          opacity={0.9}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* Wireframe grid overlay */}
      <mesh ref={gridRef}>
        <sphereGeometry args={[1.52, 32, 32]} />
        <meshBasicMaterial
          color="#00d4cc"
          wireframe
          transparent
          opacity={0.04}
        />
      </mesh>

      {/* Glow sphere */}
      <mesh>
        <sphereGeometry args={[1.65, 32, 32]} />
        <meshBasicMaterial
          color="#00d4cc"
          transparent
          opacity={0.03}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Atmosphere halo */}
      <mesh>
        <sphereGeometry args={[1.8, 32, 32]} />
        <meshBasicMaterial
          color="#0a0f2a"
          transparent
          opacity={0.15}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Attack arcs */}
      {ATTACKS.map((atk, i) => (
        <AttackArc key={i} {...atk} speed={0.8 + i * 0.1} />
      ))}
    </group>
  )
}

/* ── Floating stats ring ──────────────────── */
function StatsRing() {
  const ringRef = useRef()
  useFrame(({ clock }) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = clock.elapsedTime * 0.1
      ringRef.current.rotation.x = Math.sin(clock.elapsedTime * 0.05) * 0.1
    }
  })

  return (
    <group ref={ringRef}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.2, 0.008, 8, 120]} />
        <meshBasicMaterial color="#00d4cc" transparent opacity={0.3} />
      </mesh>
      <mesh rotation={[Math.PI / 2.5, 0.3, 0]}>
        <torusGeometry args={[2.4, 0.005, 8, 120]} />
        <meshBasicMaterial color="#bf5af2" transparent opacity={0.2} />
      </mesh>
    </group>
  )
}

/* ── Main export ──────────────────────────── */
export default function CyberGlobe({ className = '' }) {
  return (
    <div className={`relative ${className}`} style={{ height: 500 }}>
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-cyber-500/10 blur-[80px]" />
      </div>

      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} color="#ffffff" />
        <pointLight position={[-5, -5, -5]} intensity={0.3} color="#00d4cc" />
        <pointLight position={[0, 8, 0]}    intensity={0.3} color="#bf5af2" />

        <GlobeCore />
        <StatsRing />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={(3 * Math.PI) / 4}
        />
      </Canvas>

      {/* Overlay stats */}
      <div className="absolute top-4 right-4 space-y-2">
        {[
          { label: 'Active Threats', value: '2,847', color: 'text-red-400' },
          { label: 'Blocked Today',  value: '18.4K', color: 'text-green-400' },
          { label: 'Countries',      value: '94',    color: 'text-cyber-400' },
        ].map(({ label, value, color }) => (
          <div key={label} className="glass border border-white/10 rounded-lg px-3 py-2 text-right">
            <div className={`text-lg font-display font-bold ${color}`}>{value}</div>
            <div className="text-xs text-slate-500">{label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
