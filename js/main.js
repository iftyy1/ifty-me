import { createOceanWorld } from './ocean.js';
import { initMotion } from './motion.js';
import { initAgent } from './agent.js';
import { initTours } from './tours.js';

function boot() {
  window.__IFTY_BOOTED = true;
  const canvas = document.getElementById('ocean-canvas');
  const ocean = createOceanWorld(canvas);
  const motionApi = initMotion(ocean);
  initAgent(ocean);
  initTours(motionApi);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
