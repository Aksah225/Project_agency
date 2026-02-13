"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function FloatingSphere({ scale = 1, speed = 1, offset = 0 }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ mouse, clock }) => {
    if (!ref.current) return;

    // Move with mouse + floating oscillation
    ref.current.position.x = mouse.x * 5 + Math.sin(clock.getElapsedTime() * speed + offset) * 2;
    ref.current.position.y = mouse.y * 3 + Math.cos(clock.getElapsedTime() * speed + offset) * 2;

    // Dynamic color change (TypeScript safe)
    const hue = (clock.getElapsedTime() * 50 + offset * 40) % 360;

    const material = ref.current.material;
    if (Array.isArray(material)) {
      // Multi-material mesh
      material.forEach((mat) => {
        if ("color" in mat) (mat as THREE.MeshStandardMaterial).color.setHSL(hue / 360, 0.8, 0.5);
      });
    } else {
      // Single material
      if ("color" in material) (material as THREE.MeshStandardMaterial).color.setHSL(hue / 360, 0.8, 0.5);
    }
  });

  return (
    <mesh ref={ref} scale={scale}>
      <sphereGeometry args={[1, 64, 64]} />
      <meshStandardMaterial metalness={0.6} roughness={0.2} />
    </mesh>
  );
}

export default function Background3DModel() {
  const spheres = [...Array(7)]; // 7 spheres

  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 50 }}
      className="absolute top-0 left-0 w-full h-screen -z-10"
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <Suspense fallback={null}>
        {spheres.map((_, i) => (
          <FloatingSphere
            key={i}
            scale={0.5 + Math.random()}   // random size
            speed={0.5 + Math.random()}   // random float speed
            offset={Math.random() * 10}  // random phase
          />
        ))}
      </Suspense>
    </Canvas>
  );
}
