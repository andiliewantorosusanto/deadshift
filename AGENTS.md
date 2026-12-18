# Deadshift contributor guide

Deadshift is an original, first-person browser survival game. Keep Hotel Orison grim, navigable in low light and playable with a crowd. Preserve the current gameplay rules unless a request changes them.

## Choose the relevant project skill

| Request | Read |
| --- | --- |
| Add a map, floor, route or environment | [.agents/skills/deadshift-map/SKILL.md](.agents/skills/deadshift-map/SKILL.md) |
| Add a fictional weapon, modifier or shop item | [.agents/skills/deadshift-weapon/SKILL.md](.agents/skills/deadshift-weapon/SKILL.md) |
| Add an infected type, appearance or behavior | [.agents/skills/deadshift-zombie/SKILL.md](.agents/skills/deadshift-zombie/SKILL.md) |
| Change rules, objectives, movement, economy or controls | [.agents/skills/deadshift-mechanic/SKILL.md](.agents/skills/deadshift-mechanic/SKILL.md) |

For a new floor with a new objective, use both the map and mechanic guides. Read [docs/architecture.md](docs/architecture.md) for shared boundaries. The skills are versioned with this project.

## Development rules

- Run commands from the repository root. Run `node tools/check.cjs` before and after a change. Include a regression test for any new rule or fixed defect.
- Keep static hosting and relative URLs. Register every new runtime script once in `index.html`, before its first consumer. Update the script version when publishing changed JavaScript.
- Edit one content record per item. Preserve existing IDs and catalog order. Keep mutable run state out of the catalogs.
- Keep gameplay independent of draw frequency. Update movement, timers and rewards in simulation. Drawing should read that state. Check pause, restart, shop and floor transitions.
- Use original or authorized assets. Keep the source for generated assets. Regenerate the infected mesh with `node tools/sculpt.cjs` only when changing its source.
- Keep normal infected head-only critical hits, single-target damage, weapon-specific head multipliers, damage points, unlimited reserve, safe-zone purchases, primary/secondary/knife slots and 60% resale unless explicitly changing those rules.
- Keep the public tree free of temporary screenshots, credentials, editor files and local test fixtures. Document player-facing changes in README.md.
- Describe which tests ran and whether a human-visible WebGL session was checked. The headless smoke test cannot evaluate appearance or FPS.
