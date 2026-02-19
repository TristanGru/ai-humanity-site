"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const NODE_COUNT = 120;
const CONNECT_DIST = 2.2;
const MAX_LINES = 400;

export default function NeuralLinks() {
  const linesRef = useRef<THREE.LineSegments>(null!);
  const timeRef = useRef(0);

  const { nodePositions, geometry } = useMemo(() => {
    // Generate a subset of node positions for connection lines
    const nodePos = new Float32Array(NODE_COUNT * 3);
    for (let i = 0; i < NODE_COUNT; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.5 + Math.random() * 4;
      nodePos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      nodePos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      nodePos[i * 3 + 2] = r * Math.cos(phi);
    }

    // Pre-compute connections (static topology, positions will animate)
    const linePositions: number[] = [];
    let lineCount = 0;

    for (let i = 0; i < NODE_COUNT && lineCount < MAX_LINES; i++) {
      for (let j = i + 1; j < NODE_COUNT && lineCount < MAX_LINES; j++) {
        const dx = nodePos[i * 3] - nodePos[j * 3];
        const dy = nodePos[i * 3 + 1] - nodePos[j * 3 + 1];
        const dz = nodePos[i * 3 + 2] - nodePos[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < CONNECT_DIST) {
          linePositions.push(
            nodePos[i * 3], nodePos[i * 3 + 1], nodePos[i * 3 + 2],
            nodePos[j * 3], nodePos[j * 3 + 1], nodePos[j * 3 + 2]
          );
          lineCount++;
        }
      }
    }

    // Pad to MAX_LINES * 2 vertices if under limit
    while (linePositions.length < MAX_LINES * 6) {
      linePositions.push(0, 0, 0, 0, 0, 0);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      "position",
      new THREE.BufferAttribute(new Float32Array(linePositions), 3)
    );

    return { nodePositions: nodePos, geometry: geo, staticLineCount: lineCount };
  }, []);

  useFrame((_, delta) => {
    timeRef.current += delta * 0.2;
    const t = timeRef.current;

    const positions = geometry.attributes.position as THREE.BufferAttribute;
    let lineIdx = 0;

    for (let i = 0; i < NODE_COUNT && lineIdx < MAX_LINES; i++) {
      const ox = nodePositions[i * 3];
      const oy = nodePositions[i * 3 + 1];
      const oz = nodePositions[i * 3 + 2];

      // Same drift animation as particles
      const freq = 0.4 + (i % 5) * 0.12;
      const amp = 0.06;
      const px = ox + Math.sin(t * freq + ox) * amp;
      const py = oy + Math.cos(t * freq * 0.7 + oy) * amp;
      const pz = oz + Math.sin(t * freq * 0.5 + oz) * amp;

      for (let j = i + 1; j < NODE_COUNT && lineIdx < MAX_LINES; j++) {
        const ox2 = nodePositions[j * 3];
        const oy2 = nodePositions[j * 3 + 1];
        const oz2 = nodePositions[j * 3 + 2];

        const freq2 = 0.4 + (j % 5) * 0.12;
        const px2 = ox2 + Math.sin(t * freq2 + ox2) * amp;
        const py2 = oy2 + Math.cos(t * freq2 * 0.7 + oy2) * amp;
        const pz2 = oz2 + Math.sin(t * freq2 * 0.5 + oz2) * amp;

        const dx = px - px2;
        const dy = py - py2;
        const dz = pz - pz2;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < CONNECT_DIST) {
          positions.setXYZ(lineIdx * 2, px, py, pz);
          positions.setXYZ(lineIdx * 2 + 1, px2, py2, pz2);
          lineIdx++;
        }
      }
    }

    positions.needsUpdate = true;
  });

  return (
    <lineSegments ref={linesRef} geometry={geometry}>
      <lineBasicMaterial
        color="#6366f1"
        transparent
        opacity={0.18}
        depthWrite={false}
      />
    </lineSegments>
  );
}
