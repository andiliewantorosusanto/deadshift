---
name: deadshift-weapon
description: Create an original fictional Deadshift game weapon, add a signature modifier or rebalance the in-game armory, ammo and point economy.
---

# Build a Deadshift game item

Read AGENTS.md and docs/architecture.md. Define one play style, a drawback and a visible reward. For example, a spectral lantern could spend charges to mark a single infected and pay a bonus for maintaining the mark. Keep all tuning in game units.

## Implementation

1. Append a unique ID to `src/content/weapons.js`. Use a complete existing record for the schema. Decide the point cost, input slot, head multiplier, display copy, animation profile and signature effect. Keep resale an integer, for example 25 base points return 15. Avoid changing existing indices.
2. Review `src/weapons/loadout.js` for input, inventory and purchase behavior. Keep stats and traits innate, reserves unlimited and resale at 60% of base cost. Enforce safe-zone transactions and one item per slot. Reject unaffordable, duplicate or over-capacity purchases without changing the balance.
3. Give new effects a dedicated path in `src/systems/combat.js`. Snapshot the effect when creating a projectile. Keep a single target and wall occlusion. Make sure swapping or selling cannot transfer an in-flight reward. Review audio dispatch before introducing a new index.
4. Give the item an original silhouette in `src/weapons/models.js`. Check `src/player/view.js`, `src/ui/shop.js` and `src/ui/input.js` for slot assumptions, animation state, keyboard selection and page visibility. Update the menu and README.

## Verification

Run `node tests/animation.cjs` and `node tools/check.cjs`. Add cases for the new base behavior, modifier, headshot multiplier, unlimited reloads, swapping, sale and repurchase. Test buying the item with exactly enough points and with one point missing. Inspect it in the shop and in motion.
