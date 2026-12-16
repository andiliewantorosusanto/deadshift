'use strict';
// Light presets are shared with the GLSL shaders. Floor order is independent.
const layouts = {
  lobby: { build: reception, light: 1 },
  gates: { build: interior, light: 2 },
  laundry: { build: interior, light: 2 },
  infirmary: { build: interior, light: 4 },
  service: { build: interior, light: 2 },
  ballroom: { build: interior, light: 2 },
  blackout: { build: interior, light: 7 },
  maintenance: { build: interior, light: 2 },
  quarantine: { build: interior, light: 2 },
  lounge: { build: interior, light: 4 },
  penthouse: { build: interior, light: 2 },
  roof: { build: roof, light: 12 },
};
