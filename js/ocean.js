import * as THREE from 'three';

/**
 * Interactive Three.js + GLSL Ocean World for ifty.me
 * - Custom GLSL ocean surface with concentric tide rings & 8-slot interactive ripple impulses
 * - 3D Concentric Sonar Core echoing Ifty's three-ring emblem
 * - Bioluminescent ocean/neural particle current
 * - Interactive 3D Dive Mode with drag-orbit, click ripples, and 3D projected milestone beacons
 */

const BEACON_DATA = [
  {
    id: 'inument',
    num: '01',
    title: 'Inument · Hire-a-Mind',
    tag: 'Aug 2026 – Present · Dhaka',
    desc: 'Owning Hire-a-Mind end to end — B2B AI hiring platform from specs and prototypes to production launch with 4 engineers and QA.',
    target: '#experience',
    pos: new THREE.Vector3(-9.5, 2.8, -5.5),
  },
  {
    id: 'naiyani',
    num: '02',
    title: 'Naiyani · Agentic AI',
    tag: '+45% Engagement · 95% Fewer Data Errors',
    desc: 'Rebuilt an Amazon seller research platform as a multi-model agentic product with tool calling, RAG chatbot, SP API, Keepa & Stripe billing.',
    target: '#work',
    pos: new THREE.Vector3(0.4, 3.6, -9.8),
  },
  {
    id: 'teachn',
    num: '03',
    title: 'Teachn.io · Hybrid AI Tutor',
    tag: '500+ Users · HKD 230K+ Raised',
    desc: 'Built 0 to 1 for IB, IGCSE & A Levels. Multi-agent tutor with persistent student memory, mastery checks & 40% visitor-to-signup.',
    target: '#work',
    pos: new THREE.Vector3(9.6, 2.7, -4.8),
  },
];

