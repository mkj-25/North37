'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Lantern() {
  const lanternRef = useRef<THREE.Group>(null);
  const glowRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (lanternRef.current) {
      lanternRef.current.rotation.z = Math.sin(t * 0.7) * 0.1;
      lanternRef.current.position.y = -0.5 + Math.sin(t * 0.4) * 0.06;
    }
    if (glowRef.current) {
      glowRef.current.intensity = 1.2 + Math.sin(t * 3.1) * 0.4;
    }
  });

  const goldMat  = new THREE.MeshStandardMaterial({ color: '#C49A10', roughness: 0.4, metalness: 0.6 });
  const glassMat = new THREE.MeshStandardMaterial({ color: '#FFF3A0', transparent: true, opacity: 0.6, emissive: '#FFD700', emissiveIntensity: 0.4 });
  const darkMat  = new THREE.MeshStandardMaterial({ color: '#1A1208', roughness: 0.8 });

  return (
    <group ref={lanternRef} position={[3.5, 1.5, 0]}>
      {/* Hanging wire */}
      <mesh position={[0, 0.6, 0]} material={darkMat}>
        <cylinderGeometry args={[0.01, 0.01, 0.6, 6]} />
      </mesh>

      {/* Top cap */}
      <mesh position={[0, 0.28, 0]} material={goldMat}>
        <cylinderGeometry args={[0.18, 0.14, 0.1, 8]} />
      </mesh>

      {/* Lantern body */}
      <mesh position={[0, 0, 0]} material={glassMat}>
        <cylinderGeometry args={[0.12, 0.14, 0.5, 8]} />
      </mesh>

      {/* Bottom cap */}
      <mesh position={[0, -0.3, 0]} material={goldMat}>
        <cylinderGeometry args={[0.14, 0.08, 0.1, 8]} />
      </mesh>

      {/* Glow light */}
      <pointLight ref={glowRef} color="#FFD770" intensity={1.5} distance={4} />
    </group>
  );
}
