---
name: deadshift-zombie
description: Design a new Deadshift infected archetype, movement behavior, attack tell, appearance or weakness and integrate it into floor encounters.
---

# Build a Deadshift infected type

Read AGENTS.md and docs/architecture.md. Give the infected a recognizable silhouette, a readable warning and a way for the player to react. Example — a porter that pauses, leans and rushes, then spends a moment recovering.

## Implementation

1. Append an ID and complete named record to `src/content/zombies.js`. Choose firstFloor, pace, health, height, build, damage, lean and existing skin and uniform values. Check the wave pool and scripted arrivals in `src/systems/tower.js`.
2. Initialize individual timers in `src/enemies/behavior.js`. Use seconds. Respect stun, death, navigation, closed gates, recovery floors and attack cooldowns. Give the player time to see a windup before damage.
3. Pose the body in `src/enemies/pose.js`. Use the same transforms for the visible head and critical volume. Keep single-target headshots and avoid portrait overlays or outlines. Check the profile and frontal silhouette.
4. Prefer the shared rig in `src/enemies/model.js`. If geometry changes, edit `tools/sculpt.cjs`, rebuild with `node tools/sculpt.cjs` and review the GLB, joint order, weights and pivots together. Avoid per-enemy texture or mesh allocations.

## Verification

Run `node tests/infected.cjs` and `node tools/check.cjs`. Add tests for the distinctive behavior, interruption and recovery. Check doorway pursuit, crowds, side views, hit reactions and death in a WebGL session. Record the first encounter and counterplay in README.md.