const OCEAN_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uDive;
  uniform vec4 uRipples[8];

  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying float vElevation;
  varying float vRippleGlow;
  varying float vRadialRing;
  varying float vDist;

  float waveHeight(vec2 p, float t, out float rippleEnergy, out float ringCrest) {
    float dist = length(p);

    // Layered deep-ocean swell harmonics
    float swell = 0.0;
    swell += sin(p.x * 0.24 + t * 0.78) * cos(p.y * 0.20 + t * 0.60) * 0.48;
    swell += sin(p.x * 0.48 - p.y * 0.36 + t * 1.05) * 0.20;
    swell += cos(p.x * 0.14 + p.y * 0.30 - t * 0.48) * 0.30;

    // Signature concentric ocean tide rings radiating from center
    float ringWave = sin(dist * 1.02 - t * 1.38);
    float ringMask = exp(-dist * 0.044);
    float concentric = ringWave * 0.34 * ringMask;
    ringCrest = smoothstep(0.52, 0.98, ringWave) * ringMask;

    // Interactive pointer & click sonar ripples
    rippleEnergy = 0.0;
    float interactive = 0.0;
    for (int i = 0; i < 8; i++) {
      vec4 rp = uRipples[i];
      if (rp.w > 0.001) {
        float age = t - rp.z;
        if (age > 0.0 && age < 6.5) {
          float d = length(p - rp.xy);
          float radius = age * 7.2;
          float band = exp(-abs(d - radius) * 0.62);
          float decay = exp(-age * 0.56) * rp.w;
          float osc = sin((d - radius) * 2.4);
          interactive += osc * band * decay * 0.72;
          rippleEnergy += band * decay;
        }
      }
    }

    float amp = mix(0.92, 1.18, uDive) * mix(1.0, 0.76, uScroll * 0.5);
    return (swell + concentric + interactive) * amp;
  }

  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vec2 p = worldPosition.xz;

    float rEnergy = 0.0;
    float rCrest = 0.0;
    float h = waveHeight(p, uTime, rEnergy, rCrest);

    // Smooth finite-difference analytical normal (zero triangular faceting!)
    float eps = 0.28;
    float tmpA, tmpB;
    float hx = waveHeight(p + vec2(eps, 0.0), uTime, tmpA, tmpB);
    float hz = waveHeight(p + vec2(0.0, eps), uTime, tmpA, tmpB);
    vec3 tangentX = normalize(vec3(eps, hx - h, 0.0));
    vec3 tangentZ = normalize(vec3(0.0, hz - h, eps));
    vec3 smoothNormal = normalize(cross(tangentZ, tangentX));

    worldPosition.y += h;

    vWorldPos = worldPosition.xyz;
    vNormal = smoothNormal;
    vElevation = h;
    vRippleGlow = clamp(rEnergy, 0.0, 1.4);
    vRadialRing = rCrest;
    vDist = length(p);

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const OCEAN_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uDive;
  uniform vec3 uCameraPos;

  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying float vElevation;
  varying float vRippleGlow;
  varying float vRadialRing;
  varying float vDist;

  // Liquid procedural caustic lattice
  float caustic(vec2 uv, float t) {
    vec2 p = uv * 0.22;
    float a = sin(p.x * 3.1 + t * 0.65 + cos(p.y * 2.7 - t * 0.48));
    float b = cos(p.y * 3.5 - t * 0.55 + sin(p.x * 2.9 + t * 0.72));
    float c = sin((p.x + p.y) * 2.4 - t * 0.52);
    return pow(clamp(0.5 + 0.35 * a * b + 0.15 * c, 0.0, 1.0), 3.4);
  }

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(uCameraPos - vWorldPos);
    float fresnel = pow(1.0 - clamp(dot(viewDir, normal), 0.0, 1.0), 3.2);

    // Abyssal cobalt ocean palette honoring ifty.me (#0B3AA4 & #F2E3C6)
    vec3 abyss = vec3(0.012, 0.052, 0.175);         // #030D2D
    vec3 deepBlue = vec3(0.026, 0.125, 0.395);      // #072065
    vec3 royalBlue = vec3(0.043, 0.227, 0.643);     // #0B3AA4
    vec3 brightBlue = vec3(0.115, 0.345, 0.835);    // #1D58D5
    vec3 cyanGlow = vec3(0.365, 0.635, 0.990);      // #5DA2FC
    vec3 sandHighlight = vec3(0.949, 0.890, 0.776); // #F2E3C6

    float hNorm = clamp((vElevation + 0.85) / 1.9, 0.0, 1.0);

    vec3 baseCol = mix(abyss, royalBlue, smoothstep(0.06, 0.80, hNorm));
    baseCol = mix(baseCol, deepBlue, uScroll * 0.36);
    baseCol = mix(baseCol, brightBlue, smoothstep(0.60, 0.98, hNorm) * 0.55);

    // Liquid sunlit caustic shimmer
    float c = caustic(vWorldPos.xz, uTime);
    baseCol += cyanGlow * c * (0.14 + uDive * 0.10);

    // Signature concentric tide ring crests
    float ringBand = smoothstep(0.32, 0.96, vRadialRing);
    baseCol = mix(baseCol, mix(cyanGlow, sandHighlight, 0.52), ringBand * 0.32);

    // Interactive click/hover sonar ripple glow
    baseCol += mix(cyanGlow, sandHighlight, 0.58) * vRippleGlow * 0.52;

    // Refined liquid specular sheen & Fresnel reflection (silky, never blown-out)
    vec3 lightDir = normalize(vec3(0.38, 0.72, -0.58));
    vec3 halfDir = normalize(lightDir + viewDir);
    float spec = pow(max(dot(normal, halfDir), 0.0), 64.0);
    baseCol += mix(cyanGlow, sandHighlight, 0.55) * spec * (0.48 + uDive * 0.22);
    baseCol += mix(brightBlue, cyanGlow, 0.42) * fresnel * 0.44;

    // Horizon atmospheric fog seamlessly into royal/abyssal cobalt sky
    float fogFactor = smoothstep(15.0, 54.0, vDist);
    vec3 horizonColor = mix(vec3(0.036, 0.165, 0.510), vec3(0.014, 0.062, 0.210), uScroll * 0.78);
    vec3 finalCol = mix(baseCol, horizonColor, fogFactor);

    gl_FragColor = vec4(finalCol, 1.0);
  }
