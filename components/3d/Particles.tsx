'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ParticlesProps {
  count?: number;
}

export default function Particles({ count = 200 }: ParticlesProps) {
  const meshRef = useRef<THREE.Points>(null);

  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds: number[] = [];

    for (let i = 0; i < count; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 18;   // x
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;   // y
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;   // z
      speeds.push(0.003 + Math.random() * 0.006);
    }

    return { positions, speeds };
  }, [count]);

  useFrame(() => {
    if (!meshRef.current) return;
    const pos = meshRef.current.geometry.attributes.position.array as Float32Array;

    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] += speeds[i];

      // Reset particle when it drifts too high
      if (pos[i * 3 + 1] > 6) {
        pos[i * 3 + 1] = -6;
        pos[i * 3]     = (Math.random() - 0.5) * 18;
      }
    }

    meshRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#F5CE5A"
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  );
}
