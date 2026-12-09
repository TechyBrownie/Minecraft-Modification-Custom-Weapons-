# Build status — development snapshot

## Completed in this branch
- Behavior and resource pack manifests.
- Shared combat script with item-use abilities, melee passives, cooldowns and a few held-weapon auras.
- 20 custom item definition JSON files.
- 20 shaped crafting recipe JSON files.
- English item-name localization and item atlas entries.

## Not complete / needs validation
- Custom pixel-art PNG textures: atlas entries currently point to a vanilla placeholder icon.
- One-craft-per-world: NOT implemented yet. The obvious PlayerCraftRecipe after-event is marked pre-release in the official stable API docs, so it cannot be treated as a stable, Marketplace-safe dependency. A robust stable-only crafting gate needs a different design or a documented experimental option.
- Exact advanced mechanics: custom ghosts/AI, real flight/elytra, block earthquake/terrain conversion, permanent heart transfer and true armor bypass are not implemented exactly.
- In-game validation on retail Bedrock and Marketplace certification checks.
- Pack icons and .mcaddon/.zip packaging.

## Important safety / platform limitations
- Ban Mace is an in-game debuff/bane effect; it does not ban, kick or moderate server players.
- Current combat effects are prototype approximations, not a balanced final release.
- Do not publish this development snapshot as Marketplace-ready.
