"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ParticleFieldProps {
  count?: number;
}

export default function ParticleField({ count = 3000 }: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points>(null!);
  const timeRef = useRef(0);

  // Generate positions and colors once
  const { geometry, originalPositions } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const originalPos = new Float32Array(count * 3);

    // Indigo: 0.388, 0.400, 0.945
    // Violet: 0.545, 0.361, 0.961
    // Cyan: 0.133, 0.827, 0.933
    const colorBottom = new THREE.Color("#6366f1");
    const colorMid = new THREE.Color("#8b5cf6");
    const colorTop = new THREE.Color("#22d3ee");

    for (let i = 0; i < count; i++) {
      // Distribute particles in a sphere-ish volume
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.5 + Math.random() * 4;

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      originalPos[i * 3] = x;
      originalPos[i * 3 + 1] = y;
      originalPos[i * 3 + 2] = z;

      // Color based on Y position (normalized -1 to 1 then 0 to 1)
      const t = (y + r) / (r * 2);
      const color = new THREE.Color();
      if (t < 0.5) {
        color.lerpColors(colorBottom, colorMid, t * 2);
      } else {
        color.lerpColors(colorMid, colorTop, (t - 0.5) * 2);
      }
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    return { geometry: geo, originalPositions: originalPos };
  }, [count]);

  useFrame((_, delta) => {
    timeRef.current += delta * 0.3;
    const t = timeRef.current;

    const positions = geometry.attributes.position as THREE.BufferAttribute;

    for (let i = 0; i < count; i++) {
      const ox = originalPositions[i * 3];
      const oy = originalPositions[i * 3 + 1];
      const oz = originalPositions[i * 3 + 2];

      // Sine-wave drift — each particle drifts independently
      const freq = 0.5 + (i % 7) * 0.1;
      const amp = 0.08;
      positions.setXYZ(
        i,
        ox + Math.sin(t * freq + ox) * amp,
        oy + Math.cos(t * freq * 0.7 + oy) * amp,
        oz + Math.sin(t * freq * 0.5 + oz) * amp
      );
    }

    positions.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        vertexColors
        size={0.018}
        sizeAttenuation
        transparent
        opacity={0.75}
        depthWrite={false}
      />
    </points>
  );
}
