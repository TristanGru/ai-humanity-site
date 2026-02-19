"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => (
    <div
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(ellipse at 50% 60%, #1e1b4b 0%, #0a0a0f 70%)",
      }}
      aria-hidden="true"
    />
  ),
});

interface HeroWrapperProps {
  particleCount?: number;
}

export default function HeroWrapper({ particleCount = 3000 }: HeroWrapperProps) {
  return (
    <Suspense
      fallback={
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 60%, #1e1b4b 0%, #0a0a0f 70%)",
          }}
        />
      }
    >
      <HeroScene particleCount={particleCount} />
    </Suspense>
  );
}
