# One-per-world crafting design

## Chosen rule

The intended rule is **one copy of each of the 20 named weapons per world**, shared by every player. It is not one weapon total, and it is not one per player. Once a weapon has been forged successfully, nobody can forge that same weapon again in that world. Other weapon types remain available until each has been claimed.

## Why ordinary crafting recipes are not enough

A normal shaped recipe can be crafted repeatedly. The obvious script hook, `world.afterEvents.playerCraftRecipe`, is currently marked **pre-release** in Microsoft's stable API reference, so relying on it would make the restriction depend on an unstable API. It is not being used for the restriction.

## Stable-API design

Replace the 20 direct weapon recipes with a controlled forge interaction:

1. The player holds an Arcane Forge Hammer and interacts with a Smithing Table.
2. A stable `@minecraft/server-ui` ActionFormData menu lists the 20 weapons and marks already-claimed weapons as unavailable.
3. Selecting a weapon checks the world's persistent dynamic property for that weapon's claim flag.
4. The script verifies the complete ingredient list and checks that the player's inventory has room for the result.
5. The script re-checks the claim flag immediately before committing, consumes the exact ingredients, grants one weapon, then records the world-level claim.
6. If requirements are missing, the inventory is full, or the weapon is already claimed, nothing is consumed.

The intended stable building blocks are the `playerInteractWithBlock` after-event, `@minecraft/server-ui` 2.3.0, and world dynamic properties. Microsoft's current stable docs list the block-interaction event and document the UI module's stable 2.3.0 release.

## Persistence and multiplayer safety

- Claim keys are namespaced, for example `arcane:crafted_blood_mace`.
- The flag is stored on the world, not on a player, so it survives player changes and world reloads.
- A per-weapon in-memory pending lock prevents two players from racing the same claim during one server session; the persistent flag is checked again before awarding.
- The claim is written only after the inventory transaction and reward succeed. Error paths must not consume ingredients or reserve the weapon.
- A deliberate admin reset mechanism can be added later, but there will be no accidental reset on pack reload.

## Implementation notes / remaining validation

- The 20 existing shaped recipes are still present in this snapshot and remain repeatable. They must be removed or replaced when the forge flow is implemented; until then, the one-per-world rule is **design only, not active**.
- The forge hammer item, its texture/localization, form handling, ingredient transaction code, and multiplayer race tests have not yet been added.
- Test on the target retail Bedrock version, including full inventories, two players selecting the same weapon, world save/reload, and failed ingredient checks.

## Official references

- [WorldAfterEvents — playerInteractWithBlock and playerCraftRecipe status](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/worldafterevents?view=minecraft-bedrock-stable)
- [@minecraft/server-ui module — stable version 2.3.0](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server-ui/minecraft-server-ui?view=minecraft-bedrock-stable)
- [ActionFormData](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server-ui/actionformdata?view=minecraft-bedrock-stable)
- [World class — world-level API](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/world?view=minecraft-bedrock-stable)
