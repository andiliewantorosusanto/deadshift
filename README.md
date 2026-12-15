# Deadshift • Afterdark

[Play in your browser](https://andiliewantorosusanto.github.io/deadshift/)

A single-player survival shooter set in Kiln 09. Stand inside each relay ring to charge it, then hold the extraction pad. The head is the only weak point for every enemy. Headshots trigger a rupture that damages nearby enemies and advances the shared arsenal tier. Chain ruptures within 1.55 seconds for a streak. Each firearm keeps its own ammo count when you switch.

## Controls

Use a desktop browser with WebGL 2 and hardware acceleration. Select **Deploy** and allow mouse capture.

| Action | Control |
| --- | --- |
| Move and sprint | WASD and left Shift |
| Look | Mouse or arrow keys |
| Fire | Left click or Space |
| Focus | Right click |
| Reload | R |
| Switch weapons | 1 AK-47, 2 M4, 3 pistol, 4 butterfly knife, or mouse wheel |
| Inspect the current weapon | V |
| Pause | Escape |
| Diagnostics | F3 |
| Cycle resolution | F4 |
| Spawn five enemies with diagnostics on | F6 |

## Local development

From the project folder, run `python -m http.server 8000 --bind 127.0.0.1` and open http://127.0.0.1:8000/. No package install or build step is required.

- `index.html` and `style.css` contain the menu and canvas layout.
- `src/renderer.js` sets up WebGL, materials, textures and batched meshes.
- `src/world.js` defines the level, enemy types, poses and initial state.
- `src/infected.js` drives the 17 bones, stance and swing phases, attack, jaw and hit volumes.
- `src/model.js` loads `assets/infected.glb` once and skins it on the GPU. All five types share the mesh. Their proportions and materials are set in the shader.
- Run `node tools/sculpt.cjs` to regenerate the GLB after editing its cross sections, facial features or joint weights. The GLB stores the rest pose. Animation and surface textures are applied by the game.
- `src/rig.js` draws instanced 3D parts in camera space.
- `src/player.js` defines arms, gloves and legs.
- `src/equipment.js` draws the four weapon models and their moving parts.
- `src/animation.js` blends locomotion, recoil, focus, inspection and reload poses.
- `src/game.js` handles simulation, combat and rendering.
- `src/interface.js` contains the HUD, controls and animation loop.
- `assets/` contains the original AI-generated cover and texture sheets.

The scripts share a browser context and load in the order listed. Keep all asset URLs relative so the game runs under the repository path.
`node tests/animation.cjs` runs animation and combat transition tests without a browser.

Run `node tests/infected.cjs` to check moving head and body hits for all five types.
