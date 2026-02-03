"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTheme } from "next-themes";
import * as THREE from "three";

const PARTICLE_COUNT = 220;
const ARC_RADIUS = 3.2;
const SPHERE_SIZE = 0.04;

// Gradient: orange -> pink -> magenta/purple
const COLOR_ORANGE = new THREE.Color(0xff6b35);
const COLOR_PINK = new THREE.Color(0xff8fab);
const COLOR_MAGENTA = new THREE.Color(0xe040fb);
const COLOR_PURPLE = new THREE.Color(0x7c4dff);

function ParticleField({
  opacity,
  blending,
}: {
  opacity: number;
  blending: THREE.Blending;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      targetRef.current = { x: x * 0.15, y: y * 0.15 };
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const g = groupRef.current;
    mouseRef.current.x += (targetRef.current.x - mouseRef.current.x) * delta * 4;
    mouseRef.current.y += (targetRef.current.y - mouseRef.current.y) * delta * 4;
    g.position.x = mouseRef.current.x;
    g.position.y = mouseRef.current.y;
    g.rotation.y = mouseRef.current.x * 0.3;
    g.rotation.x = mouseRef.current.y * 0.2;
  });

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const t = i / (PARTICLE_COUNT - 1);
      const angle = -Math.PI * 0.25 + t * Math.PI * 1.2;
      const r = ARC_RADIUS + (Math.random() - 0.5) * 1.2;
      const spreadX = (Math.random() - 0.3) * 1.4;
      const spreadY = (Math.random() - 0.5) * 0.8;
      positions[i * 3] = Math.cos(angle) * r + spreadX + 0.6;
      positions[i * 3 + 1] = Math.sin(angle) * r * 0.55 + 0.2 + spreadY;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2;
      const c = new THREE.Color();
      if (t < 0.33) c.copy(COLOR_ORANGE).lerp(COLOR_PINK, t / 0.33);
      else if (t < 0.66) c.copy(COLOR_PINK).lerp(COLOR_MAGENTA, (t - 0.33) / 0.33);
      else c.copy(COLOR_MAGENTA).lerp(COLOR_PURPLE, (t - 0.66) / 0.34);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    return { positions, colors };
  }, []);

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
            count={PARTICLE_COUNT}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[colors, 3]}
            count={PARTICLE_COUNT}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={SPHERE_SIZE}
          vertexColors
          transparent
          opacity={opacity}
          sizeAttenuation
          depthWrite={false}
          blending={blending}
        />
      </points>
    </group>
  );
}

function Scene({
  backgroundColor,
  particleOpacity,
  particleBlending,
}: {
  backgroundColor: string;
  particleOpacity: number;
  particleBlending: THREE.Blending;
}) {
  return (
    <>
      <color attach="background" args={[backgroundColor]} />
      <ambientLight intensity={0.4} />
      <pointLight position={[2, 2, 2]} intensity={1} />
      <pointLight position={[-2, -1, 1]} intensity={0.5} color="#ff6b35" />
      <pointLight position={[1, -2, 1]} intensity={0.5} color="#e040fb" />
      <ParticleField opacity={particleOpacity} blending={particleBlending} />
    </>
  );
}

const DARK_BG = "#000000";
const LIGHT_BG = "#fafafa";

export function ParticleBackground() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme !== "light";

  const backgroundColor = isDark ? DARK_BG : LIGHT_BG;
  const particleOpacity = isDark ? 0.85 : 0.82;
  const particleBlending = isDark
    ? THREE.AdditiveBlending
    : THREE.NormalBlending;

  return (
    <div
      className="fixed inset-0 z-0"
      style={{ pointerEvents: "none" }}
      aria-hidden
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true }}
      >
        <Scene
          backgroundColor={backgroundColor}
          particleOpacity={particleOpacity}
          particleBlending={particleBlending}
        />
      </Canvas>
    </div>
  );
}
