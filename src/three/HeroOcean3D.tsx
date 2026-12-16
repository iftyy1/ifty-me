import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Float, Lightformer } from '@react-three/drei';
import { oceanBridge } from '../state/oceanStore';

function SculpturalOceanRibbon() {
  const primaryRef = useRef<THREE.Group>(null);
  const secondaryRef = useRef<THREE.Group>(null);
  const dropletsRef = useRef<THREE.Group>(null);
  const smoothPtr = useRef(new THREE.Vector2(0, 0));

  // Custom liquid-ocean sculptural shader-enhanced physical wave geometry
  const ribbonGeo = useMemo(() => {
    const geo = new THREE.TorusKnotGeometry(1.42, 0.34, 200, 36, 2, 3);
    geo.computeVertexNormals();
    return geo;
  }, []);

  const shellGeo = useMemo(() => {
    const geo = new THREE.TorusKnotGeometry(0.62, 0.19, 128, 28, 3, 2);
    geo.computeVertexNormals();
    return geo;
  }, []);

  const droplets = useMemo(
    () => [
      { pos: [1.4, 2.35, -0.6] as [number, number, number], scale: 0.14 },
      { pos: [4.1, 0.45, -1.2] as [number, number, number], scale: 0.19 },
      { pos: [1.9, -1.75, 0.4] as [number, number, number], scale: 0.11 },
      { pos: [4.4, -2.15, -0.4] as [number, number, number], scale: 0.15 },
      { pos: [0.6, 0.65, -1.5] as [number, number, number], scale: 0.09 },
    ],
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    smoothPtr.current.lerp(oceanBridge.pointer, 0.05);
    const scrollLift = Math.min(oceanBridge.scrollProgress * 6.5, 2.6);

    if (primaryRef.current) {
      primaryRef.current.rotation.x = 0.42 + Math.sin(t * 0.45) * 0.14 - smoothPtr.current.y * 0.35;
      primaryRef.current.rotation.y += dt * 0.22;
      primaryRef.current.rotation.z = -0.25 + smoothPtr.current.x * 0.24;
      primaryRef.current.position.y = 1.05 + scrollLift * 0.9;
      primaryRef.current.position.x = 2.55 + smoothPtr.current.x * 0.28;
    }

    if (secondaryRef.current) {
      secondaryRef.current.rotation.x = -0.3 + Math.cos(t * 0.55) * 0.2 + smoothPtr.current.y * 0.3;
      secondaryRef.current.rotation.y -= dt * 0.32;
      secondaryRef.current.position.y = -1.65 + scrollLift * 1.35;
      secondaryRef.current.position.x = 3.55 - smoothPtr.current.x * 0.22;
    }

    if (dropletsRef.current) {
      dropletsRef.current.rotation.y = t * 0.08 + smoothPtr.current.x * 0.18;
      dropletsRef.current.position.y = scrollLift * 0.6;
    }
  });

  return (
    <>
      {/* Primary upper-right ocean-cobalt glass ribbon sculpture */}
      <Float speed={1.5} rotationIntensity={0.28} floatIntensity={0.48}>
        <group ref={primaryRef} position={[2.8, 0.9, 0]} scale={0.76}>
          <mesh geometry={ribbonGeo} castShadow>
            <meshPhysicalMaterial
              color="#0D47D9"
              emissive="#07216B"
              emissiveIntensity={0.22}
              roughness={0.11}
              metalness={0.14}
              clearcoat={1}
              clearcoatRoughness={0.07}
              ior={1.46}
              reflectivity={0.95}
              iridescence={0.68}
              iridescenceIOR={1.36}
              iridescenceThicknessRange={[180, 540]}
              sheen={0.5}
              sheenColor="#7DD3FC"
            />
          </mesh>
          {/* Delicate ocean-mist outer sonar ring orbiting the ribbon */}
          <mesh rotation={[Math.PI * 0.36, 0.2, 0]}>
            <torusGeometry args={[2.18, 0.016, 12, 110]} />
            <meshStandardMaterial color="#38BDF8" roughness={0.2} metalness={0.7} transparent opacity={0.55} />
          </mesh>
        </group>
      </Float>

      {/* Secondary lower-right accent cobalt droplet/shell sculpture */}
      <Float speed={1.9} rotationIntensity={0.4} floatIntensity={0.6}>
        <group ref={secondaryRef} position={[3.65, -1.55, 0.4]} scale={0.74}>
          <mesh geometry={shellGeo} castShadow>
            <meshPhysicalMaterial
              color="#0284C7"
              emissive="#0B3AA4"
              emissiveIntensity={0.25}
              roughness={0.1}
              metalness={0.18}
              clearcoat={1}
              clearcoatRoughness={0.06}
              iridescence={0.75}
              iridescenceIOR={1.4}
              iridescenceThicknessRange={[200, 620]}
            />
          </mesh>
        </group>
      </Float>

      {/* Drifting sunlit sea-glass spheres */}
      <group ref={dropletsRef}>
        {droplets.map((d, idx) => (
          <Float key={idx} speed={1.4 + idx * 0.25} floatIntensity={0.5} rotationIntensity={0.2}>
            <mesh position={d.pos} scale={d.scale}>
              <sphereGeometry args={[1, 24, 24]} />
              <meshPhysicalMaterial
                color={idx % 2 === 0 ? '#1D63FF' : '#38BDF8'}
                roughness={0.08}
                metalness={0.15}
                clearcoat={1}
                iridescence={0.6}
              />
            </mesh>
          </Float>
        ))}
      </group>

      <ContactShadows
        position={[2.7, -3.3, 0]}
        opacity={0.22}
        scale={14}
        blur={2.8}
        far={7}
        color="#0B3AA4"
      />
    </>
  );
}

export const HeroOcean3D: React.FC = () => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      oceanBridge.pointer.set(
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1
      );
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  if (failed) return null;

  return (
    <div className="hero-3d-wrap" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 8.8], fov: 38, near: 0.1, far: 60 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          gl.domElement.addEventListener('webglcontextlost', () => setFailed(true));
        }}
      >
        <ambientLight intensity={0.95} color="#dbeafe" />
        <directionalLight position={[6, 8, 7]} intensity={2.4} color="#ffffff" />
        <directionalLight position={[-6, -3, 5]} intensity={1.3} color="#38bdf8" />
        <pointLight position={[2, 3, 4]} intensity={2.5} color="#60a5fa" />

        <Suspense fallback={null}>
          <Environment resolution={128}>
            <Lightformer form="rect" intensity={2.8} position={[5, 6, 4]} scale={[10, 4, 1]} color="#ffffff" />
            <Lightformer form="ring" intensity={2.2} position={[-5, 2, 3]} scale={6} color="#60a5fa" />
            <Lightformer form="rect" intensity={1.6} position={[0, -5, 2]} scale={[12, 4, 1]} color="#0b3aa4" />
          </Environment>
          <SculpturalOceanRibbon />
        </Suspense>
      </Canvas>
    </div>
  );
};
