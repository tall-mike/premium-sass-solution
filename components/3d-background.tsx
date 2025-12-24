"use client";

import { useRef, useEffect, useState } from "react";
import type * as THREE from "three";

let Canvas: any = null;
let useFrame: any = null;
let Sphere: any = null;
let MeshDistortMaterial: any = null;

// Lazy load Three.js modules only in browser
if (typeof window !== "undefined") {
  import("@react-three/fiber").then((mod) => {
    Canvas = mod.Canvas;
    useFrame = mod.useFrame;
  });
  import("@react-three/drei").then((mod) => {
    Sphere = mod.Sphere;
    MeshDistortMaterial = mod.MeshDistortMaterial;
  });
}

function AnimatedSphere() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state: any) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  if (!Sphere || !MeshDistortMaterial) return null;

  return (
    <Sphere ref={meshRef} args={[1, 100, 200]} scale={2.5}>
      <MeshDistortMaterial
        color='#D4AF37'
        attach='material'
        distort={0.4}
        speed={2}
        roughness={0.2}
        metalness={0.8}
      />
    </Sphere>
  );
}

export function ThreeDBackground() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !Canvas) return null;

  return (
    <div className='absolute inset-0 -z-10 opacity-30'>
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color='#D4AF37' />
        <AnimatedSphere />
      </Canvas>
    </div>
  );
}