`;

const PARTICLE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uPointer;
  uniform float uScroll;

  attribute float aScale;
  attribute float aPhase;
  attribute float aWarm;

  varying float vAlpha;
  varying float vWarm;

  void main() {
    vec3 pos = position;

    // Gentle oceanic current drift
    pos.x += sin(uTime * 0.28 + aPhase + pos.y * 0.4) * 0.65;
    pos.y += cos(uTime * 0.34 + aPhase * 1.3 + pos.x * 0.25) * 0.42;
    pos.z += sin(uTime * 0.22 + aPhase * 0.7) * 0.45;

    // Subtle pointer swirl
    pos.x += uPointer.x * 0.65 * (0.4 + aScale * 0.4);
    pos.y += uPointer.y * 0.45 * (0.4 + aScale * 0.4);

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float depthScale = 120.0 / max(-mvPos.z, 2.0);
    gl_PointSize = aScale * depthScale * uPixelRatio;

    float twinkle = 0.55 + 0.45 * sin(uTime * 1.4 + aPhase * 3.1);
    vAlpha = twinkle * (0.52 + uScroll * 0.28) * smoothstep(55.0, 8.0, -mvPos.z);
    vWarm = aWarm;
  }
`;

const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  varying float vAlpha;
  varying float vWarm;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float glow = smoothstep(0.5, 0.04, d);
    vec3 cyan = vec3(0.54, 0.78, 1.0);
    vec3 sand = vec3(0.95, 0.89, 0.78);
    vec3 col = mix(cyan, sand, vWarm);
    gl_FragColor = vec4(col, glow * vAlpha);
  }
