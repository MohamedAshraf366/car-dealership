'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

interface CarModelProps {
  color?: string;
  spin?: boolean;
}

/**
 * A stylised, procedurally-built car made from primitive geometry.
 *
 * NOTE ON "REAL" CARS
 * --------------------
 * This project has no network access to third-party 3D asset libraries at
 * build time, and licensed manufacturer models (Toyota, BMW, Mercedes, ...)
 * are copyrighted assets that can't be redistributed here. This component
 * is written so it's a drop-in swap: replace its contents with a
 * `useGLTF('/models/your-car.glb')` call (see README "Using real 3D car
 * models") to render a licensed/real scanned model instead, and every
 * other piece (the 360 viewer, lighting rig, controls) will keep working
 * unchanged.
 */
export function CarModel({ color = '#c8ccd1', spin = false }: CarModelProps) {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (spin && group.current) {
      group.current.rotation.y += delta * 0.4;
    }
  });

  const bodyMaterial = (
    <meshPhysicalMaterial color={color} metalness={0.6} roughness={0.25} clearcoat={1} clearcoatRoughness={0.15} />
  );
  const glassMaterial = (
    <meshPhysicalMaterial color="#0a0a0a" metalness={0.2} roughness={0.05} transmission={0.6} transparent opacity={0.85} />
  );
  const trimMaterial = <meshStandardMaterial color="#161616" metalness={0.4} roughness={0.5} />;
  const tireMaterial = <meshStandardMaterial color="#111111" roughness={0.9} />;
  const rimMaterial = <meshStandardMaterial color="#cfcfcf" metalness={0.9} roughness={0.25} />;

  const wheelPositions: [number, number, number][] = [
    [-1.15, -0.32, 1.35],
    [1.15, -0.32, 1.35],
    [-1.15, -0.32, -1.35],
    [1.15, -0.32, -1.35],
  ];

  return (
    <group ref={group} position={[0, 0.55, 0]} dispose={null}>
      {/* Lower body */}
      <RoundedBox args={[2.6, 0.62, 3.2]} radius={0.22} smoothness={4} position={[0, -0.05, 0]} castShadow receiveShadow>
        {bodyMaterial}
      </RoundedBox>

      {/* Cabin */}
      <RoundedBox args={[2.05, 0.55, 1.7]} radius={0.24} smoothness={4} position={[0, 0.48, -0.1]} castShadow receiveShadow>
        {bodyMaterial}
      </RoundedBox>

      {/* Windshield + side glass (simplified as an inset shell) */}
      <RoundedBox args={[1.86, 0.42, 1.56]} radius={0.2} smoothness={4} position={[0, 0.5, -0.1]}>
        {glassMaterial}
      </RoundedBox>

      {/* Front bumper accent */}
      <RoundedBox args={[2.5, 0.22, 0.3]} radius={0.08} position={[0, -0.32, 1.62]} castShadow>
        {trimMaterial}
      </RoundedBox>
      {/* Rear bumper accent */}
      <RoundedBox args={[2.5, 0.22, 0.3]} radius={0.08} position={[0, -0.32, -1.62]} castShadow>
        {trimMaterial}
      </RoundedBox>

      {/* Headlights */}
      {[-0.85, 0.85].map((x) => (
        <mesh key={`head-${x}`} position={[x, -0.08, 1.6]}>
          <boxGeometry args={[0.42, 0.16, 0.06]} />
          <meshStandardMaterial color="#fff7e0" emissive="#ffdca0" emissiveIntensity={1.4} />
        </mesh>
      ))}
      {/* Taillights */}
      {[-0.85, 0.85].map((x) => (
        <mesh key={`tail-${x}`} position={[x, -0.08, -1.6]}>
          <boxGeometry args={[0.42, 0.16, 0.06]} />
          <meshStandardMaterial color="#ff3b30" emissive="#ff3b30" emissiveIntensity={0.9} />
        </mesh>
      ))}

      {/* Side mirrors */}
      {[-1.12, 1.12].map((x) => (
        <mesh key={`mirror-${x}`} position={[x, 0.45, 0.55]}>
          <boxGeometry args={[0.12, 0.12, 0.22]} />
          {trimMaterial}
        </mesh>
      ))}

      {/* Wheels */}
      {wheelPositions.map((pos, i) => (
        <group key={i} position={pos} rotation={[0, 0, Math.PI / 2]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.42, 0.42, 0.28, 24]} />
            {tireMaterial}
          </mesh>
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.24, 0.24, 0.3, 16]} />
            {rimMaterial}
          </mesh>
        </group>
      ))}
    </group>
  );
}
