'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import TruckScene from '@/components/3d/TruckScene';
import Particles from '@/components/3d/Particles';
import Lantern from '@/components/3d/Lantern';

export default function HeroCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0.5, 6], fov: 55 }}
      style={{ width: '100%', height: '100%' }}
      shadows={false}
    >
      {/* Fog */}
      <fog attach="fog" args={['#0E0C09', 10, 22]} />

      {/* Lighting */}
      <ambientLight intensity={0.35} color="#E8B923" />
      <directionalLight position={[5, 5, 5]} intensity={1.3} color="#F5CE5A" />
      <directionalLight position={[-3, 2, -2]} intensity={0.4} color="#C49A10" />
      <pointLight position={[0, 3, 0]} intensity={0.6} color="#E8B923" distance={10} />

      {/* Truck */}
      <TruckScene />

      {/* Particles */}
      <Particles count={200} />

      {/* Lantern accent */}
      <Lantern />
    </Canvas>
  );
}
