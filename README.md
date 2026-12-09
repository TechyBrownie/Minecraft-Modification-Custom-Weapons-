# Arcane Weapons — Minecraft Bedrock development add-on

This branch contains a newly authored add-on foundation. No source code from the pre-existing repository was used.

Target baseline: Minecraft Bedrock 26.70 and `@minecraft/server` 2.12.0.

## Pack folders
- `ArcaneWeapons_BP`: behavior pack, item definitions, recipes and script.
- `ArcaneWeapons_RP`: resource pack, item atlas and English localization.

## Current status
See [BUILD_STATUS.md](BUILD_STATUS.md). The 20 item definitions and 20 recipes are present, but custom PNG art, robust one-per-world crafting, runtime testing and final packaging are still outstanding.

## Platform notes
The official stable API documentation currently marks `world.afterEvents.playerCraftRecipe` as pre-release. The build therefore does not claim a stable one-craft-per-world restriction yet. Ban Mace uses in-game debuffs rather than a real server ban. Several elaborate effects are approximations pending further development and testing.
