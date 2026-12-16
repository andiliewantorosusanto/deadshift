# Deadshift • Afterdark

[Play in your browser](https://andiliewantorosusanto.github.io/deadshift/)

A single-player survival shooter set at Hotel Orison. Follow the courtyard paths to the first relay, then visit rooms 105 and 111 and return to reception. The ground floor is playable. Upper balconies are scenery. Stand inside each relay ring to charge it, then hold the extraction pad. The head is the only weak point for every enemy. Headshots kill only the zombie hit. Chain ruptures within 1.55 seconds for a streak. Each firearm keeps its own ammo count when you switch.

## Run economy

Start with the Glock 17 and butterfly knife. Each kill earns 1 point, or 2 total for a headshot. Press B to pause and shop. Use 1–4 to buy and equip, or scroll and click. Press B again to cancel. Purchases last for the run. Switching is free and keeps each weapon’s stats and remaining ammo.

| Slot | Item | Cost | Game effect |
| --- | --- | --- | --- |
| 1 | AK-47 | 4 | Continuous fire and longer stagger |
| 2 | M4 | 7 | Three-shot burst per tap |
| 3 | Glock 17 | Starter | Single shot per tap, refunded on a headshot |
| 4 | Butterfly knife | Starter | Restore 8 health per kill, capped at 100 |

## Controls

Use a desktop browser with WebGL 2 and hardware acceleration. Select **Deploy** and allow mouse capture.

| Action | Control |
| --- | --- |
| Move and sprint | WASD and left Shift |
| Look | Mouse or arrow keys |
| Fire | Left click or Space |
| Focus | Right click |
| Toggle flashlight | F |
| Reload | R |
| Switch weapons | 1 AK-47, 2 M4, 3 Glock 17, 4 butterfly knife, or mouse wheel |
| Inspect the current weapon | V |
| Pause | Escape |
| Diagnostics | F3 |
| Cycle resolution | F4 |
| Spawn five enemies with diagnostics on | F6 |

## Local development

From the project folder, run `python -m http.server 8000 --bind 127.0.0.1` and open http://127.0.0.1:8000/. No package install or build step is required.

- `index.html` and `style.css` contain the menu and canvas layout.
- `src/renderer.js` sets up WebGL, materials, textures and batched meshes.
- `src/world.js` builds the hotel, park, fixtures, enemy types and initial state.
- `src/lighting.js` shares local lights, flashlight falloff, fog and lightning between the environment and infected shaders.
- `src/navigation.js` handles collisions, line of sight and the shared distance field. Run `node tests/hotel.cjs` to check the 48 routes from spawn points to objectives.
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
