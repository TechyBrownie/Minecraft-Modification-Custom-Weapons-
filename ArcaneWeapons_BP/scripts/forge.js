import { world, ItemStack } from "@minecraft/server";
import { ActionFormData } from "@minecraft/server-ui";

const HAMMER = "arcane:arcane_forge_hammer";
const WEAPONS = [
  ["blood_mace","Blood Mace","mace"],["lifesteal_mace","Lifesteal Mace","mace"],
  ["shadow_mace","Shadow Mace","mace"],["soul_mace","Soul Mace","mace"],
  ["thors_hammer","Thor's Hammer","mace"],["frost_mace","Frost Mace","mace"],
  ["ban_mace","Banishment Mace","mace"],["satans_scythe","Satan's Scythe","scythe"],
  ["frost_reaper_scythe","Frost Reaper","scythe"],["storm_scythe","Storm Scythe","scythe"],
  ["blood_harvester_scythe","Blood Harvester","scythe"],["soulrend_scythe","Soulrend Scythe","scythe"],
  ["void_scythe","Void Scythe","scythe"],["totem_scythe","Totem Scythe","scythe"],
  ["dragon_spear","Dragon Spear","spear"],["poseidons_trident","Poseidon's Trident","spear"],
  ["thunder_spear","Thunder Spear","spear"],["void_spear","Void Spear","spear"],
  ["soul_spear","Soul Spear","spear"],["frost_spear","Frost Spear","spear"]
];
const COSTS = {
  mace: [["minecraft:iron_ingot",4],["minecraft:stick",2],["minecraft:redstone",1]],
  scythe: [["minecraft:iron_ingot",3],["minecraft:stick",2],["minecraft:amethyst_shard",1]],
  spear: [["minecraft:iron_ingot",2],["minecraft:stick",2],["minecraft:prismarine_shard",2]]
};
const pending = new Set();
const claimKey = id => "arcane:crafted_" + id;
function inventoryOf(player) { return player.getComponent("minecraft:inventory")?.container; }
function hasIngredients(container, costs) {
  return costs.every(([type, needed]) => {
    let count = 0;
    for (let i = 0; i < container.size; i++) {
      const stack = container.getItem(i);
      if (stack?.typeId === type) count += stack.amount;
    }
    return count >= needed;
  });
}
function snapshot(container) {
  return Array.from({ length: container.size }, (_, i) => container.getItem(i)?.clone());
}
function restore(container, before) {
  for (let i = 0; i < before.length; i++) container.setItem(i, before[i]);
}
function consume(container, costs) {
  for (const [type, total] of costs) {
    let left = total;
    for (let i = 0; i < container.size && left > 0; i++) {
      const stack = container.getItem(i);
      if (stack?.typeId !== type) continue;
      const take = Math.min(left, stack.amount);
      left -= take;
      container.setItem(i, take === stack.amount ? undefined : new ItemStack(type, stack.amount - take));
    }
    if (left > 0) throw new Error("Ingredient count changed during forge transaction.");
  }
}
function forge(player, id, label, family) {
  const key = claimKey(id);
  if (world.getDynamicProperty(key) === true) {
    player.sendMessage("§c" + label + " has already been forged in this world.");
    return;
  }
  if (pending.has(id)) {
    player.sendMessage("§eSomeone is already forging this weapon. Try again.");
    return;
  }
  const container = inventoryOf(player);
  if (!container) {
    player.sendMessage("§cYour inventory could not be accessed.");
    return;
  }
  const costs = COSTS[family];
  if (!hasIngredients(container, costs)) {
    player.sendMessage("§cMissing materials: " + costs.map(([type,n]) => n + " " + type.replace("minecraft:","").replaceAll("_"," ")).join(", ") + ".");
    return;
  }
  pending.add(id);
  const before = snapshot(container);
  try {
    consume(container, costs);
    const leftover = container.addItem(new ItemStack("arcane:" + id, 1));
    if (leftover) throw new Error("No inventory space for the forged weapon.");
    world.setDynamicProperty(key, true);
    player.sendMessage("§aForged: §f" + label + "§a. This weapon is now claimed for this world.");
  } catch (error) {
    try { restore(container, before); } catch {}
    try { world.setDynamicProperty(key, false); } catch {}
    player.sendMessage("§cForge failed; your inventory was restored.");
    console.warn("[Arcane Forge] " + String(error));
  } finally {
    pending.delete(id);
  }
}
function openForge(player) {
  const form = new ActionFormData()
    .title("§5Arcane Forge")
    .body("Forge one of each weapon per world. Claims are shared by all players and persist with the world.\n\nMaces: 4 Iron Ingots, 2 Sticks, 1 Redstone\nScythes: 3 Iron Ingots, 2 Sticks, 1 Amethyst Shard\nSpears: 2 Iron Ingots, 2 Sticks, 2 Prismarine Shards");
  for (const [id,label] of WEAPONS) {
    const claimed = world.getDynamicProperty(claimKey(id)) === true;
    form.button((claimed ? "§8[CLAIMED] " : "§a[AVAILABLE] ") + label, "textures/items/" + id + ".png");
  }
  form.show(player).then(response => {
    if (response.canceled || response.selection === undefined) return;
    const choice = WEAPONS[response.selection];
    if (choice) forge(player, choice[0], choice[1], choice[2]);
  }).catch(error => {
    try { player.sendMessage("§cCould not open the Arcane Forge menu."); } catch {}
    console.warn("[Arcane Forge] Form error: " + String(error));
  });
}
world.afterEvents.playerInteractWithBlock.subscribe(event => {
  if (event.isFirstEvent === false) return;
  if (event.block.typeId !== "minecraft:smithing_table") return;
  const heldItem = event.beforeItemStack ?? event.itemStack;
  if (heldItem?.typeId !== HAMMER) return;
  openForge(event.player);
});
console.warn("[Arcane Forge] smithing-table interaction registered.");
