import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Float, Lightformer } from '@react-three/drei';
import { oceanBridge } from '../state/oceanStore';

const SNOW_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aScale;
  attribute float aPhase;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    // Gentle diagonal winter snowfall loop
    float fall = mod(pos.y - uTime * (0.28 + aScale * 0.14) + 5.5, 11.0) - 5.5;
    pos.y = fall;
    pos.x += sin(uTime * 0.45 + aPhase + fall * 0.6) * 0.35;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = aScale * (46.0 / max(-mvPos.z, 2.0)) * uPixelRatio;
    vAlpha = 0.42 + 0.32 * sin(uTime * 1.1 + aPhase);
  }
`;

const SNOW_FRAG = /* glsl */ `
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float soft = smoothstep(0.5, 0.08, d);
    gl_FragColor = vec4(0.96, 0.98, 1.0, soft * vAlpha);
  }
`;

/**
 * True 6-fold symmetrical branched 3D Crystal Snowflake
 */
function CrystalSnowflake({
  scale = 1,
  tint = '#DCEBFF',
}: {
  scale?: number;
  tint?: string;
}) {
  const arms = useMemo(() => [0, 1, 2, 3, 4, 5], []);

  const crystalMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: tint,
        emissive: '#B8D4F5',
        emissiveIntensity: 0.16,
        roughness: 0.09,
        metalness: 0.12,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
        ior: 1.33,
        reflectivity: 0.96,
        iridescence: 0.82,
        iridescenceIOR: 1.31,
        iridescenceThicknessRange: [160, 480],
        sheen: 0.45,
        sheenColor: '#FFFFFF',
      }),
    [tint]
  );

  const goldAccentMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#D8B162',
        roughness: 0.22,
        metalness: 0.88,
      }),
    []
  );

  return (
    <group scale={scale}>
      {/* Central hexagonal crystal plate */}
      <mesh rotation={[Math.PI / 2, 0, 0]} material={crystalMat} castShadow>
        <cylinderGeometry args={[0.38, 0.38, 0.12, 6]} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={goldAccentMat}>
        <torusGeometry args={[0.39, 0.018, 10, 6]} />
      </mesh>

      {/* 6 symmetrical crystal arms with double chevron side branches */}
      {arms.map((i) => (
        <group key={i} rotation={[0, 0, (i * Math.PI) / 3]}>
          {/* Main arm spine */}
          <mesh position={[0, 0.98, 0]} material={crystalMat} castShadow>
            <cylinderGeometry args={[0.045, 0.072, 1.72, 6]} />
          </mesh>
          {/* Crystal diamond tip */}
          <mesh position={[0, 1.92, 0]} scale={[0.14, 0.24, 0.09]} material={crystalMat}>
            <octahedronGeometry args={[1, 0]} />
          </mesh>

          {/* Inner branch pair */}
          <mesh position={[-0.25, 0.82, 0]} rotation={[0, 0, 0.96]} material={crystalMat} castShadow>
            <cylinderGeometry args={[0.028, 0.044, 0.62, 6]} />
          </mesh>
          <mesh position={[0.25, 0.82, 0]} rotation={[0, 0, -0.96]} material={crystalMat} castShadow>
            <cylinderGeometry args={[0.028, 0.044, 0.62, 6]} />
          </mesh>

          {/* Outer branch pair */}
          <mesh position={[-0.22, 1.32, 0]} rotation={[0, 0, 0.96]} material={crystalMat} castShadow>
            <cylinderGeometry args={[0.024, 0.036, 0.5, 6]} />
          </mesh>
          <mesh position={[0.22, 1.32, 0]} rotation={[0, 0, -0.96]} material={crystalMat} castShadow>
            <cylinderGeometry args={[0.024, 0.036, 0.5, 6]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * Luxury Glossy Christmas Glass Bauble with Brushed Champagne-Gold Crown
 */
function ChristmasBauble({
  color = '#A6182C',
  scale = 1,
}: {
  color?: string;
  scale?: number;
}) {
  return (
    <group scale={scale}>
      {/* Glossy ruby/evergreen glass sphere */}
      <mesh castShadow>
        <sphereGeometry args={[0.88, 48, 48]} />
        <meshPhysicalMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.12}
          roughness={0.08}
          metalness={0.18}
          clearcoat={1}
          clearcoatRoughness={0.04}
          reflectivity={1}
          iridescence={0.28}
        />
      </mesh>
      {/* Brushed champagne-gold crown cap */}
      <mesh position={[0, 0.9, 0]}>
        <cylinderGeometry args={[0.22, 0.28, 0.24, 24]} />
        <meshStandardMaterial color="#DFBA6B" roughness={0.2} metalness={0.92} />
      </mesh>
      {/* Hanging gold ring */}
      <mesh position={[0, 1.12, 0]}>
        <torusGeometry args={[0.14, 0.026, 12, 32]} />
        <meshStandardMaterial color="#E6C67C" roughness={0.18} metalness={0.95} />
      </mesh>
      {/* Subtle golden equatorial frost inlay band */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.885, 0.012, 12, 72]} />
        <meshStandardMaterial color="#E6C67C" roughness={0.22} metalness={0.9} />
      </mesh>
    </group>
  );
}

function FallingSnow() {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const count = 140;

  const { positions, scales, phases } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sc = new Float32Array(count);
    const ph = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 11;
      pos[i * 3 + 2] = -3 + Math.random() * 5;
      sc[i] = 0.65 + Math.random() * 1.45;
      ph[i] = Math.random() * Math.PI * 2;
    }
    return { positions: pos, scales: sc, phases: ph };
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    }),
    []
  );

  useFrame((state) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-aScale" count={count} array={scales} itemSize={1} />
        <bufferAttribute attach="attributes-aPhase" count={count} array={phases} itemSize={1} />
      </bufferGeometry>
      <shaderMaterial
        ref={matRef}
        vertexShader={SNOW_VERT}
        fragmentShader={SNOW_FRAG}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </points>
  );
}

function WinterScene() {
  const flakeMainRef = useRef<THREE.Group>(null);
  const baubleRef = useRef<THREE.Group>(null);
  const flakeSmallRef = useRef<THREE.Group>(null);
  const smoothPtr = useRef(new THREE.Vector2(0, 0));

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    smoothPtr.current.lerp(oceanBridge.pointer, 0.05);
    const scrollLift = Math.min(oceanBridge.scrollProgress * 6.0, 2.5);

    if (flakeMainRef.current) {
      flakeMainRef.current.rotation.z += dt * 0.14;
      flakeMainRef.current.rotation.x = 0.24 + Math.sin(t * 0.45) * 0.14 - smoothPtr.current.y * 0.34;
      flakeMainRef.current.rotation.y = -0.32 + Math.cos(t * 0.38) * 0.18 + smoothPtr.current.x * 0.36;
      flakeMainRef.current.position.y = 0.95 + scrollLift * 0.85;
      flakeMainRef.current.position.x = 2.55 + smoothPtr.current.x * 0.26;
    }

    if (baubleRef.current) {
      baubleRef.current.rotation.y += dt * 0.26;
      baubleRef.current.rotation.z = -0.18 + Math.sin(t * 0.7) * 0.08 + smoothPtr.current.x * 0.18;
      baubleRef.current.position.y = -1.55 + scrollLift * 1.25;
      baubleRef.current.position.x = 3.55 - smoothPtr.current.x * 0.22;
    }

    if (flakeSmallRef.current) {
      flakeSmallRef.current.rotation.z -= dt * 0.22;
      flakeSmallRef.current.rotation.y = 0.4 + smoothPtr.current.x * 0.3;
      flakeSmallRef.current.position.y = -1.15 + scrollLift * 1.05;
    }
  });

  return (
    <>
      {/* Primary upper-right iridescent 3D crystal snowflake */}
      <Float speed={1.35} rotationIntensity={0.22} floatIntensity={0.42}>
        <group ref={flakeMainRef} position={[2.55, 0.95, 0.2]}>
          <CrystalSnowflake scale={0.94} tint="#DCEBFF" />
        </group>
      </Float>

      {/* Secondary lower-right festive ruby-cranberry glass Christmas bauble */}
      <Float speed={1.75} rotationIntensity={0.25} floatIntensity={0.5}>
        <group ref={baubleRef} position={[3.55, -1.55, 0.45]}>
          <ChristmasBauble color="#9E1629" scale={0.78} />
        </group>
      </Float>

      {/* Smaller companion pine-frost snowflake & brushed-gold star gem */}
      <Float speed={1.9} rotationIntensity={0.35} floatIntensity={0.55}>
        <group ref={flakeSmallRef} position={[1.55, -1.15, -0.5]}>
          <CrystalSnowflake scale={0.34} tint="#E6F2EE" />
        </group>
      </Float>

      <Float speed={1.6} rotationIntensity={0.5} floatIntensity={0.45}>
        <mesh position={[4.1, 2.05, -0.8]} scale={0.17}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#DFBA6B" roughness={0.18} metalness={0.92} />
        </mesh>
      </Float>

      <Float speed={2.1} rotationIntensity={0.4} floatIntensity={0.5}>
        <mesh position={[0.95, 2.1, -1.2]} scale={0.12}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshPhysicalMaterial color="#14533C" roughness={0.1} metalness={0.2} clearcoat={1} />
        </mesh>
      </Float>

      <FallingSnow />

      <ContactShadows
        position={[2.7, -3.25, 0]}
        opacity={0.2}
        scale={14}
        blur={2.8}
        far={7}
        color="#133A2E"
      />
    </>
  );
}

export const WinterHero3D: React.FC = () => {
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
        <ambientLight intensity={1.05} color="#f5f8fc" />
        <directionalLight position={[6, 8, 7]} intensity={2.5} color="#fff7ea" />
        <directionalLight position={[-6, -3, 5]} intensity={1.15} color="#cde6ff" />
        <pointLight position={[3, 2, 4]} intensity={2.0} color="#ffd99a" />

        <Suspense fallback={null}>
          <Environment resolution={128}>
            <Lightformer form="rect" intensity={3.0} position={[5, 6, 4]} scale={[10, 4, 1]} color="#fffaf0" />
            <Lightformer form="ring" intensity={2.2} position={[-5, 2, 3]} scale={6} color="#bae6fd" />
            <Lightformer form="rect" intensity={1.6} position={[0, -5, 2]} scale={[12, 4, 1]} color="#14533c" />
          </Environment>
          <WinterScene />
        </Suspense>
      </Canvas>
    </div>
  );
};
