# Build status — development snapshot

## Completed in this branch
- Behavior and resource pack manifests.
- Shared combat script with item-use abilities, melee passives, cooldowns and a few held-weapon auras.
- 20 custom item definition JSON files.
- 20 shaped crafting recipe JSON files.
- English item-name localization and item atlas entries.
- 20 original 32×32 pixel-art weapon icon PNGs, one per weapon; atlas entries now point to the custom files.

## In progress / not complete
- One-per-world crafting: design documented in [CRAFTING_RESTRICTION_DESIGN.md](CRAFTING_RESTRICTION_DESIGN.md). Intended rule is one of each weapon per world, shared across players. Stable approach: Smithing Table interaction, Arcane Forge Hammer, ActionFormData selection, ingredient validation, and world dynamic-property claim flags. The current shaped recipes are still repeatable; the restriction is NOT active yet.
- Forge hammer item, UI flow, ingredient transaction code, and race-condition handling.
- Visual review and in-game validation of the generated PNG icons.
- Runtime testing on retail Bedrock and Marketplace certification checks.
- Pack icons and .mcaddon/.zip packaging.

## API decision
- The `playerCraftRecipe` after-event is still marked pre-release in Microsoft's stable docs, so it will not be the foundation of the one-per-world restriction.
- The proposed forge design uses the documented stable `playerInteractWithBlock` event, stable `@minecraft/server-ui` 2.3.0, and world dynamic properties. See the design document for the transaction and multiplayer-safety rules.

## Important platform limitations
- Ban Mace applies in-game debuffs; it does not ban, kick or moderate server players.
- Current combat effects are prototype approximations, not a balanced final release.
- Do not publish this development snapshot as Marketplace-ready.
