"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, ContactShadows } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

function ElevatorCabin() {
  const cabin = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!cabin.current) return;
    const t = state.clock.getElapsedTime();
    cabin.current.position.y = Math.sin(t * 0.55) * 1.35;
  });

  return (
    <group ref={cabin} position={[0, 0, 0.05]}>
      <mesh castShadow>
        <boxGeometry args={[1.55, 1.9, 1.4]} />
        <meshStandardMaterial color="#d7dee5" metalness={0.75} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0, 0.71]}>
        <planeGeometry args={[1.2, 1.45]} />
        <meshPhysicalMaterial
          color="#7eb8c4"
          metalness={0.15}
          roughness={0.08}
          transmission={0.55}
          thickness={0.4}
          transparent
          opacity={0.85}
        />
      </mesh>
      <mesh position={[0, 0.82, 0.72]}>
        <boxGeometry args={[1.22, 0.08, 0.04]} />
        <meshStandardMaterial color="#0f6d7a" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, -0.82, 0.72]}>
        <boxGeometry args={[1.22, 0.08, 0.04]} />
        <meshStandardMaterial color="#0f6d7a" metalness={0.9} roughness={0.2} />
      </mesh>
      <pointLight position={[0, 0.2, 0.3]} intensity={0.55} color="#dff4f7" distance={3} />
    </group>
  );
}

function ElevatorShaft() {
  const rails = useMemo(() => [-0.95, 0.95], []);

  return (
    <group>
      {/* Shaft walls */}
      <mesh position={[-1.55, 0, 0]} receiveShadow>
        <boxGeometry args={[0.18, 8.5, 2.2]} />
        <meshStandardMaterial color="#8fa0ad" metalness={0.55} roughness={0.42} />
      </mesh>
      <mesh position={[1.55, 0, 0]} receiveShadow>
        <boxGeometry args={[0.18, 8.5, 2.2]} />
        <meshStandardMaterial color="#8fa0ad" metalness={0.55} roughness={0.42} />
      </mesh>
      <mesh position={[0, 0, -1.05]} receiveShadow>
        <boxGeometry args={[3.28, 8.5, 0.16]} />
        <meshStandardMaterial color="#6f7f8c" metalness={0.45} roughness={0.5} />
      </mesh>

      {/* Floor plates */}
      {[-3, -1, 1, 3].map((y) => (
        <mesh key={y} position={[0, y, 0.02]}>
          <boxGeometry args={[2.9, 0.05, 1.9]} />
          <meshStandardMaterial color="#b7c2cb" metalness={0.65} roughness={0.35} />
        </mesh>
      ))}

      {/* Guide rails */}
      {rails.map((x) => (
        <mesh key={x} position={[x, 0, 0.55]}>
          <boxGeometry args={[0.08, 8.2, 0.08]} />
          <meshStandardMaterial color="#c9a227" metalness={0.95} roughness={0.18} />
        </mesh>
      ))}

      {/* Cable */}
      <mesh position={[0, 2.8, 0.1]}>
        <cylinderGeometry args={[0.025, 0.025, 4.2, 12]} />
        <meshStandardMaterial color="#9aa7b2" metalness={0.9} roughness={0.25} />
      </mesh>

      <ElevatorCabin />
    </group>
  );
}

function SceneContent() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    const x = state.pointer.x * 0.18;
    const y = state.pointer.y * 0.1;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, x, 0.05);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -y * 0.35, 0.05);
  });

  return (
    <>
      <color attach="background" args={["#0d1a22"]} />
      <fog attach="fog" args={["#0d1a22", 8, 18]} />
      <ambientLight intensity={0.45} />
      <directionalLight
        castShadow
        position={[4, 6, 5]}
        intensity={1.35}
        shadow-mapSize={[1024, 1024]}
      />
      <spotLight position={[-3, 5, 4]} intensity={0.8} angle={0.5} penumbra={0.6} color="#9ad4dd" />
      <group ref={group} position={[0, -0.2, 0]} rotation={[0.08, -0.35, 0]}>
        <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.15}>
          <ElevatorShaft />
        </Float>
      </group>
      <ContactShadows position={[0, -3.6, 0]} opacity={0.45} scale={12} blur={2.4} far={8} />
      <Environment preset="city" />
    </>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 h-full w-full">
      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{ position: [3.8, 1.2, 6.2], fov: 38 }}
        gl={{ antialias: true, alpha: false }}
      >
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0d1a22]/80 via-transparent to-[#0d1a22]/35" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#eef2f5] to-transparent" />
    </div>
  );
}
