export const OCEAN_VERTEX_SHADER = /* glsl */ `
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

    // Smooth finite-difference analytical normal (zero triangular faceting)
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
    vRippleGlow = clamp(rEnergy, 0.0, 1.5);
    vRadialRing = rCrest;
    vDist = length(p);

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const OCEAN_FRAGMENT_SHADER = /* glsl */ `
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

    vec3 abyss = vec3(0.012, 0.052, 0.175);
    vec3 deepBlue = vec3(0.026, 0.125, 0.395);
    vec3 royalBlue = vec3(0.043, 0.227, 0.643);
    vec3 brightBlue = vec3(0.115, 0.345, 0.835);
    vec3 cyanGlow = vec3(0.365, 0.635, 0.990);
    vec3 sandHighlight = vec3(0.949, 0.890, 0.776);

    float hNorm = clamp((vElevation + 0.85) / 1.9, 0.0, 1.0);

    vec3 baseCol = mix(abyss, royalBlue, smoothstep(0.06, 0.80, hNorm));
    baseCol = mix(baseCol, deepBlue, uScroll * 0.36);
    baseCol = mix(baseCol, brightBlue, smoothstep(0.60, 0.98, hNorm) * 0.55);

    // Liquid caustic lattice
    float c = caustic(vWorldPos.xz, uTime);
    baseCol += cyanGlow * c * (0.14 + uDive * 0.10);

    // Signature concentric tide ring crests
    float ringBand = smoothstep(0.32, 0.96, vRadialRing);
    baseCol = mix(baseCol, mix(cyanGlow, sandHighlight, 0.52), ringBand * 0.30);

    // Crisp luminous sonar ripple rings (never blown out into a flat white pool)
    float rippleRing = smoothstep(0.18, 0.95, vRippleGlow);
    baseCol += mix(cyanGlow, sandHighlight, 0.48) * rippleRing * 0.36;

    // Specular sheen & Fresnel
    vec3 lightDir = normalize(vec3(0.38, 0.72, -0.58));
    vec3 halfDir = normalize(lightDir + viewDir);
    float spec = pow(max(dot(normal, halfDir), 0.0), 72.0);
    baseCol += mix(cyanGlow, sandHighlight, 0.55) * spec * (0.36 + uDive * 0.14);
    baseCol += mix(brightBlue, cyanGlow, 0.42) * fresnel * 0.38;

    // Seamless horizon fog into deep cobalt sky
    float fogFactor = smoothstep(15.0, 54.0, vDist);
    vec3 horizonColor = mix(vec3(0.036, 0.165, 0.510), vec3(0.014, 0.062, 0.210), uScroll * 0.78);
    vec3 finalCol = clamp(mix(baseCol, horizonColor, fogFactor), 0.0, 0.92);

    gl_FragColor = vec4(finalCol, 1.0);
  }
`;

export const PARTICLE_VERTEX_SHADER = /* glsl */ `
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

    pos.x += sin(uTime * 0.28 + aPhase + pos.y * 0.4) * 0.65;
    pos.y += cos(uTime * 0.34 + aPhase * 1.3 + pos.x * 0.25) * 0.42;
    pos.z += sin(uTime * 0.22 + aPhase * 0.7) * 0.45;

    pos.x += uPointer.x * 0.65 * (0.4 + aScale * 0.4);
    pos.y += uPointer.y * 0.45 * (0.4 + aScale * 0.4);

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float depthScale = 128.0 / max(-mvPos.z, 2.0);
    gl_PointSize = aScale * depthScale * uPixelRatio;

    float twinkle = 0.52 + 0.48 * sin(uTime * 1.45 + aPhase * 3.1);
    vAlpha = twinkle * (0.58 + uScroll * 0.28) * smoothstep(56.0, 8.0, -mvPos.z);
    vWarm = aWarm;
  }
`;

export const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  varying float vAlpha;
  varying float vWarm;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float glow = smoothstep(0.5, 0.04, d);
    vec3 cyan = vec3(0.58, 0.84, 1.25);
    vec3 sand = vec3(1.18, 1.08, 0.90);
    vec3 col = mix(cyan, sand, vWarm);
    gl_FragColor = vec4(col, glow * vAlpha);
  }
`;

export const SHAFT_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const SHAFT_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPhase;
  varying vec2 vUv;

  void main() {
    float horiz = smoothstep(0.0, 0.45, vUv.x) * smoothstep(1.0, 0.55, vUv.x);
    float vert = smoothstep(0.0, 0.75, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
    float shimmer = 0.65 + 0.35 * sin(uTime * 0.45 + uPhase + vUv.y * 2.5);
    float alpha = horiz * vert * shimmer * 0.095;
    vec3 col = mix(vec3(0.32, 0.62, 1.0), vec3(0.95, 0.89, 0.78), vUv.y * 0.45);
    gl_FragColor = vec4(col, alpha);
  }
`;
