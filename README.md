# Deadshift • Afterdark

[Play in your browser](https://andiliewantorosusanto.github.io/deadshift/)

Choose **Start** to begin at Hotel Orison reception. Finish each floor’s objective, then climb the stairs between the green lights. A fire door seals behind you on the landing. The route is one-way. Health, gear, magazine counts and points carry over to the rooftop.

| Floor | Objective |
| --- | --- |
| 01 Reception | Cross the courtyard park and reach the north stairs |
| 02 Fire doors | Hold the two door controls for 5 and 7 seconds |
| 03 Laundry | Sprint from the cart onto a pipe, cross the duct and drop onto the manifold before jumping up to the catwalk |
| 04 Infirmary | Recover for up to 30 seconds |
| 05 Room service | Follow the east runner and wind around the desk to retrieve the suite key |
| 06 Ballroom | Defeat 12 infected of any type |
| 07 Blackout | Restore three circuits |
| 08 Maintenance | Jump from scaffold to truss, cross the duct and steam pipe and open the vents |
| 09 Quarantine | Retrieve two keys and unlock two doors |
| 10 Sky lounge | Recover for up to 25 seconds |
| 11 Penthouse | Run through the west gallery and carry the radio to the roof antenna |
| 12 Rooftop | Call for rescue, survive 35 seconds and board the helicopter |

Use Shift and Space to leap from the edge of each obstacle. A successful landing changes the task text. Recovery heals 7 HP per second, including while browsing the armory. E stops the healing timer early and unlocks the stairs.

## Encounters

Watch guest room windows, overhead hatches and rooftop vents. Fast infected can dodge sideways. A hit interrupts a sprint or dodge. Critical hits affect one target. Every kill counts, including a Skitter taken down with a single body shot.

| First floor | Infected | HP | Base pace |
| --- | --- | --- | --- |
| 1 | Husk | 90 | 1.18 |
| 1 | Feral | 70 | 2.35 |
| 2 | Warden | 185 | 0.86 |
| 4 | Bloat | 145 | 1.10 |
| 5 | Skitter | 25 | 3.95 |
| 6 | Reaper | 125 | 1.85 |
| 8 | Bellman | 330 | 0.67 |

## Armory

Press **B** on a sealed stair landing or in a recovery room. Use the wheel or up/down arrows to browse, Enter or click to buy and equip, X twice to sell for 60%, and B to close. Sell the weapon occupying a slot before replacing it. You start with a Glock 17 and the permanent knife. Firearms have unlimited reserves and still require reloads.

Every 50 damage actually dealt earns 1 PT. Partial progress carries across hits and targets. Headshots award an extra point even if the enemy survives. A Glock headshot gives a second bonus point. Each weapon has fixed stats and an innate trait.

| Key | Weapon | Price | Damage | Head | Trait |
| --- | --- | --- | --- | --- | --- |
| 1 | AK-47 | 30 | 49 | ×2.5 | Finishes targets left at or below 25% HP |
| 1 | M4 | 50 | 36 | ×2 | Third burst shot deals double damage |
| 1 | Wisp | 25 | 26 | ×3 | Slows targets by 75% for two seconds |
| 2 | Glock 17 | 15 | 54 | ×2 | Extra headshot point |
| 2 | Gravebell | 40 | 112 | ×1.5 | Double damage against full-health enemies |
| 3 | Butterfly knife | Permanent | 98 | ×1.5 | Kills restore 18 HP |

## Controls

Use a desktop browser with WebGL 2 and hardware acceleration. Allow mouse capture after deployment.

Choose Vale, Ash or Rook with the arrows under the 3D portrait or the keyboard’s left and right arrows. Your choice changes your first-person clothing. All survivors have the same abilities. The title camera circles a random location. Retry starts a fresh run at reception.

**Settings** controls volume, mouse sensitivity, render scale and menu motion. Settings and survivor selection are saved in this browser when local storage is available. Escape backs out of settings. From pause, Resume preserves your run and Main menu ends it after confirmation.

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
| Switch weapons | 1 primary, 2 secondary, 3 knife or mouse wheel |
| Inspect the current weapon | V |
| Pause | Escape |
| Diagnostics | F3 |
| Cycle resolution | F4 |
| Request a wave at available entries with diagnostics on | F6 |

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
