"use client";

import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { createNoise3D } from "simplex-noise";

export default function CentralForm() {
  const meshRef = useRef<THREE.Mesh>(null!);
  const wireRef = useRef<THREE.Mesh>(null!);
  const geometryRef = useRef<THREE.BufferGeometry>(null!);
  const noise3D = useMemo(() => createNoise3D(), []);

  const originalPositions = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(1.2, 5);
    const posAttr = geo.attributes.position as THREE.BufferAttribute;
    const original = new Float32Array(posAttr.array.length);
    original.set(posAttr.array as Float32Array);
    geo.dispose();
    return original;
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(1.2, 5);
    return geo;
  }, []);

  useEffect(() => {
    geometryRef.current = geometry;
  }, [geometry]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const posAttr = geometry.attributes.position as THREE.BufferAttribute;
    const count = posAttr.count;

    for (let i = 0; i < count; i++) {
      const ox = originalPositions[i * 3];
      const oy = originalPositions[i * 3 + 1];
      const oz = originalPositions[i * 3 + 2];

      const len = Math.sqrt(ox * ox + oy * oy + oz * oz);
      const nx = ox / len;
      const ny = oy / len;
      const nz = oz / len;

      // Simplex noise displacement — creates organic "breathing"
      const noiseVal = noise3D(
        ox * 0.6 + t * 0.15,
        oy * 0.6 + t * 0.12,
        oz * 0.6 + t * 0.1
      );
      const displacement = noiseVal * 0.28;

      posAttr.setXYZ(
        i,
        ox + nx * displacement,
        oy + ny * displacement,
        oz + nz * displacement
      );
    }

    posAttr.needsUpdate = true;
    geometry.computeVertexNormals();

    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.12;
      meshRef.current.rotation.x = Math.sin(t * 0.08) * 0.2;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y = t * 0.12;
      wireRef.current.rotation.x = Math.sin(t * 0.08) * 0.2;
    }
  });

  return (
    <group>
      {/* Solid core with emissive glow */}
      <mesh ref={meshRef} geometry={geometry}>
        <meshStandardMaterial
          color="#1e1b4b"
          emissive="#6366f1"
          emissiveIntensity={0.4}
          roughness={0.7}
          metalness={0.3}
          transparent
          opacity={0.85}
        />
      </mesh>
      {/* Wireframe overlay */}
      <mesh ref={wireRef} geometry={geometry}>
        <meshBasicMaterial
          color="#8b5cf6"
          wireframe
          transparent
          opacity={0.4}
        />
      </mesh>
      {/* Point light at center for inner glow */}
      <pointLight color="#6366f1" intensity={3} distance={6} />
    </group>
  );
}
