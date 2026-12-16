import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, ThreeEvent, useFrame, useThree } from '@react-three/fiber';
import {
  Float,
  Html,
  MeshTransmissionMaterial,
  OrbitControls,
} from '@react-three/drei';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { DIVE_BEACONS, type DiveBeacon } from '../data/portfolio';
import { oceanBridge } from '../state/oceanStore';
import { oceanAudio } from '../utils/audio';
import {
  OCEAN_FRAGMENT_SHADER,
  OCEAN_VERTEX_SHADER,
  PARTICLE_FRAGMENT_SHADER,
  PARTICLE_VERTEX_SHADER,
  SHAFT_FRAGMENT_SHADER,
  SHAFT_VERTEX_SHADER,
} from './oceanShaders';

interface OceanSceneProps {
  diveMode: boolean;
  selectedBeaconId: string | null;
  onSelectBeacon: (beacon: DiveBeacon) => void;
}

function OceanSurface({ diveMode }: { diveMode: boolean }) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { camera } = useThree();
  const lastHover = useRef(0);
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uDive: { value: 0 },
      uCameraPos: { value: new THREE.Vector3(0, 5.2, 13.5) },
      uRipples: { value: oceanBridge.ripples },
    }),
    []
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    oceanBridge.elapsed += dt;
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value = oceanBridge.elapsed;
    matRef.current.uniforms.uScroll.value = THREE.MathUtils.lerp(
      matRef.current.uniforms.uScroll.value,
      oceanBridge.scrollProgress,
      0.075
    );
    matRef.current.uniforms.uDive.value = THREE.MathUtils.lerp(
      matRef.current.uniforms.uDive.value,
      diveMode ? 1 : 0,
      0.065
    );
    matRef.current.uniforms.uCameraPos.value.copy(camera.position);
  });

  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    const now = performance.now();
    if (now - lastHover.current < 220) return;
    lastHover.current = now;
    if (e.point.length() < 34) {
      oceanBridge.triggerRipple(e.point.x, e.point.z, diveMode ? 0.45 : 0.25);
    }
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    if (!diveMode) return;
    e.stopPropagation();
    oceanBridge.triggerRipple(e.point.x, e.point.z, 1.45);
    oceanAudio.playSonarPing(480 + Math.random() * 140);
  };

  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -1.1, 0]}
      onPointerMove={diveMode ? handlePointerMove : undefined}
      onClick={handleClick}
    >
      <planeGeometry args={[112, 112, isMobile ? 96 : 168, isMobile ? 96 : 168]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={OCEAN_VERTEX_SHADER}
        fragmentShader={OCEAN_FRAGMENT_SHADER}
        uniforms={uniforms}
      />
    </mesh>
  );
}

