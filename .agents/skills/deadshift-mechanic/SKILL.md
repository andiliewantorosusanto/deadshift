---
name: deadshift-mechanic
description: Implement or revise Deadshift gameplay rules, objectives, progression, controls, movement, economy, timers or interactions across game systems.
---

# Add a Deadshift mechanic

Read AGENTS.md and docs/architecture.md. State the trigger, state owner, feedback, success, failure and reset condition. Example — a timed power outage that suspends the lights until a generator restarts.

## Implementation

1. Choose the smallest owner. Use `src/systems/run.js` for a run, `src/systems/tower.js` for floor and objective state, and an individual enemy or item for local effects. Decide what survives a stair crossing, pause, shop visit and retry.
2. Advance rules once per simulation step in `src/systems/simulation.js` or its owner. Use seconds. Choose whether impact slowdown affects the timer. Check the separate recovery timer in `src/main.js` for double updates.
3. For an objective, define its task in `src/content/campaign.js`, implement completion and progress in Tower, and update the kind checks in `tests/content.cjs`. Handle leaving and reentering a trigger, rebuilding collisions and repeated completion. Use the map skill when geometry changes.
4. Bind controls in `src/ui/input.js`. Update `src/ui/hud.js` and explain the action, remaining time or cost. Keep render code free of reward and damage mutations. Register any new runtime file once in index.html.

## Verification

Write a test covering the ordinary path, a failed attempt, an interrupted action, repeated input and reset. Test different time steps, including the 0.06 second frame cap. Check the shop, pause, floor transition and final extraction. Run `node tools/check.cjs` and update README.md with controls and outcomes.
