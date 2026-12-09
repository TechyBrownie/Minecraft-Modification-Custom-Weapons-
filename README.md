# Arcane Weapons — Minecraft Bedrock development add-on

This branch contains a newly authored add-on foundation. No source code from the pre-existing repository was used.

Target baseline: Minecraft Bedrock 26.70 and `@minecraft/server` 2.12.0.

## Pack folders
- `ArcaneWeapons_BP`: behavior pack, item definitions, recipes and script.
- `ArcaneWeapons_RP`: resource pack, custom weapon icons, item atlas and English localization.

## Current status
See [BUILD_STATUS.md](BUILD_STATUS.md). All 20 item definitions and shaped recipes are present, and each weapon now has its own original 32×32 PNG icon. The one-per-world crafting rule is designed but not implemented; current shaped recipes remain repeatable. Runtime testing and final packaging are still outstanding.

## Crafting restriction
See [CRAFTING_RESTRICTION_DESIGN.md](CRAFTING_RESTRICTION_DESIGN.md) for the stable-API forge design. The design avoids the pre-release `playerCraftRecipe` event.

## Platform notes
Ban Mace uses in-game debuffs rather than a real server ban. Several elaborate effects are approximations pending further development and testing. This is a development build, not Marketplace-certified.
