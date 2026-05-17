'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function TruckScene() {
  const truckRef = useRef<THREE.Group>(null);
  const wheel1Ref = useRef<THREE.Mesh>(null);
  const wheel2Ref = useRef<THREE.Mesh>(null);
  const wheel3Ref = useRef<THREE.Mesh>(null);
  const wheel4Ref = useRef<THREE.Mesh>(null);
  const light1Ref = useRef<THREE.PointLight>(null);
  const light2Ref = useRef<THREE.PointLight>(null);

  const [arrived, setArrived] = useState(false);
  const startX = 9;

  useFrame((state) => {
    if (!truckRef.current) return;
    const t = state.clock.getElapsedTime();

    // Entry animation: slide from right
    const entryDuration = 2.5;
    if (t < entryDuration) {
      const progress = t / entryDuration;
      const eased = 1 - Math.pow(1 - progress, 4);
      truckRef.current.position.x = startX * (1 - eased);

      // Wheel spin during entry
      const wheelRotation = -eased * Math.PI * 6;
      if (wheel1Ref.current) wheel1Ref.current.rotation.x = wheelRotation;
      if (wheel2Ref.current) wheel2Ref.current.rotation.x = wheelRotation;
      if (wheel3Ref.current) wheel3Ref.current.rotation.x = wheelRotation;
      if (wheel4Ref.current) wheel4Ref.current.rotation.x = wheelRotation;
    } else {
      if (!arrived) setArrived(true);
      truckRef.current.position.x = 0;

      // Idle bob animation
      truckRef.current.position.y = Math.sin(t * 0.9) * 0.055;
      truckRef.current.rotation.y = Math.sin(t * 0.45) * 0.025;

      // Headlight pulse
      const pulse = 0.85 + Math.sin(t * 2.5) * 0.45;
      if (light1Ref.current) light1Ref.current.intensity = pulse;
      if (light2Ref.current) light2Ref.current.intensity = pulse;
    }
  });

  const mustard     = new THREE.MeshStandardMaterial({ color: '#E8B923', roughness: 0.5, metalness: 0.1 });
  const mustardDark = new THREE.MeshStandardMaterial({ color: '#C49A10', roughness: 0.6, metalness: 0.1 });
  const darkBrown   = new THREE.MeshStandardMaterial({ color: '#1A1208', roughness: 0.8, metalness: 0.05 });
  const darkGlass   = new THREE.MeshStandardMaterial({ color: '#0E1820', roughness: 0.1, metalness: 0.3, transparent: true, opacity: 0.85 });
  const rusticRed   = new THREE.MeshStandardMaterial({ color: '#C0392B', roughness: 0.7, metalness: 0 });
  const wheelMat    = new THREE.MeshStandardMaterial({ color: '#111111', roughness: 0.9, metalness: 0.1 });
  const hubMat      = new THREE.MeshStandardMaterial({ color: '#C49A10', roughness: 0.5, metalness: 0.3 });
  const white       = new THREE.MeshStandardMaterial({ color: '#FFF9E0', roughness: 0.5, emissive: '#FFFACD', emissiveIntensity: 0.3 });

  return (
    <group ref={truckRef} position={[startX, 0, 0]}>
      {/* ── Cargo Body ── */}
      <mesh position={[-1.0, 0.35, 0]} material={mustard}>
        <boxGeometry args={[3.2, 1.7, 1.6]} />
      </mesh>

      {/* ── Cargo Body top (slightly darker) ── */}
      <mesh position={[-1.0, 1.27, 0]} material={mustardDark}>
        <boxGeometry args={[3.2, 0.14, 1.6]} />
      </mesh>

      {/* ── Decorative red stripe on cargo body ── */}
      <mesh position={[-1.0, -0.28, 0.81]} material={rusticRed}>
        <boxGeometry args={[3.2, 0.14, 0.02]} />
      </mesh>
      <mesh position={[-1.0, -0.28, -0.81]} material={rusticRed}>
        <boxGeometry args={[3.2, 0.14, 0.02]} />
      </mesh>

      {/* ── Cab ── */}
      <mesh position={[1.05, 0.2, 0]} material={mustard}>
        <boxGeometry args={[1.3, 1.4, 1.55]} />
      </mesh>

      {/* ── Cab windshield ── */}
      <mesh position={[1.68, 0.3, 0]} material={darkGlass}>
        <boxGeometry args={[0.05, 0.85, 1.2]} />
      </mesh>

      {/* ── Cab side window ── */}
      <mesh position={[1.0, 0.38, 0.79]} material={darkGlass}>
        <boxGeometry args={[0.7, 0.55, 0.05]} />
      </mesh>
      <mesh position={[1.0, 0.38, -0.79]} material={darkGlass}>
        <boxGeometry args={[0.7, 0.55, 0.05]} />
      </mesh>

      {/* ── Roof rack ── */}
      <mesh position={[-1.0, 1.25, 0]} material={darkBrown}>
        <boxGeometry args={[3.3, 0.08, 0.25]} />
      </mesh>

      {/* ── Front grill ── */}
      <mesh position={[1.74, 0.1, 0]} material={darkBrown}>
        <boxGeometry args={[0.08, 0.9, 1.4]} />
      </mesh>
      {/* Gold grill strip */}
      <mesh position={[1.75, 0.1, 0]} material={mustardDark}>
        <boxGeometry args={[0.06, 0.07, 1.42]} />
      </mesh>

      {/* ── Headlights ── */}
      <mesh position={[1.76, 0.25, 0.5]} material={white}>
        <sphereGeometry args={[0.12, 12, 12]} />
      </mesh>
      <mesh position={[1.76, 0.25, -0.5]} material={white}>
        <sphereGeometry args={[0.12, 12, 12]} />
      </mesh>

      {/* Headlight point lights */}
      <pointLight ref={light1Ref} position={[2.2, 0.25, 0.5]} color="#FFF9E0" intensity={1.2} distance={5} />
      <pointLight ref={light2Ref} position={[2.2, 0.25, -0.5]} color="#FFF9E0" intensity={1.2} distance={5} />

      {/* ── Bumper ── */}
      <mesh position={[1.82, -0.45, 0]} material={darkBrown}>
        <boxGeometry args={[0.1, 0.22, 1.55]} />
      </mesh>

      {/* ── Chassis underside ── */}
      <mesh position={[-0.2, -0.6, 0]} material={darkBrown}>
        <boxGeometry args={[4.5, 0.15, 1.2]} />
      </mesh>

      {/* ── Wheels (4 total) ── */}
      <mesh ref={wheel1Ref} position={[-1.5, -0.75, 0.88]} rotation={[0, 0, Math.PI / 2]} material={wheelMat}>
        <cylinderGeometry args={[0.42, 0.42, 0.22, 18]} />
      </mesh>
      <mesh position={[-1.5, -0.75, 0.88]} rotation={[0, 0, Math.PI / 2]} material={hubMat}>
        <cylinderGeometry args={[0.14, 0.14, 0.24, 10]} />
      </mesh>

      <mesh ref={wheel2Ref} position={[-1.5, -0.75, -0.88]} rotation={[0, 0, Math.PI / 2]} material={wheelMat}>
        <cylinderGeometry args={[0.42, 0.42, 0.22, 18]} />
      </mesh>
      <mesh position={[-1.5, -0.75, -0.88]} rotation={[0, 0, Math.PI / 2]} material={hubMat}>
        <cylinderGeometry args={[0.14, 0.14, 0.24, 10]} />
      </mesh>

      <mesh ref={wheel3Ref} position={[0.8, -0.75, 0.88]} rotation={[0, 0, Math.PI / 2]} material={wheelMat}>
        <cylinderGeometry args={[0.42, 0.42, 0.22, 18]} />
      </mesh>
      <mesh position={[0.8, -0.75, 0.88]} rotation={[0, 0, Math.PI / 2]} material={hubMat}>
        <cylinderGeometry args={[0.14, 0.14, 0.24, 10]} />
      </mesh>

      <mesh ref={wheel4Ref} position={[0.8, -0.75, -0.88]} rotation={[0, 0, Math.PI / 2]} material={wheelMat}>
        <cylinderGeometry args={[0.42, 0.42, 0.22, 18]} />
      </mesh>
      <mesh position={[0.8, -0.75, -0.88]} rotation={[0, 0, Math.PI / 2]} material={hubMat}>
        <cylinderGeometry args={[0.14, 0.14, 0.24, 10]} />
      </mesh>

      {/* ── Ground shadow plane ── */}
      <mesh position={[0, -1.0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[8, 4]} />
        <meshStandardMaterial color="#0E0C09" transparent opacity={0.0} />
      </mesh>
    </group>
  );
}
