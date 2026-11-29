import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { useReducedMotion } from 'framer-motion';
import { scrollTelemetry } from '../utils/motionConfig';

/**
 * Low-poly crystalline ice monoliths & atmospheric frost particles
 * reacting gently to mouse parallax and scroll depth.
 */
function GlacialCrystals() {
  const groupRef = useRef(null);
  const particlesRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const shards = useMemo(
    () => [
      { pos: [-4.2, 2.1, -3.5], scale: 1.05, speed: 0.14, rot: [0.3, 0.5, 0.2] },
      { pos: [4.5, -1.6, -4.2], scale: 1.3, speed: 0.11, rot: [0.8, 0.2, 0.6] },
      { pos: [-3.4, -2.5, -5.0], scale: 0.85, speed: 0.16, rot: [0.2, 1.1, 0.4] },
      { pos: [3.2, 2.7, -5.5], scale: 0.9, speed: 0.12, rot: [0.6, 0.4, 0.9] },
      { pos: [0.4, 0.2, -6.5], scale: 1.75, speed: 0.08, rot: [0.1, 0.7, 0.3] },
    ],
    []
  );

  const particlePositions = useMemo(() => {
    const count = 90;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 16;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 2] = -2 - Math.random() * 7;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const scrollOffset = scrollTelemetry.progress * 2.2;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mouseRef.current.x * 0.12,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -mouseRef.current.y * 0.08,
        0.04
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        scrollOffset,
        0.06
      );

      groupRef.current.children.forEach((child, idx) => {
        const s = shards[idx];
        if (!s) return;
        child.rotation.x += delta * s.speed * 0.45;
        child.rotation.y += delta * s.speed * 0.65;
        child.position.y = s.pos[1] + Math.sin(t * 0.45 + idx * 1.4) * 0.22;
      });
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.015;
      particlesRef.current.position.y = scrollOffset * 0.45;
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} color="#B8C4CF" />
      <directionalLight position={[6, 8, 5]} intensity={1.1} color="#F0F4F8" />
      <pointLight position={[-6, -4, 2]} intensity={0.65} color="#9BA8B4" />

      <group ref={groupRef}>
        {shards.map((s, i) => (
          <mesh key={i} position={s.pos} rotation={s.rot} scale={s.scale}>
            <octahedronGeometry args={[0.9, 0]} />
            <meshPhysicalMaterial
              color="#9BA8B4"
              roughness={0.28}
              metalness={0.18}
              transmission={0.35}
              transparent
              opacity={0.22}
              wireframe={i % 2 === 1}
            />
          </mesh>
        ))}
      </group>

      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlePositions.length / 3}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.035}
          color="#B8C4CF"
          transparent
          opacity={0.32}
          depthWrite={false}
        />
      </points>
    </>
  );
}

class BgErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

/**
 * Subtle Full-Viewport Spatial Glacial 3D Background + Atmospheric Fog/Grain Layers.
 * Gracefully degrades to lightweight CSS atmosphere on mobile/touch & prefers-reduced-motion.
 */
export default function GlacialBackground() {
  const reducedMotion = useReducedMotion();
  const [enable3D, setEnable3D] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const isTouchOrSmall =
      window.innerWidth < 1024 ||
      window.matchMedia('(pointer: coarse)').matches ||
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0;
    setEnable3D(!isTouchOrSmall && !reducedMotion);

    const onVisibility = () => setTabVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [reducedMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Subtle architectural grid */}
      <div className="igloo-grid-bg absolute inset-0" />
      {/* Soft radial glacial fog */}
      <div className="igloo-fog absolute inset-0" />
      {/* Subtle ambient grain/noise overlay */}
      <div className="igloo-grain absolute inset-0" />

      {/* Desktop-only subtle 3D crystalline background */}
      {enable3D && (
        <div className="absolute inset-0 opacity-65">
          <BgErrorBoundary>
            <Canvas
              camera={{ position: [0, 0, 5.5], fov: 45 }}
              dpr={[1, 1.5]}
              frameloop={tabVisible ? 'always' : 'never'}
              gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
            >
              <GlacialCrystals />
            </Canvas>
          </BgErrorBoundary>
        </div>
      )}
    </div>
  );
}
