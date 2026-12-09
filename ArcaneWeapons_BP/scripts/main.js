import "./forge.js";
import { world, system, EntityDamageCause } from "@minecraft/server";
const P="arcane:", IDS=["blood_mace","lifesteal_mace","shadow_mace","soul_mace","thors_hammer","frost_mace","ban_mace","satans_scythe","frost_reaper_scythe","storm_scythe","blood_harvester_scythe","soulrend_scythe","void_scythe","totem_scythe","dragon_spear","poseidons_trident","thunder_spear","void_spear","soul_spear","frost_spear"];
const cd=new Map(), empowered=new Map();
function safe(f){try{return f()}catch(e){console.warn("[Arcane] "+e)}}
function held(p){const c=p.getComponent("minecraft:inventory")?.container,s=c?.getItem(p.selectedSlotIndex);return s?.typeId?.startsWith(P)?s.typeId.slice(P.length):""}
function fx(e,id,t,a=0){safe(()=>e.addEffect(id,t,{amplifier:a,showParticles:true}))}
function hit(e,n){safe(()=>e.applyDamage(n,{cause:EntityDamageCause.magic}))}
function heal(p,n){const h=p.getComponent("minecraft:health");if(h)safe(()=>h.setCurrentValue(Math.min(h.effectiveMax,h.currentValue+n)))}
function say(p,s){safe(()=>p.sendMessage("§8[§cArcane§8] §f"+s))}
function foes(p,r=8){return p.dimension.getEntities({location:p.location,maxDistance:r}).filter(e=>e.id!==p.id&&e.typeId!=="minecraft:item"&&e.typeId!=="minecraft:xp_orb")}
function ready(p,id,t){const k=p.id+id,u=cd.get(k)||0;if(u>system.currentTick){say(p,"Ability is recharging.");return false}cd.set(k,system.currentTick+t);return true}
function ultimate(p,id){const list=foes(p),d=p.dimension,v=p.getViewDirection(),l=p.location;let t=300;
if(["blood_mace","ban_mace","satans_scythe","frost_reaper_scythe","storm_scythe","blood_harvester_scythe","soulrend_scythe","void_scythe","totem_scythe"].includes(id))t=600;
if(id==="shadow_mace")t=240;if(!ready(p,id,t))return;
switch(id){
case"blood_mace":p.applyImpulse({x:0,y:1.4,z:0});fx(p,"slow_falling",100);fx(p,"resistance",100,1);say(p,"Bloody ascent!");break;
case"shadow_mace":p.teleport({x:l.x+v.x*6,y:l.y+v.y*6,z:l.z+v.z*6},{dimension:d});fx(p,"invisibility",60);empowered.set(p.id,system.currentTick+160);say(p,"Shadow Dash!");break;
case"thors_hammer":case"thunder_spear":for(const e of list)safe(()=>d.spawnEntity("minecraft:lightning_bolt",e.location));say(p,"Chain lightning!");break;
case"frost_mace":case"frost_reaper_scythe":case"frost_spear":for(const e of list){fx(e,"slowness",100,6);fx(e,"weakness",100);hit(e,6)}say(p,"Frost nova!");break;
case"ban_mace":for(const e of list){fx(e,"slowness",160,5);fx(e,"blindness",100);fx(e,"weakness",160,2)}say(p,"Banishment field (debuff only, no server ban).");break;
case"satans_scythe":for(const e of list){fx(e,"levitation",50);fx(e,"wither",100,1);hit(e,6)}say(p,"Gates of Hell!");break;
case"storm_scythe":for(const e of list){fx(e,"levitation",60);hit(e,5)}say(p,"Tempest Tornado!");break;
case"blood_harvester_scythe":for(const e of list){hit(e,8);fx(e,"wither",100)}heal(p,list.length*2);say(p,"Blood Harvest!");break;
case"soulrend_scythe":p.teleport({x:l.x+v.x*15,y:l.y+v.y*15,z:l.z+v.z*15},{dimension:d});for(const e of foes(p,7)){fx(e,"blindness",1200);fx(e,"weakness",1200)}say(p,"Astral Rift!");break;
case"void_scythe":for(const e of list){fx(e,"slowness",80,5);hit(e,16)}say(p,"Black Hole!");break;
case"totem_scythe":fx(p,"regeneration",200,2);fx(p,"resistance",200,1);for(const e of list)hit(e,4);say(p,"Totemic awakening!");break;
default:for(const e of list){hit(e,5);if(id==="dragon_spear")fx(e,"on_fire",100);if(id==="poseidons_trident")fx(e,"slowness",100,2);if(id==="void_spear")fx(e,"levitation",50);if(id==="soul_spear")fx(e,"wither",100)}say(p,"Spear ability unleashed.");
}}
world.afterEvents.itemUse.subscribe(ev=>{const id=ev.itemStack.typeId.startsWith(P)?ev.itemStack.typeId.slice(P.length):"";if(IDS.includes(id))ultimate(ev.source,id)});
world.afterEvents.entityHitEntity.subscribe(ev=>{const p=ev.damagingEntity;if(p.typeId!=="minecraft:player")return;const id=held(p),e=ev.hitEntity;if(!id)return;
if(id==="blood_mace"){fx(e,"poison",200);fx(e,"wither",200);heal(p,4)}
if(id==="lifesteal_mace")heal(p,2);
if(id==="shadow_mace"){fx(e,"blindness",80);fx(e,"weakness",100);if(p.getEffect("invisibility"))hit(e,6);if((empowered.get(p.id)||0)>system.currentTick){hit(e,8);empowered.delete(p.id)}else if(Math.random()<.2)hit(e,6)}
if(["thors_hammer","thunder_spear","storm_scythe"].includes(id)&&Math.random()<.25)safe(()=>p.dimension.spawnEntity("minecraft:lightning_bolt",e.location));
if(["frost_mace","frost_reaper_scythe","frost_spear"].includes(id))fx(e,"slowness",50,4);
if(id==="satans_scythe")fx(e,"wither",100);
if(id==="blood_harvester_scythe"){heal(p,1);fx(e,"wither",100)}
if(id==="void_scythe")hit(e,3);if(id==="totem_scythe")heal(p,1);
if(id==="dragon_spear"&&Math.random()<.2)fx(e,"on_fire",100);
if(id==="poseidons_trident")fx(e,"slowness",40,1);if(id==="soul_spear")fx(e,"wither",60);
});
system.runInterval(()=>{for(const p of world.getAllPlayers()){const id=held(p);if(id==="satans_scythe")for(const e of foes(p,3))fx(e,"wither",30);if(id==="storm_scythe"){fx(p,"speed",30);fx(p,"jump_boost",30)}if(id==="void_scythe")for(const e of foes(p,4))safe(()=>e.applyImpulse({x:(p.location.x-e.location.x)*.015,y:.01,z:(p.location.z-e.location.z)*.015}))}},20);
world.afterEvents.entityDie.subscribe(ev=>{const p=ev.damageSource.damagingEntity;if(p?.typeId==="minecraft:player"&&held(p)==="blood_mace")heal(p,8)});
console.warn("[Arcane Weapons] combat handlers loaded.");
