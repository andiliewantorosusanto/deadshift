# Deadshift • Afterdark

[Play in your browser](https://andiliewantorosusanto.github.io/deadshift/)

A single-player survival shooter set in Kiln 09. Stand inside each relay ring to charge it, then hold the extraction pad. Orange wounds trigger a rupture that damages nearby enemies and speeds up weapon evolution.

## Controls

Use a desktop browser with WebGL 2 and hardware acceleration. Select **Deploy** and allow mouse capture.

| Action | Control |
| --- | --- |
| Move and sprint | WASD and left Shift |
| Look | Mouse or arrow keys |
| Fire | Left click or Space |
| Focus | Right click |
| Reload | R |
| Pause | Escape |
| Diagnostics | F3 |
| Cycle resolution | F4 |
| Spawn five enemies with diagnostics on | F6 |

## Local development

From the project folder, run `python -m http.server 8000 --bind 127.0.0.1` and open http://127.0.0.1:8000/. No package install or build step is required.

- `index.html` and `style.css` contain the menu and canvas layout.
- `src/renderer.js` sets up WebGL, materials, textures and batched meshes.
- `src/world.js` defines the level, enemy types, poses and initial state.
- `src/game.js` handles simulation, combat and rendering.
- `src/interface.js` contains the HUD, controls and animation loop.
- `assets/` contains the original AI-generated cover, texture sheets and first-person artwork.

The four scripts share a browser context and load in the order listed. Keep all asset URLs relative so the game runs under the repository path.
