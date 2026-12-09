# Build status — development snapshot

## Completed in this branch
- Behavior and resource pack manifests.
- Shared combat script with item-use abilities, melee passives, cooldowns and held-weapon auras.
- 20 custom weapon item definitions and original 32×32 PNG icons.
- Arcane Forge Hammer item, shaped recipe, atlas alias and English localization.
- Smithing Table forge menu using stable `@minecraft/server-ui` 2.3.0.
- World-persistent one-per-world claim flags and inventory rollback on failed forge transactions.
- Direct repeatable weapon recipes removed; weapons are awarded through the forge flow.

## Forge rules
- Hold the Arcane Forge Hammer and interact with a Smithing Table.
- Each of the 20 weapons can be forged once per world, shared across players.
- Maces cost 4 iron ingots, 2 sticks and 1 redstone.
- Scythes cost 3 iron ingots, 2 sticks and 1 amethyst shard.
- Spears cost 2 iron ingots, 2 sticks and 2 prismarine shards.
- Claims are stored as world dynamic properties and persist across reloads.
- A session-level pending lock prevents simultaneous attempts for the same weapon.

## Static validation
See [STATIC_VALIDATION.md](STATIC_VALIDATION.md) for the checks completed and the runtime tests still outstanding.

## Remaining / not validated
- Runtime testing in retail Bedrock is still required, including the smithing-table interaction event, UI display, multiplayer race, inventory rollback and world reload.
- Verify the hammer icon alias in-game; it currently reuses Thor's Hammer artwork.
- Pack icons, ZIP/.mcaddon packaging, Marketplace validation and balance work remain.
- Combat abilities remain prototype approximations; Ban Mace does not ban/kick players.

## API decisions
- The pre-release `playerCraftRecipe` event is not used.
- Forge interaction uses `world.afterEvents.playerInteractWithBlock`, `@minecraft/server-ui` 2.3.0 and world dynamic properties.
- This is a development build, not Marketplace-certified.
