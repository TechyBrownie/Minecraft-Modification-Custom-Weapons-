# Arcane Weapons — Minecraft Bedrock development add-on

This branch contains a newly authored add-on foundation. No source code from the pre-existing repository was used.

Target baseline: Minecraft Bedrock 26.70, `@minecraft/server` 2.12.0 and `@minecraft/server-ui` 2.3.0.

## Pack folders
- `ArcaneWeapons_BP`: behavior pack, item definitions and script.
- `ArcaneWeapons_RP`: resource pack, custom weapon icons, item atlas and English localization.

## Current status
See [BUILD_STATUS.md](BUILD_STATUS.md). All 20 weapons have individual PNG icons. Direct shaped weapon recipes have been removed and the Arcane Forge interaction is implemented in script. One-per-world behavior still requires in-game validation.

## Crafting
Craft the Arcane Forge Hammer (1 diamond, 2 iron ingots, 1 stick), then hold it and interact with a Smithing Table. Each weapon can be forged once per world, shared across players. See [CRAFTING_RESTRICTION_DESIGN.md](CRAFTING_RESTRICTION_DESIGN.md).

## Platform notes
Ban Mace applies in-game debuffs; it does not ban, kick or moderate server players. Several elaborate effects are approximations pending further development and testing. This is a development build, not Marketplace-certified.