function SonarCore({ diveMode }: { diveMode: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const outerRef = useRef<THREE.Mesh>(null);
  const midRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const crystalRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const diveBlend = useRef(0);
  const smoothScroll = useRef(0);

  const orbitNodes = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => {
      const a = (i / 6) * Math.PI * 2;
      return [Math.cos(a) * 2.65, Math.sin(a) * 2.65, 0] as [number, number, number];
    });
  }, []);

  useFrame(() => {
    const t = oceanBridge.elapsed;
    diveBlend.current = THREE.MathUtils.lerp(diveBlend.current, diveMode ? 1 : 0, 0.06);
    smoothScroll.current = THREE.MathUtils.lerp(
      smoothScroll.current,
      oceanBridge.scrollProgress,
      0.075
    );

    if (groupRef.current) {
      const bob = Math.sin(t * 0.9) * 0.24;
      const baseY = THREE.MathUtils.lerp(1.2, 2.25, diveBlend.current);
      groupRef.current.position.y =
        THREE.MathUtils.lerp(baseY, 1.5, smoothScroll.current * (1 - diveBlend.current)) + bob;
      groupRef.current.position.z = THREE.MathUtils.lerp(-5.8, -3.5, diveBlend.current);
      groupRef.current.scale.setScalar(THREE.MathUtils.lerp(0.86, 1.18, diveBlend.current));
    }

    if (outerRef.current) {
      outerRef.current.rotation.x =
        Math.PI * 0.38 + Math.sin(t * 0.35) * 0.14 + oceanBridge.pointer.y * 0.16;
      outerRef.current.rotation.z = t * 0.22 + smoothScroll.current * 2.2;
    }
    if (midRef.current) {
      midRef.current.rotation.y = t * 0.42 + oceanBridge.pointer.x * 0.32;
      midRef.current.rotation.x = Math.PI * 0.24 + Math.cos(t * 0.4) * 0.18;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x = -t * 0.55;
      innerRef.current.rotation.y = t * 0.32;
    }
    if (crystalRef.current) {
      crystalRef.current.rotation.y = t * 0.46;
      crystalRef.current.rotation.x = t * 0.24;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y = -t * 0.32;
      wireRef.current.rotation.z = t * 0.18;
    }
  });

  return (
    <group ref={groupRef} position={[0, 1.2, -5.8]}>
      {/* Outer cobalt glowing ring + 6 orbital sand beacons */}
      <mesh ref={outerRef}>
        <torusGeometry args={[2.65, 0.032, 18, 120]} />
        <meshStandardMaterial
          color="#7eb5ff"
          emissive="#3b82f6"
          emissiveIntensity={1.65}
          toneMapped={false}
          roughness={0.2}
          metalness={0.5}
        />
        {orbitNodes.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[0.082, 14, 14]} />
            <meshStandardMaterial
              color="#f2e3c6"
              emissive="#f2e3c6"
              emissiveIntensity={2.0}
              toneMapped={false}
            />
          </mesh>
        ))}
      </mesh>

      {/* Mid warm coastal-sand ring */}
      <mesh ref={midRef}>
        <torusGeometry args={[1.75, 0.038, 18, 96]} />
        <meshStandardMaterial
          color="#f2e3c6"
          emissive="#d9c091"
          emissiveIntensity={1.35}
          toneMapped={false}
          roughness={0.22}
          metalness={0.65}
        />
      </mesh>

      {/* Inner electric-blue ring */}
      <mesh ref={innerRef}>
        <torusGeometry args={[1.04, 0.028, 16, 72]} />
        <meshStandardMaterial
          color="#66a6ff"
          emissive="#2563eb"
          emissiveIntensity={1.55}
          toneMapped={false}
        />
      </mesh>

      {/* Refractive liquid-glass crystal icosahedron core */}
      <mesh ref={crystalRef}>
        <icosahedronGeometry args={[0.62, 1]} />
        <MeshTransmissionMaterial
          backside
          samples={4}
          resolution={256}
          thickness={1.4}
          roughness={0.08}
          ior={1.38}
          chromaticAberration={0.08}
          anisotropy={0.2}
          color="#66a6ff"
          attenuationColor="#0b3aa4"
          attenuationDistance={1.6}
        />
      </mesh>

      {/* Subtle sand wireframe halo */}
      <mesh ref={wireRef}>
        <icosahedronGeometry args={[0.74, 1]} />
        <meshBasicMaterial color="#f2e3c6" wireframe transparent opacity={0.32} />
      </mesh>
    </group>
  );
}

