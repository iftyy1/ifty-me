import * as THREE from 'three';

/**
 * Mutable 60fps bridge between DOM/GSAP scroll events and the React Three Fiber scene.
 * Avoids React re-renders on every pointer or scroll frame.
 */
export interface OceanBridge {
  scrollProgress: number;
  scrollVelocity: number;
  pointer: THREE.Vector2;
  ripples: THREE.Vector4[];
  rippleCursor: number;
  elapsed: number;
  triggerRipple: (x: number, z: number, strength?: number) => void;
}

export const oceanBridge: OceanBridge = {
  scrollProgress: 0,
  scrollVelocity: 0,
  pointer: new THREE.Vector2(0, 0),
  ripples: Array.from({ length: 8 }, () => new THREE.Vector4(0, 0, -99, 0)),
  rippleCursor: 0,
  elapsed: 0,
  triggerRipple(x: number, z: number, strength = 1.0) {
    this.ripples[this.rippleCursor].set(x, z, this.elapsed, strength);
    this.rippleCursor = (this.rippleCursor + 1) % this.ripples.length;
  },
};
