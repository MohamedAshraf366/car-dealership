'use client';

import { Suspense, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Html } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { CarModel } from './CarModel';

interface CarViewer3DProps {
  color?: string;
  className?: string;
  /** Slowly spin the car when the user isn't interacting */
  idleSpin?: boolean;
  /** Show the reset/auto-rotate control bar (used in the full 360 modal) */
  showControls?: boolean;
  labels?: {
    resetView: string;
    autoRotate: string;
    instructions: string;
  };
}

function Loader() {
  return (
    <Html center>
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-brand-400 border-t-transparent" />
    </Html>
  );
}

export function CarViewer3D({
  color = '#c8ccd1',
  className = '',
  idleSpin = false,
  showControls = false,
  labels,
}: CarViewer3DProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [autoRotate, setAutoRotate] = useState(idleSpin);

  return (
    <div className={`relative ${className}`}>
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [3.6, 2, 4.6], fov: 40 }}
        gl={{ antialias: true, preserveDrawingBuffer: true }}
      >
        <Suspense fallback={<Loader />}>
          <ambientLight intensity={0.5} />
          <directionalLight
            position={[5, 8, 5]}
            intensity={1.4}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <directionalLight position={[-6, 3, -4]} intensity={0.4} color="#8fb8ff" />

          <CarModel color={color} spin={false} />

          <ContactShadows position={[0, -0.02, 0]} opacity={0.55} scale={10} blur={2.4} far={4} />
          <Environment preset="city" />

          <OrbitControls
            ref={controlsRef}
            makeDefault
            enablePan={false}
            minDistance={2.8}
            maxDistance={9}
            minPolarAngle={0.05}
            maxPolarAngle={Math.PI - 0.05}
            autoRotate={autoRotate}
            autoRotateSpeed={1.6}
            target={[0, 0.5, 0]}
          />
        </Suspense>
      </Canvas>

      {showControls && labels && (
        <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-2 px-3">
          <div className="flex items-center gap-2 rounded-full border border-neutral-200/70 bg-white/80 px-3 py-2 text-xs font-semibold text-neutral-700 shadow-lg backdrop-blur-md dark:border-white/10 dark:bg-black/60 dark:text-neutral-200">
            <span className="hidden sm:inline text-neutral-500 dark:text-neutral-400 font-normal">
              {labels.instructions}
            </span>
            <button
              type="button"
              onClick={() => setAutoRotate((v) => !v)}
              className={`rounded-full px-3 py-1.5 transition-colors ${
                autoRotate
                  ? 'bg-brand-500 text-white'
                  : 'bg-neutral-100 text-neutral-700 dark:bg-white/10 dark:text-neutral-200'
              }`}
            >
              {labels.autoRotate}
            </button>
            <button
              type="button"
              onClick={() => controlsRef.current?.reset()}
              className="rounded-full bg-neutral-100 px-3 py-1.5 text-neutral-700 transition-colors hover:bg-neutral-200 dark:bg-white/10 dark:text-neutral-200 dark:hover:bg-white/20"
            >
              {labels.resetView}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
