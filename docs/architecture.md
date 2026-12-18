# Working on Deadshift

The game runs directly from GitHub Pages. Run `python -m http.server 8000 --bind 127.0.0.1` in the checkout and open [the local game](http://127.0.0.1:8000/) in a WebGL 2 browser. Use Node 18 or newer for checks. No dependency installation or asset build is needed to play.

## Where to make changes

| Directory | Responsibility |
| --- | --- |
| `src/content/` | Game item records, infected definitions and ordered campaign tasks |
| `src/maps/` | Named layout registry, geometry helpers, lobby, interiors and rooftop |
| `src/engine/` | Transform math and spatial queries independent of WebGL |
| `src/render/` | Scene batches, GPU rig backend, shared lighting and frame composition |
| `src/enemies/` | Spawning and pursuit, pose and hit volumes, GLB loading and drawing |
| `src/player/` | First-person arms and view animation |
| `src/weapons/` | Inventory, prices, transaction logic, game input patterns and original item visuals |
| `src/systems/` | Run state, audio, combat, simulation, floor transitions and objectives |
| `src/ui/` | Input bindings, shop screen and HUD |
| `assets/` | Runtime textures, cover, icon and infected GLB |
| `tools/` | Mesh generator and check runner |

## Runtime boundaries

1. The ordered script list in `index.html` is the loading manifest. These are classic scripts in a shared global scope. Use a unique top-level name or local closure. An initializer that reads another file needs that file loaded first. Keep `src/main.js` last.
2. Startup waits for textures and the GLB before rendering the menu. Start calls `reset()` in `src/systems/run.js`. That resets the view, inventory and campaign. Walking through a sealed landing calls `Tower.enter(level,true)`. The overlapping corridor in `src/maps/passage.js` rebases the active floor by 46 m forward and 4 m upward. Test continuity using `Tower.distance` and `Tower.altitude`.
3. `Tower.build()` resets navigation, spawn entries, lights and instance batches. The named builder writes the new layout, then `bake()` saves static instances. Moving objects are appended by `Tower.draw()` after restoring those batches each frame.
4. `tick()` controls pause and shop time. `step(dt)` in `src/systems/simulation.js` uses seconds. Impact slowdown affects world time. Keep the separate timed recovery path when the shop is open.
5. `render()` draws the world and infected, then the first-person rig and HUD. `Rig` math is available in tests without GL. The renderer adds GPU methods at startup.

## Extending the catalogs

Floor numbers are one-based. `floors[0]` is reserved. A floor has a title, layout key and ordered tasks. Tasks use `[kind, x, z, label, optionalDurationOrCount]`. A layout has a build function and a lighting preset. A new floor may reuse an existing layout when the objectives match the geometry.

Weapons and infected are zero-based. Their string IDs are for identification. Some specialty effects, models and starter choices still use catalog indices. Weapon records assign the input slot separately with `slot` (1 primary, 2 secondary, 3 knife). Append records and review those branches. A new record supplies data, while a new behavior needs executable code and tests. Shared game values live in the catalogs. Never write remaining ammo, enemy health or purchase state back into a definition.

## Verification

Run `node tools/check.cjs`. The runner discovers top-level `tests/*.cjs` files, each in an isolated Node process. Use a targeted command such as `node tests/tower.cjs` during iteration.

| Check | What it covers |
| --- | --- |
| content | Unique IDs, numeric fields, supported objectives, layouts and shop restrictions |
| boot | Real entry script order, asset presence, all floors, shop timers and item rendering with stubbed graphics |
| hotel and tower | Lobby navigation, gates, jumps, objective transitions, recovery and extraction |
| animation and infected | Transactions, timing, swaps, modifiers, projectile travel and animated hit volumes |
| guides | Project skill names, descriptions, required sections and local references |

For a visual change, check the game in a WebGL 2 browser. Inspect bright and dark views with F, check F3 diagnostics, then use F6 with diagnostics on to stress the crowd. Compare frame times at the same resolution and camera position. Check F4 resolution changes and a narrow viewport. Simulated renders do not measure GPU speed or verify shader output.
