# One-per-world crafting — implemented forge flow

## Rule
Each of the 20 named weapons may be forged once per world, shared by every player. Each weapon has its own claim; forging one does not block the other 19.

## Player flow
1. Craft an Arcane Forge Hammer using 1 diamond, 2 iron ingots and 1 stick.
2. Hold it and interact with a Smithing Table.
3. Select an available weapon in the Arcane Forge menu. Claimed weapons are marked unavailable.
4. The script checks the world claim flag and verifies the required ingredients.
5. It snapshots the player's inventory, consumes ingredients, inserts one weapon, and writes the persistent world claim.
6. If the transaction fails, the inventory snapshot is restored and the claim is cleared.

## Ingredient costs
- Maces: 4 iron ingots, 2 sticks, 1 redstone.
- Scythes: 3 iron ingots, 2 sticks, 1 amethyst shard.
- Spears: 2 iron ingots, 2 sticks, 2 prismarine shards.

## Multiplayer and persistence
- Claim properties are namespaced as `arcane:crafted_<weapon_id>` on the world.
- A session-level pending lock serializes simultaneous attempts for the same weapon.
- The claim is checked immediately before transaction and set only after the weapon is inserted.
- Inventory contents are snapshotted before consumption and restored on an exception.
- World dynamic properties persist through normal world saves/reloads.

## Static validation update
All 20 item JSON files parse, all 20 texture files have valid 32×32 PNG headers and distinct Git blobs, and the 20 old weapon recipe files were removed. The interaction handler was tightened to use the before-interaction item, suppress repeat-hold events and specify PNG form icon paths. Runtime behavior remains untested.

## Important implementation boundary
The ordinary shaped weapon recipes have been removed so they cannot bypass the world claim. The forge menu is the only intended weapon-forging route. The script uses the stable `playerInteractWithBlock` after-event, `@minecraft/server-ui` 2.3.0, and world dynamic properties. This is code implementation, not in-game verification: retail Bedrock testing is still required.

## Official references
- [WorldAfterEvents — playerInteractWithBlock](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/worldafterevents?view=minecraft-bedrock-stable)
- [@minecraft/server-ui module — stable version 2.3.0](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server-ui/minecraft-server-ui?view=minecraft-bedrock-stable)
- [ActionFormData](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server-ui/actionformdata?view=minecraft-bedrock-stable)
- [World dynamic properties](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/world?view=minecraft-bedrock-stable)
