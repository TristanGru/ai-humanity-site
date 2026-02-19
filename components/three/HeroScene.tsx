"use client";

import { useRef, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdaptiveDpr } from "@react-three/drei";
import * as THREE from "three";
import ParticleField from "./ParticleField";
import NeuralLinks from "./NeuralLinks";
import CentralForm from "./CentralForm";
import PostProcessing from "./PostProcessing";

// Camera rig that follows mouse with smooth lerp
function CameraRig() {
  const { camera, gl } = useThree();
  const targetRef = useRef(new THREE.Vector3(0, 0, 5));
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = gl.domElement;
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    canvas.addEventListener("mousemove", handleMouseMove);
    return () => canvas.removeEventListener("mousemove", handleMouseMove);
  }, [gl]);

  useFrame((_, delta) => {
    targetRef.current.set(
      mouseRef.current.x * 0.6,
      mouseRef.current.y * 0.4,
      5
    );
    camera.position.lerp(targetRef.current, delta * 1.5);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

// Ambient environment lighting
function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.5} color="#ffffff" />
      <pointLight position={[-3, 3, -3]} intensity={1} color="#8b5cf6" />
      <pointLight position={[3, -3, 3]} intensity={0.8} color="#22d3ee" />
    </>
  );
}

interface HeroSceneProps {
  particleCount?: number;
}

export default function HeroScene({ particleCount = 3000 }: HeroSceneProps) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 5], fov: 60, near: 0.1, far: 100 }}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.2,
      }}
      style={{ position: "absolute", inset: 0 }}
      aria-hidden="true"
    >
      <AdaptiveDpr pixelated />
      <CameraRig />
      <SceneLighting />
      <ParticleField count={particleCount} />
      <NeuralLinks />
      <CentralForm />
      <PostProcessing />
    </Canvas>
  );
}