`;

export function createOceanWorld(canvas) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.innerWidth < 768;

  // Fallback styling if WebGL is unavailable
  const fallback = () => {
    canvas.style.background =
      'radial-gradient(circle at 50% 24%, #1F57D6 0%, #0B3AA4 42%, #051647 85%, #030E2E 100%)';
    return {
      setScrollProgress() {},
      triggerRipple() {},
      enterDiveMode() {},
      exitDiveMode() {},
      isDiveMode: () => false,
      beacons: BEACON_DATA,
      onBeaconSelect: null,
    };
  };

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !isMobile,
      alpha: false,
      powerPreference: 'high-performance',
    });
  } catch (err) {
    return fallback();
  }

  const pixelRatio = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
  renderer.setPixelRatio(pixelRatio);
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x05184c, 1);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x061f66);
  scene.fog = new THREE.FogExp2(0x061f66, 0.022);

  const camera = new THREE.PerspectiveCamera(
    52,
    window.innerWidth / window.innerHeight,
    0.1,
    140
  );
  camera.position.set(0, 5.2, 13.5);
  camera.lookAt(0, 0.6, -4);

  // Lights for 3D Sonar Core & Beacons
  const ambientLight = new THREE.AmbientLight(0x88b4ff, 1.15);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xf2e3c6, 2.2);
  keyLight.position.set(8, 14, 10);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(0x4d94ff, 4.5, 42);
  rimLight.position.set(-8, 6, -6);
  scene.add(rimLight);

  // ---------------------------------------------------------------------------
  // 1. Custom GLSL Ocean Surface
  // ---------------------------------------------------------------------------
  const ripples = Array.from({ length: 8 }, () => new THREE.Vector4(0, 0, -99, 0));
  let rippleCursor = 0;

  const oceanGeo = new THREE.PlaneGeometry(
    110,
    110,
    isMobile ? 96 : 168,
    isMobile ? 96 : 168
  );
  oceanGeo.rotateX(-Math.PI / 2);

  const oceanUniforms = {
    uTime: { value: 0 },
    uScroll: { value: 0 },
    uDive: { value: 0 },
    uCameraPos: { value: camera.position.clone() },
    uRipples: { value: ripples },
  };

  const oceanMat = new THREE.ShaderMaterial({
    vertexShader: OCEAN_VERTEX_SHADER,
    fragmentShader: OCEAN_FRAGMENT_SHADER,
    uniforms: oceanUniforms,
  });

  const oceanMesh = new THREE.Mesh(oceanGeo, oceanMat);
  oceanMesh.position.y = -1.1;
  scene.add(oceanMesh);

  // ---------------------------------------------------------------------------
  // 2. 3D Concentric Sonar Core ("The Navigator") — Tribute to Ifty's 3-ring logo
  // ---------------------------------------------------------------------------
  const sonarGroup = new THREE.Group();
  sonarGroup.position.set(0, 2.2, -3.5);
  scene.add(sonarGroup);

  const ringMatOuter = new THREE.MeshStandardMaterial({
    color: 0x66a6ff,
    emissive: 0x1a50c8,
    emissiveIntensity: 0.75,
    metalness: 0.55,
    roughness: 0.2,
    transparent: true,
    opacity: 0.78,
  });

  const ringMatMid = new THREE.MeshStandardMaterial({
    color: 0xf2e3c6,
    emissive: 0x695a3d,
    emissiveIntensity: 0.45,
    metalness: 0.65,
    roughness: 0.22,
    transparent: true,
    opacity: 0.88,
  });

  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(2.65, 0.032, 18, 120), ringMatOuter);
  const midRing = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.038, 18, 96), ringMatMid);
  const innerRing = new THREE.Mesh(new THREE.TorusGeometry(1.02, 0.028, 16, 72), ringMatOuter);

  const coreCrystal = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.56, 1),
    new THREE.MeshPhysicalMaterial({
      color: 0x2e6bff,
      emissive: 0x0b3aa4,
      emissiveIntensity: 0.55,
      metalness: 0.25,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      transparent: true,
      opacity: 0.88,
    })
  );

  const coreWire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.68, 1),
    new THREE.MeshBasicMaterial({
      color: 0xf2e3c6,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    })
  );

  // Small orbital nodes around the outer ring
  const orbitNodes = new THREE.Group();
  const nodeGeo = new THREE.SphereGeometry(0.085, 14, 14);
  const nodeMat = new THREE.MeshBasicMaterial({ color: 0xf2e3c6 });
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const node = new THREE.Mesh(nodeGeo, nodeMat);
    node.position.set(Math.cos(angle) * 2.65, Math.sin(angle) * 2.65, 0);
    orbitNodes.add(node);
  }
  outerRing.add(orbitNodes);

  sonarGroup.add(outerRing, midRing, innerRing, coreCrystal, coreWire);

  // ---------------------------------------------------------------------------
  // 3. Bioluminescent Ocean / Neural Particles
  // ---------------------------------------------------------------------------
  const particleCount = isMobile ? 550 : 1200;
  const pPositions = new Float32Array(particleCount * 3);
  const pScales = new Float32Array(particleCount);
  const pPhases = new Float32Array(particleCount);
  const pWarm = new Float32Array(particleCount);

  for (let i = 0; i < particleCount; i++) {
    const r = 4 + Math.random() * 44;
    const theta = Math.random() * Math.PI * 2;
    pPositions[i * 3] = Math.cos(theta) * r;
    pPositions[i * 3 + 1] = -0.5 + Math.random() * 14.5;
    pPositions[i * 3 + 2] = Math.sin(theta) * r - 6;

    pScales[i] = 0.55 + Math.random() * 1.45;
    pPhases[i] = Math.random() * Math.PI * 2;
    pWarm[i] = Math.random() > 0.72 ? 1.0 : 0.0;
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
  particleGeo.setAttribute('aScale', new THREE.BufferAttribute(pScales, 1));
  particleGeo.setAttribute('aPhase', new THREE.BufferAttribute(pPhases, 1));
  particleGeo.setAttribute('aWarm', new THREE.BufferAttribute(pWarm, 1));

  const particleUniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: pixelRatio },
    uPointer: { value: new THREE.Vector2(0, 0) },
    uScroll: { value: 0 },
  };

  const particleMat = new THREE.ShaderMaterial({
    vertexShader: PARTICLE_VERTEX_SHADER,
    fragmentShader: PARTICLE_FRAGMENT_SHADER,
    uniforms: particleUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const particleField = new THREE.Points(particleGeo, particleMat);
  scene.add(particleField);

  // ---------------------------------------------------------------------------
  // 4. 3D Milestone Beacons (visible & interactive in 3D Dive Mode)
  // ---------------------------------------------------------------------------
  const beaconsGroup = new THREE.Group();
  beaconsGroup.visible = false;
  scene.add(beaconsGroup);

  const beaconMeshes = BEACON_DATA.map((b) => {
    const g = new THREE.Group();
    g.position.copy(b.pos);

    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(0.95, 0.035, 14, 64),
      new THREE.MeshBasicMaterial({ color: 0xf2e3c6, transparent: true, opacity: 0.85 })
    );
    const orb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.42, 0),
      new THREE.MeshStandardMaterial({
        color: 0x66a6ff,
        emissive: 0x1f57d6,
        emissiveIntensity: 0.9,
        roughness: 0.15,
        metalness: 0.4,
      })
    );
    // Vertical sonar beam down into the ocean
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.02, 4.4, 8),
      new THREE.MeshBasicMaterial({ color: 0x66a6ff, transparent: true, opacity: 0.35 })
    );
    beam.position.y = -2.2;

    g.add(halo, orb, beam);
    beaconsGroup.add(g);
    return { data: b, group: g, halo, orb };
  });

  // ---------------------------------------------------------------------------
  // State, Controls & Interaction
  // ---------------------------------------------------------------------------
  const clock = new THREE.Clock();
  const pointerTarget = new THREE.Vector2(0, 0);
  const pointerCurrent = new THREE.Vector2(0, 0);
  const raycaster = new THREE.Raycaster();
  const waterPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 1.1);
  const hitPoint = new THREE.Vector3();

  let scrollProgress = 0;
  let smoothScroll = 0;
  let diveMode = false;
  let diveBlend = 0;

  // Orbit parameters for Dive Mode
  let orbitTheta = 0.0;
  let orbitPhi = 0.36;
  let orbitRadius = 18.5;
  let targetTheta = 0.0;
  let targetPhi = 0.36;
  let targetRadius = 18.5;
  let dragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragMoved = 0;

  // Background color interpolation
  const bgHero = new THREE.Color(0x0b3aa4);
  const bgMid = new THREE.Color(0x061d5e);
  const bgAbyss = new THREE.Color(0x030e2e);
  const bgCurrent = new THREE.Color();

  // DOM Beacon pin map
  const pinMap = new Map();
  document.querySelectorAll('.beacon-pin[data-beacon]').forEach((el) => {
    pinMap.set(el.getAttribute('data-beacon'), el);
  });

  function triggerRipple(x, z, strength = 1.0) {
    const t = oceanUniforms.uTime.value;
    ripples[rippleCursor].set(x, z, t, strength);
    rippleCursor = (rippleCursor + 1) % ripples.length;
  }

  let lastHoverRipple = 0;
  function handlePointerMove(e) {
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = -(e.clientY / window.innerHeight) * 2 + 1;
    pointerTarget.set(nx, ny);

    if (diveMode && dragging) {
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragMoved += Math.abs(dx) + Math.abs(dy);
      targetTheta -= dx * 0.0055;
      targetPhi = Math.max(0.14, Math.min(0.88, targetPhi + dy * 0.0042));
      return;
    }

    // Subtle pointer wake ripples on the hero or in dive mode
    const now = performance.now();
    if ((diveMode || window.scrollY < window.innerHeight * 0.85) && now - lastHoverRipple > 240) {
      raycaster.setFromCamera(pointerTarget, camera);
      if (raycaster.ray.intersectPlane(waterPlane, hitPoint)) {
        if (hitPoint.length() < 34) {
          triggerRipple(hitPoint.x, hitPoint.z, diveMode ? 0.45 : 0.28);
          lastHoverRipple = now;
        }
      }
    }
  }

  function handlePointerDown(e) {
    if (!diveMode) return;
    if (e.target !== canvas) return;
    dragging = true;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragMoved = 0;
  }

  function handlePointerUp(e) {
    if (!diveMode) return;
    if (dragging && dragMoved < 8) {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(new THREE.Vector2(nx, ny), camera);
      if (raycaster.ray.intersectPlane(waterPlane, hitPoint)) {
        triggerRipple(hitPoint.x, hitPoint.z, 1.35);
      }
    }
    dragging = false;
  }

  function handleWheel(e) {
    if (!diveMode) return;
    e.preventDefault();
    targetRadius = Math.max(10.5, Math.min(28, targetRadius + e.deltaY * 0.01));
  }

  // Click anywhere in hero triggers a subtle sonar ripple
  window.addEventListener('pointermove', handlePointerMove, { passive: true });
  canvas.addEventListener('pointerdown', handlePointerDown);
  window.addEventListener('pointerup', handlePointerUp);
  canvas.addEventListener('wheel', handleWheel, { passive: false });

  window.addEventListener('click', (e) => {
    if (diveMode) return;
    if (window.scrollY > window.innerHeight * 1.1) return;
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(new THREE.Vector2(nx, ny), camera);
    if (raycaster.ray.intersectPlane(waterPlane, hitPoint)) {
      triggerRipple(hitPoint.x, hitPoint.z, 0.95);
    }
  });

  // Resize handler
  function handleResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    const pr = Math.min(window.devicePixelRatio || 1, w < 768 ? 1.5 : 2);
    renderer.setPixelRatio(pr);
    particleUniforms.uPixelRatio.value = pr;
  }
  window.addEventListener('resize', handleResize);

  // Initial ambient ripple pulse on load
  setTimeout(() => triggerRipple(0, -3.5, 1.15), 400);

  // ---------------------------------------------------------------------------
  // Render Loop
  // ---------------------------------------------------------------------------
  const tempVec = new THREE.Vector3();
  const lookTarget = new THREE.Vector3(0, 0.4, -3.5);
  let rafId = 0;

  function animate() {
    rafId = requestAnimationFrame(animate);

    const delta = Math.min(clock.getDelta(), 0.05);
    const elapsed = reducedMotion ? 0.6 : oceanUniforms.uTime.value + delta;

    oceanUniforms.uTime.value = elapsed;
    particleUniforms.uTime.value = elapsed;

    // Smooth scroll & dive interpolation
    smoothScroll += (scrollProgress - smoothScroll) * 0.075;
    diveBlend += ((diveMode ? 1 : 0) - diveBlend) * 0.065;

    oceanUniforms.uScroll.value = smoothScroll;
    oceanUniforms.uDive.value = diveBlend;
    particleUniforms.uScroll.value = smoothScroll;

    pointerCurrent.lerp(pointerTarget, 0.06);
    particleUniforms.uPointer.value.copy(pointerCurrent);

    // Background & fog depth color transition
    if (smoothScroll < 0.5) {
      bgCurrent.lerpColors(bgHero, bgMid, smoothScroll * 2);
    } else {
      bgCurrent.lerpColors(bgMid, bgAbyss, (smoothScroll - 0.5) * 2);
    }
    scene.background.copy(bgCurrent);
    scene.fog.color.copy(bgCurrent);

    // Camera choreography: Scroll-driven underwater glide blended with Dive Orbit
    const scrollCamX = pointerCurrent.x * 1.45 + Math.sin(smoothScroll * Math.PI) * 1.6;
    const scrollCamY = THREE.MathUtils.lerp(5.2, 2.5, smoothScroll) + pointerCurrent.y * 0.65;
    const scrollCamZ = THREE.MathUtils.lerp(13.8, 9.2, smoothScroll);

    orbitTheta += (targetTheta - orbitTheta) * 0.07;
    orbitPhi += (targetPhi - orbitPhi) * 0.07;
    orbitRadius += (targetRadius - orbitRadius) * 0.07;
    if (diveMode && !dragging && !reducedMotion) {
      targetTheta += delta * 0.055;
    }

    const orbitCamX = Math.sin(orbitTheta) * Math.cos(orbitPhi) * orbitRadius;
    const orbitCamY = Math.sin(orbitPhi) * orbitRadius + 1.8;
    const orbitCamZ = Math.cos(orbitTheta) * Math.cos(orbitPhi) * orbitRadius - 3.5;

    camera.position.set(
      THREE.MathUtils.lerp(scrollCamX, orbitCamX, diveBlend),
      THREE.MathUtils.lerp(scrollCamY, orbitCamY, diveBlend),
      THREE.MathUtils.lerp(scrollCamZ, orbitCamZ, diveBlend)
    );

    lookTarget.set(
      THREE.MathUtils.lerp(pointerCurrent.x * 0.6, 0, diveBlend),
      THREE.MathUtils.lerp(THREE.MathUtils.lerp(1.2, 0.2, smoothScroll), 1.4, diveBlend),
      -3.5
    );
    camera.lookAt(lookTarget);
    oceanUniforms.uCameraPos.value.copy(camera.position);

    // Animate 3D Sonar Core — subtly framed behind hero horizon, rises center-stage in Dive Mode
    const coreBob = Math.sin(elapsed * 0.9) * 0.26;
    const baseY = THREE.MathUtils.lerp(1.15, 2.2, diveBlend);
    sonarGroup.position.y = THREE.MathUtils.lerp(baseY, 1.55, smoothScroll * (1 - diveBlend)) + coreBob;
    sonarGroup.position.z = THREE.MathUtils.lerp(-5.8, -3.5, diveBlend);
    const coreScale = THREE.MathUtils.lerp(0.86, 1.18, diveBlend);
    sonarGroup.scale.setScalar(coreScale);

    outerRing.rotation.x = Math.PI * 0.38 + Math.sin(elapsed * 0.35) * 0.14 + pointerCurrent.y * 0.18;
    outerRing.rotation.z = elapsed * 0.22 + smoothScroll * 2.2;

    midRing.rotation.y = elapsed * 0.42 + pointerCurrent.x * 0.35;
    midRing.rotation.x = Math.PI * 0.24 + Math.cos(elapsed * 0.4) * 0.18;

    innerRing.rotation.x = -elapsed * 0.55;
    innerRing.rotation.y = elapsed * 0.32;

    coreCrystal.rotation.y = elapsed * 0.48;
    coreCrystal.rotation.x = elapsed * 0.26;
    coreWire.rotation.y = -elapsed * 0.34;
    coreWire.rotation.z = elapsed * 0.2;

    // Beacons animation & 2D screen projection in Dive Mode
    beaconsGroup.visible = diveBlend > 0.08;
    if (beaconsGroup.visible) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      beaconMeshes.forEach((bm, idx) => {
        const yFloat = bm.data.pos.y + Math.sin(elapsed * 1.2 + idx * 1.8) * 0.32;
        bm.group.position.y = yFloat;
        bm.halo.rotation.y = elapsed * 0.8 + idx;
        bm.halo.rotation.x = Math.PI * 0.35;
        bm.orb.rotation.y = -elapsed * 1.1;
        bm.group.scale.setScalar(diveBlend);

        const pin = pinMap.get(bm.data.id);
        if (pin) {
          tempVec.set(bm.data.pos.x, yFloat + 1.15, bm.data.pos.z);
          tempVec.project(camera);
          const behind = tempVec.z > 1;
          const sx = (tempVec.x * 0.5 + 0.5) * w;
          const sy = (-tempVec.y * 0.5 + 0.5) * h;
          pin.style.transform = `translate(-50%, -50%) translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0)`;
          pin.style.opacity = behind ? '0' : String(Math.min(1, diveBlend * 1.25));
          pin.style.pointerEvents = !behind && diveBlend > 0.5 ? 'auto' : 'none';
        }
      });
    }

    renderer.render(scene, camera);
  }

  animate();

  // Pause rendering when tab is hidden to save GPU/battery
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(rafId);
    } else {
      clock.getDelta();
      animate();
    }
  });

  return {
    setScrollProgress(p) {
      scrollProgress = Math.max(0, Math.min(1, p));
    },
    triggerRipple,
    enterDiveMode() {
      diveMode = true;
      targetTheta = 0.22;
      targetPhi = 0.36;
      targetRadius = 18.5;
      triggerRipple(0, -3.5, 1.5);
    },
    exitDiveMode() {
      diveMode = false;
      dragging = false;
    },
    focusBeacon(id) {
      const idx = BEACON_DATA.findIndex((b) => b.id === id);
      if (idx === -1) return;
      const b = BEACON_DATA[idx];
      triggerRipple(b.pos.x, b.pos.z, 1.45);
      targetTheta = Math.atan2(b.pos.x, b.pos.z + 3.5) * 0.55;
      targetPhi = 0.34;
      targetRadius = 15.5;
    },
    isDiveMode: () => diveMode,
    beacons: BEACON_DATA,
  };
}
