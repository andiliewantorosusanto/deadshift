---
name: deadshift-map
description: Add or revise a playable Deadshift floor, room layout, traversal route, lighting theme or extraction area. Use with deadshift-mechanic when an objective introduces a new rule.
---

# Build a Deadshift map

Read AGENTS.md and docs/architecture.md from the checkout root. Identify the entrance, player decision, first hazard, objective route and exit. Example request — add a flooded records archive before the penthouse.

## Implementation

1. Inspect `src/content/campaign.js` and `src/maps/layouts.js`. Reuse a layout for compatible tasks. For custom geometry add a named builder under `src/maps/`, load it in index.html before the layout registry and register its build function and light preset. The builder receives the layout key and open-door count.
2. Use the shared helpers in `src/maps/geometry.js`. Keep the spawn at (0, -13.45) clear and room interiors inside ±16. Reserve the center of both end walls for the stair passage. Register ceiling or window entries with clear landing space. Register solid props with Hotel.add or solid. Check all four corners, low obstacles and door clearance. Use rand for repeatable room decoration. Add entry points that remain reachable before and after each gate.
3. Insert the floor in the campaign and keep the rooftop last. For example, a new archive could use `['take', -7, 0, 'Collect the ledger']`, then `['drop', 6, 6, 'Return the ledger']`, then stairs. Confirm the coordinates against the actual builder. Review infected firstFloor values if floors shift.
4. Keep static props in the builder. Put moving props in `src/systems/tower.js` or a helper it calls. Match visible lamps to `src/render/lighting.js`. Use the mechanic guide for a new task kind.

## Verification

Run `node tests/tower.cjs` and `node tools/check.cjs`. Test the real walking path from entry to every task and the stair landing. Check an enemy route on each side of a gate. Verify lighting with the flashlight off and on. Document the floor and its objective in README.md.
