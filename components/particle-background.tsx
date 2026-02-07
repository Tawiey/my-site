"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTheme } from "next-themes";
import * as THREE from "three";
import type { HeroRole } from "@/lib/hero-roles";

const PARTICLE_COUNT = 220;
const ARC_RADIUS = 3.2;
const SPHERE_SIZE = 0.04;

// Role palettes: 4 colors per role (gradient along arc). Designer: amber/yellow, Builder: blue, Creator: orange/coral
const PALETTE_DESIGNER = [
  new THREE.Color(0xfbbf24),
  new THREE.Color(0xf59e0b),
  new THREE.Color(0xeab308),
  new THREE.Color(0xfacc15),
];
const PALETTE_BUILDER = [
  new THREE.Color(0x3b82f6),
  new THREE.Color(0x2563eb),
  new THREE.Color(0x60a5fa),
  new THREE.Color(0x93c5fd),
];
const PALETTE_CREATOR = [
  new THREE.Color(0xff6b35),
  new THREE.Color(0xff8fab),
  new THREE.Color(0xfb7185),
  new THREE.Color(0xf97316),
];

const ROLE_PALETTES: Record<HeroRole, THREE.Color[]> = {
  designer: PALETTE_DESIGNER,
  builder: PALETTE_BUILDER,
  creator: PALETTE_CREATOR,
};

function fillColorsForRole(colors: Float32Array, role: HeroRole) {
  const palette = ROLE_PALETTES[role];
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const t = i / (PARTICLE_COUNT - 1);
    const c = new THREE.Color();
    if (t < 0.33) c.copy(palette[0]).lerp(palette[1], t / 0.33);
    else if (t < 0.66) c.copy(palette[1]).lerp(palette[2], (t - 0.33) / 0.33);
    else c.copy(palette[2]).lerp(palette[3], (t - 0.66) / 0.34);
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
}

const LERP_SPEED = 2; // ~500ms to converge at 60fps

function ParticleField({
  role,
  reduceMotion,
  opacity,
  blending,
}: {
  role: HeroRole;
  reduceMotion: boolean;
  opacity: number;
  blending: THREE.Blending;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });
  const currentColorsRef = useRef(new Float32Array(PARTICLE_COUNT * 3));
  const targetColorsRef = useRef(new Float32Array(PARTICLE_COUNT * 3));
  const prevRoleRef = useRef<HeroRole>(role);

  const positions = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const t = i / (PARTICLE_COUNT - 1);
      const angle = -Math.PI * 0.25 + t * Math.PI * 1.2;
      const r = ARC_RADIUS + (Math.random() - 0.5) * 1.2;
      const spreadX = (Math.random() - 0.3) * 1.4;
      const spreadY = (Math.random() - 0.5) * 0.8;
      positions[i * 3] = Math.cos(angle) * r + spreadX + 0.6;
      positions[i * 3 + 1] = Math.sin(angle) * r * 0.55 + 0.2 + spreadY;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2;
    }
    return positions;
  }, []);

  useEffect(() => {
    fillColorsForRole(currentColorsRef.current, role);
    fillColorsForRole(targetColorsRef.current, role);
  }, []);

  useEffect(() => {
    fillColorsForRole(targetColorsRef.current, role);
  }, [role]);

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

    const attr = pointsRef.current?.geometry?.attributes?.color as THREE.BufferAttribute | undefined;
    if (!attr) return;
    const current = currentColorsRef.current;
    const target = targetColorsRef.current;
    if (reduceMotion) {
      if (prevRoleRef.current !== role) {
        prevRoleRef.current = role;
        current.set(target);
        attr.needsUpdate = true;
      }
    } else {
      prevRoleRef.current = role;
      for (let i = 0; i < PARTICLE_COUNT * 3; i++) {
        const d = target[i] - current[i];
        current[i] += d * Math.min(delta * LERP_SPEED, 1);
      }
      attr.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
            count={PARTICLE_COUNT}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[currentColorsRef.current, 3]}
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
  role,
  reduceMotion,
}: {
  backgroundColor: string;
  particleOpacity: number;
  particleBlending: THREE.Blending;
  role: HeroRole;
  reduceMotion: boolean;
}) {
  return (
    <>
      <color attach="background" args={[backgroundColor]} />
      <ambientLight intensity={0.4} />
      <pointLight position={[2, 2, 2]} intensity={1} />
      <pointLight position={[-2, -1, 1]} intensity={0.5} color="#ff6b35" />
      <pointLight position={[1, -2, 1]} intensity={0.5} color="#e040fb" />
      <ParticleField
        role={role}
        reduceMotion={reduceMotion}
        opacity={particleOpacity}
        blending={particleBlending}
      />
    </>
  );
}

const DARK_BG = "#000000";
const LIGHT_BG = "#fafafa";

export function ParticleBackground({
  role = "designer",
  reduceMotion = false,
}: {
  role?: HeroRole;
  reduceMotion?: boolean;
}) {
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
          role={role}
          reduceMotion={reduceMotion}
        />
      </Canvas>
    </div>
  );
}