function VolumetricLightShafts() {
  const shafts = useMemo(
    () => [
      { pos: [-8.5, 6.5, -14] as [number, number, number], rot: [0, 0, -0.22] as [number, number, number], scale: [4.5, 18, 1] as [number, number, number], phase: 0.4 },
      { pos: [0.5, 7.2, -16] as [number, number, number], rot: [0, 0, -0.18] as [number, number, number], scale: [5.5, 20, 1] as [number, number, number], phase: 1.7 },
      { pos: [9.5, 6.4, -13] as [number, number, number], rot: [0, 0, -0.26] as [number, number, number], scale: [4.2, 18, 1] as [number, number, number], phase: 3.1 },
    ],
    []
  );

  const matsRef = useRef<(THREE.ShaderMaterial | null)[]>([]);

  useFrame(() => {
    matsRef.current.forEach((m) => {
      if (m) m.uniforms.uTime.value = oceanBridge.elapsed;
    });
  });

  return (
    <group>
      {shafts.map((s, idx) => (
        <mesh key={idx} position={s.pos} rotation={s.rot} scale={s.scale}>
          <planeGeometry args={[1, 1]} />
          <shaderMaterial
            ref={(el) => {
              matsRef.current[idx] = el;
            }}
            vertexShader={SHAFT_VERTEX_SHADER}
            fragmentShader={SHAFT_FRAGMENT_SHADER}
            uniforms={{
              uTime: { value: 0 },
              uPhase: { value: s.phase },
            }}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

function BioluminescentParticles() {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { gl } = useThree();
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const count = isMobile ? 550 : 1350;

  const { positions, scales, phases, warm } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sc = new Float32Array(count);
    const ph = new Float32Array(count);
    const wm = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 44;
      const theta = Math.random() * Math.PI * 2;
      pos[i * 3] = Math.cos(theta) * r;
      pos[i * 3 + 1] = -0.4 + Math.random() * 14.5;
      pos[i * 3 + 2] = Math.sin(theta) * r - 6;
      sc[i] = 0.55 + Math.random() * 1.45;
      ph[i] = Math.random() * Math.PI * 2;
      wm[i] = Math.random() > 0.7 ? 1 : 0;
    }
    return { positions: pos, scales: sc, phases: ph, warm: wm };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
    }),
    [gl]
  );

  useFrame(() => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value = oceanBridge.elapsed;
    matRef.current.uniforms.uScroll.value = oceanBridge.scrollProgress;
    matRef.current.uniforms.uPointer.value.lerp(oceanBridge.pointer, 0.06);
  });

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-aScale" count={count} array={scales} itemSize={1} />
        <bufferAttribute attach="attributes-aPhase" count={count} array={phases} itemSize={1} />
        <bufferAttribute attach="attributes-aWarm" count={count} array={warm} itemSize={1} />
      </bufferGeometry>
      <shaderMaterial
        ref={matRef}
        vertexShader={PARTICLE_VERTEX_SHADER}
        fragmentShader={PARTICLE_FRAGMENT_SHADER}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function DiveBeaconMonolith({
  beacon,
  selected,
  onSelect,
}: {
  beacon: DiveBeacon;
  selected: boolean;
  onSelect: (b: DiveBeacon) => void;
}) {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    if (!beacon.screenshot) return;
    const loader = new THREE.TextureLoader();
    let mounted = true;
    loader.load(beacon.screenshot, (tex) => {
      if (!mounted) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      setTexture(tex);
    });
    return () => {
      mounted = false;
    };
  }, [beacon.screenshot]);

  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.55;
    }
  });

  return (
    <group position={beacon.position}>
      <Float speed={1.8} rotationIntensity={0.22} floatIntensity={0.55}>
        {/* Floating Holographic Monolith Frame */}
        <group
          onClick={(e) => {
            e.stopPropagation();
            oceanBridge.triggerRipple(beacon.position[0], beacon.position[2], 1.5);
            oceanAudio.playSonarPing(610);
            onSelect(beacon);
          }}
        >
          {/* Glowing backing plate */}
          <mesh position={[0, 0, -0.06]}>
            <boxGeometry args={[3.55, 2.65, 0.08]} />
            <meshStandardMaterial
              color={selected ? '#f2e3c6' : '#0b3aa4'}
              emissive={selected ? '#f2e3c6' : '#1f57d6'}
              emissiveIntensity={selected ? 1.45 : 0.85}
              toneMapped={false}
              roughness={0.25}
              metalness={0.6}
            />
          </mesh>

          {/* Screenshot screen or procedural AI core tile */}
          {texture ? (
            <mesh position={[0, 0, 0.01]}>
              <planeGeometry args={[3.32, 2.42]} />
              <meshBasicMaterial map={texture} color="#d4dce8" />
            </mesh>
          ) : (
            <group position={[0, 0, 0.01]}>
              <mesh>
                <planeGeometry args={[3.32, 2.42]} />
                <meshStandardMaterial
                  color="#05184c"
                  emissive="#0b3aa4"
                  emissiveIntensity={0.45}
                  roughness={0.25}
                  metalness={0.5}
                />
              </mesh>
              <mesh position={[0, 0.1, 0.04]}>
                <ringGeometry args={[0.42, 0.47, 48]} />
                <meshBasicMaterial color="#f2e3c6" />
              </mesh>
              <mesh position={[0, 0.1, 0.04]}>
                <ringGeometry args={[0.72, 0.75, 48]} />
                <meshBasicMaterial color="#66a6ff" transparent opacity={0.75} />
              </mesh>
              <mesh position={[0, 0.1, 0.04]}>
                <circleGeometry args={[0.14, 24]} />
                <meshBasicMaterial color="#f2e3c6" />
              </mesh>
            </group>
          )}

          {/* Orbiting sonar ring behind monolith */}
          <mesh ref={ringRef} position={[0, 0, -0.15]}>
            <torusGeometry args={[2.15, 0.025, 12, 64]} />
            <meshStandardMaterial
              color="#f2e3c6"
              emissive="#f2e3c6"
              emissiveIntensity={1.6}
              toneMapped={false}
            />
          </mesh>

          {/* Interactive HTML Label Pin attached directly in 3D space */}
          <Html position={[0, 1.85, 0]} center distanceFactor={14} zIndexRange={[80, 0]}>
            <button
              type="button"
              className={`beacon-pin ${selected ? 'is-selected' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                oceanBridge.triggerRipple(beacon.position[0], beacon.position[2], 1.5);
                oceanAudio.playSonarPing(620);
                onSelect(beacon);
              }}
            >
              <span className="beacon-num">{beacon.num}</span>
              <span className="beacon-title">{beacon.title.split(' · ')[0]}</span>
            </button>
          </Html>
        </group>
      </Float>

      {/* Vertical sonar tether down into the waves */}
      <mesh position={[0, -2.5, 0]}>
        <cylinderGeometry args={[0.018, 0.018, 4.6, 8]} />
        <meshBasicMaterial color="#66a6ff" transparent opacity={0.42} />
      </mesh>
    </group>
  );
}

function CameraAndAtmosphere({
  diveMode,
  selectedBeaconId,
}: {
  diveMode: boolean;
  selectedBeaconId: string | null;
}) {
  const { camera, scene } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const smoothScroll = useRef(0);
  const smoothPointer = useRef(new THREE.Vector2(0, 0));

  const bgHero = useMemo(() => new THREE.Color(0x0b3aa4), []);
  const bgMid = useMemo(() => new THREE.Color(0x061d5e), []);
  const bgAbyss = useMemo(() => new THREE.Color(0x030e2e), []);
  const bgCurrent = useMemo(() => new THREE.Color(0x0b3aa4), []);
  const lookTarget = useMemo(() => new THREE.Vector3(0, 0.6, -3.5), []);

  useEffect(() => {
    scene.background = bgCurrent;
    scene.fog = new THREE.FogExp2(0x061d5e, 0.02);
  }, [scene, bgCurrent]);

  // Smoothly pan OrbitControls target to selected beacon when clicked in 3D Dive Mode
  useEffect(() => {
    if (!diveMode || !controlsRef.current) return;
    if (!selectedBeaconId) {
      controlsRef.current.target.set(0, 1.4, -4.0);
      return;
    }
    const b = DIVE_BEACONS.find((item) => item.id === selectedBeaconId);
    if (b) {
      controlsRef.current.target.set(b.position[0] * 0.55, b.position[1] * 0.7, b.position[2] * 0.7);
    }
  }, [diveMode, selectedBeaconId]);

  useFrame(() => {
    smoothScroll.current = THREE.MathUtils.lerp(
      smoothScroll.current,
      oceanBridge.scrollProgress,
      0.075
    );
    smoothPointer.current.lerp(oceanBridge.pointer, 0.06);

    if (smoothScroll.current < 0.5) {
      bgCurrent.lerpColors(bgHero, bgMid, smoothScroll.current * 2);
    } else {
      bgCurrent.lerpColors(bgMid, bgAbyss, (smoothScroll.current - 0.5) * 2);
    }
    scene.background = bgCurrent;
    if (scene.fog instanceof THREE.FogExp2) {
      scene.fog.color.copy(bgCurrent);
    }

    if (!diveMode) {
      const tx = smoothPointer.current.x * 1.4 + Math.sin(smoothScroll.current * Math.PI) * 1.5;
      const ty = THREE.MathUtils.lerp(5.2, 2.4, smoothScroll.current) + smoothPointer.current.y * 0.6;
      const tz = THREE.MathUtils.lerp(13.8, 9.2, smoothScroll.current);

      camera.position.x = THREE.MathUtils.lerp(camera.position.x, tx, 0.07);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, ty, 0.07);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, tz, 0.07);

      lookTarget.set(
        smoothPointer.current.x * 0.55,
        THREE.MathUtils.lerp(1.25, 0.25, smoothScroll.current),
        -3.5
      );
      camera.lookAt(lookTarget);
    }
  });

  if (!diveMode) return null;

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enablePan={false}
      enableDamping
      dampingFactor={0.055}
      minDistance={10}
      maxDistance={28}
      minPolarAngle={Math.PI * 0.14}
      maxPolarAngle={Math.PI * 0.46}
      autoRotate={!selectedBeaconId}
      autoRotateSpeed={0.45}
      target={[0, 1.4, -4.0]}
    />
  );
}

export const OceanCanvas: React.FC<OceanSceneProps> = ({
  diveMode,
  selectedBeaconId,
  onSelectBeacon,
}) => {
  const [webglFailed, setWebglFailed] = useState(false);

  // Trigger subtle ripples when clicking hero ocean outside dive mode
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      oceanBridge.pointer.set(
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1
      );
    };
    const onHeroClick = (e: MouseEvent) => {
      if (diveMode || window.scrollY > window.innerHeight * 0.95) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      oceanBridge.triggerRipple(nx * 11, -4 - ny * 7, 1.05);
      oceanAudio.playSonarPing(510 + Math.random() * 90);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('click', onHeroClick);
    const introTimer = setTimeout(() => oceanBridge.triggerRipple(0, -3.5, 1.35), 450);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('click', onHeroClick);
      clearTimeout(introTimer);
    };
  }, [diveMode]);

  if (webglFailed) {
    return <div id="ocean-canvas" className="ocean-fallback" aria-hidden="true" />;
  }

  return (
    <div id="ocean-canvas" aria-hidden={!diveMode}>
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 5.2, 13.8], fov: 52, near: 0.1, far: 140 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', () => setWebglFailed(true));
        }}
      >
        <ambientLight intensity={1.15} color="#88b4ff" />
        <directionalLight position={[8, 14, 10]} intensity={2.2} color="#f2e3c6" />
        <pointLight position={[-8, 6, -6]} intensity={4.5} distance={42} color="#4d94ff" />

        <Suspense fallback={null}>
          <CameraAndAtmosphere diveMode={diveMode} selectedBeaconId={selectedBeaconId} />
          <OceanSurface diveMode={diveMode} />
          <SonarCore diveMode={diveMode} />
          <VolumetricLightShafts />
          <BioluminescentParticles />

          {diveMode &&
            DIVE_BEACONS.map((beacon) => (
              <DiveBeaconMonolith
                key={beacon.id}
                beacon={beacon}
                selected={selectedBeaconId === beacon.id}
                onSelect={onSelectBeacon}
              />
            ))}

          <EffectComposer multisampling={0}>
            <Bloom
              mipmapBlur
              luminanceThreshold={0.96}
              intensity={0.55}
              radius={0.58}
            />
            <Vignette eskil={false} offset={0.26} darkness={0.36} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
};
