"use client";

import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";

export default function PostProcessing() {
  return (
    <EffectComposer>
      <Bloom
        luminanceThreshold={0.6}
        luminanceSmoothing={0.9}
        intensity={0.6}
        mipmapBlur
      />
      <Vignette
        offset={0.4}
        darkness={0.6}
      />
    </EffectComposer>
  );
}
