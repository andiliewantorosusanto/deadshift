# Deadshift • Afterdark

[Play in your browser](https://andiliewantorosusanto.github.io/deadshift/)

Choose **Start → Reception → Deploy** for the full run. Start at Hotel Orison reception and climb twelve floors to the rooftop. Reach the marked lift at the end of each combat floor. Gear and health carry over. Each ascent adds 8 points and restores up to 12 HP.

| Floor | Objective |
| --- | --- |
| 01 Reception | Cross the courtyard park and enter the north lift |
| 02 Fire doors | Stay in each door ring for 5 and 7 seconds. Stepping out pauses progress |
| 03 Laundry | Jump onto three marked carts while fighting |
| 04 Infirmary | Heal and shop for 30 seconds |
| 05 Room service | Return two batteries to the central station, one at a time |
| 06 Ballroom | Defeat 12 infected |
| 07 Blackout | Restore three circuits to light the suites |
| 08 Maintenance | Land on three platforms and activate ventilation |
| 09 Quarantine | Find two access items and hold the door controls |
| 10 Sky lounge | Heal and shop for 25 seconds |
| 11 Penthouse | Activate two transmitters and survive a 20-second lockdown |
| 12 Rooftop | Call for rescue, survive 35 seconds and enter the boarding ring |

The recovery floors heal 7 HP per second, even in the shop. Their countdown continues while shopping. Close the shop and press E to leave early. Elsewhere the shop pauses the action.

The head is the only weak point for every enemy. Headshots kill only the zombie hit. Chain ruptures within 1.55 seconds for a streak. Each firearm keeps its own ammo count when you switch.

## Run economy

Carry two guns plus the permanent knife. Start with a Glock 17, 15 loaded and 30 in reserve. A kill pays 1 point, a headshot kill pays 2 total, and each ascent pays 8. Purchases and points reset on a new run.

Press **B** to pause and shop. Select with **1–6** or the wheel. **Enter** or left click buys and equips. **B** returns to play. The other keys apply immediately to the selected item.

| Key | Action | Price |
| --- | --- | --- |
| D | Add 35% of base damage per level | 10 then 20 |
| V | Increase projectile speed by 75% | 10 |
| M | Install the signature modifier | 15 |
| A | Add one magazine to reserve, capped at three | See below |
| X twice | Sell a gun and discard all its ammo | Refund 60% of base value plus 60% of installed upgrades |

New purchases arrive loaded with zero reserve. The HUD shows loaded / reserve. Reloads draw from reserve, including partial refills. A shot in flight retains its original upgrades when you switch. The knife takes damage and signature upgrades only.

| Slot | Weapon | Value | Ammo pack | Signature modifier |
| --- | --- | --- | --- | --- |
| 1 | AK-47 | 30 | 30 for 5 | Last Rites finishes enemies left at 25% health or less |
| 2 | M4 | 50 | 30 for 5 | Crescendo doubles the third shot of a burst |
| 3 | Glock 17 | 15 | 15 for 3 | Bounty adds 1 point per headshot kill |
| 4 | Butterfly knife | Permanent | — | Siphon restores 18 HP per kill instead of 8 |
| 5 | Wisp | 25 | 24 for 4 | Winter slows a target by 75% for two seconds |
| 6 | Gravebell | 40 | 6 for 4 | Toll doubles damage against full-health enemies |

## Controls

Use a desktop browser with WebGL 2 and hardware acceleration. Allow mouse capture after deployment.

Choose Vale, Ash or Rook with the arrows under the 3D portrait or the keyboard’s left and right arrows. Your choice changes your first-person clothing. All survivors have the same abilities. The title camera circles a random location. Choose **Start** to preview each entry point and **Deploy** to begin.

Reception starts on floor 1. Ballroom starts on floor 6 and Rooftop goes straight to extraction on floor 12. Each route starts with fresh gear and zero points. Retry starts at your selected entry point.

**Settings** controls volume, mouse sensitivity, render scale and menu motion. Settings and survivor selection are saved in this browser when local storage is available. Escape backs out of settings or map selection. From pause, Resume preserves your run and Main menu ends it after confirmation.

| Action | Control |
| --- | --- |
| Move and sprint | WASD and left Shift |
| Look | Mouse or arrow keys |
| Fire | Left click or H |
| Jump | Space |
| Leave recovery early | E |
| Focus | Right click |
| Toggle flashlight | F |
| Reload | R |
| Switch weapons | 1–6 or mouse wheel |
| Inspect the current weapon | V |
| Pause | Escape |
| Diagnostics | F3 |
| Cycle resolution | F4 |
| Spawn five enemies with diagnostics on | F6 |

## Local development

From the project folder, run `python -m http.server 8000 --bind 127.0.0.1` and open http://127.0.0.1:8000/. No package install or build step is required.

Run `node tools/check.cjs` with Node 18 or newer to check the catalogs, browser startup, combat, navigation, objectives and project guides. The startup test uses graphics stubs. Check the live game separately for visual quality and performance.

## Extending the game

Read the [project guidelines](AGENTS.md) and [architecture and test guide](docs/architecture.md). The repository includes four Codex skills.

| Task | Guide | Starting point |
| --- | --- | --- |
| Map or floor | [deadshift-map](.agents/skills/deadshift-map/SKILL.md) | [Campaign](src/content/campaign.js) |
| Game weapon or modifier | [deadshift-weapon](.agents/skills/deadshift-weapon/SKILL.md) | [Item catalog](src/content/weapons.js) |
| Zombie type | [deadshift-zombie](.agents/skills/deadshift-zombie/SKILL.md) | [Infected catalog](src/content/zombies.js) |
| Mechanic or objective | [deadshift-mechanic](.agents/skills/deadshift-mechanic/SKILL.md) | [Simulation](src/systems/simulation.js) |

For example, ask Codex to use `$deadshift-map` and `$deadshift-mechanic` to add a flooded archive where players return a missing ledger. The skills stay in this checkout and are also readable as ordinary Markdown.
