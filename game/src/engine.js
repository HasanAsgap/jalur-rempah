// JALUR REMPAH — engine: state lari, tempur, peta, hadiah, pasar, istirahat.
import { CARDS, STARTER_DECK, RELICS, ENEMIES, ELITES, BOSSES, EVENTS, ACTS, FLOORS_PER_ACT } from './data.js';

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const cardById = (id) => CARDS.find((c) => c.id === id);
export const relicById = (id) => RELICS.find((r) => r.id === id);
const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];
const shuffle = (rng, arr) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

export function newRun(seed) {
  const rng = mulberry32(seed);
  const run = {
    seed, rng, screen: 'title', act: 1, floor: 0,
    hp: 80, maxHp: 80, gold: 99, provisions: 2,
    deck: STARTER_DECK.map((id) => ({ id, up: false })),
    relics: [], powers: [],
    map: null, node: null, path: [],
    combat: null, reward: null, shop: null, event: null, rest: null,
    stats: { turns: 0, cardsPlayed: 0, damageDealt: 0, goldEarned: 0, kills: 0, rooms: 0 },
    log: [], victory: false, defeat: false,
  };
  for (const r of RELICS) {
    if (r.hook === 'goldStart') run.gold += r.val;
    if (r.hook === 'maxHp') run.maxHp += r.val;
  }
  run.hp = run.maxHp;
  run.map = genMap(rng, 1);
  return run;
}

export function relicsWith(run, hook) {
  return run.relics.map(relicById).filter((r) => r && r.hook === hook);
}

export function log(run, msg) {
  run.log.unshift(msg);
  if (run.log.length > 6) run.log.pop();
}

// ---------------- PETA ----------------
// Tiap lantai 2-3 node; tiap node terhubung ke 1-3 node lantai berikut yang dekat.
// Lantai 0 selalu battle; lantai 5 & 9 bisa elite; lantai 11 rest/shop; lantai 12 bos.
export function genMap(rng, act) {
  const floors = [];
  for (let f = 0; f <= FLOORS_PER_ACT; f++) {
    const nodes = [];
    if (f === FLOORS_PER_ACT) {
      nodes.push({ id: `f${f}n0`, floor: f, type: 'boss', x: 0.5, y: 0, next: [] });
    } else {
      const count = f === 0 ? 2 : 3; // 2 node di lantai 0, 3 node tiap lantai lain → 36 pulau per babak, 108 total
      for (let i = 0; i < count; i++) {
        let type;
        if (f === 0) type = 'battle';
        else if (f === 11) type = rng() < 0.5 ? 'rest' : 'shop';
        else if ((f === 5 || f === 9) && rng() < 0.45) type = 'elite';
        else {
          const r = rng();
          type = r < 0.45 ? 'battle' : r < 0.60 ? 'event' : r < 0.74 ? 'shop' : r < 0.86 ? 'rest' : 'treasure';
        }
        nodes.push({ id: `f${f}n${i}`, floor: f, type, x: (i + 0.5) / count + (rng() - 0.5) * 0.06, y: 0, next: [] });
      }
    }
    floors.push(nodes);
  }
  for (let f = 0; f < FLOORS_PER_ACT; f++) {
    for (const n of floors[f]) {
      const nexts = floors[f + 1];
      const near = nexts.slice().sort((a, b) => Math.abs(a.x - n.x) - Math.abs(b.x - n.x));
      const k = 1 + Math.floor(rng() * Math.min(2, near.length));
      n.next = near.slice(0, k).map((m) => m.id);
    }
  }
  // Pastikan tiap node lantai berikut bisa dicapai dari lantai sebelumnya.
  for (let f = 1; f <= FLOORS_PER_ACT; f++) {
    for (const n of floors[f]) {
      const reachable = floors[f - 1].some((p) => p.next.includes(n.id));
      if (!reachable) {
        const p = floors[f - 1][Math.floor(rng() * floors[f - 1].length)];
        p.next.push(n.id);
      }
    }
  }
  return { act, floors, current: null, available: floors[0].map((n) => n.id) };
}

export function mapNode(run, id) {
  for (const floor of run.map.floors) for (const n of floor) if (n.id === id) return n;
  return null;
}

export function enterNode(run, id) {
  const node = mapNode(run, id);
  if (!node || !run.map.available.includes(id)) return false;
  run.node = node; run.map.current = id; run.floor = node.floor; run.stats.rooms++;
  run.map.available = node.next.slice();
  if (node.type === 'battle' || node.type === 'elite' || node.type === 'boss') {
    startCombat(run, node.type);
  } else if (node.type === 'shop') { openShop(run); }
  else if (node.type === 'rest') { run.screen = 'rest'; run.rest = { used: false }; }
  else if (node.type === 'event') { openEvent(run); }
  else if (node.type === 'treasure') {
    const g = 30 + Math.floor(run.rng() * 30);
    run.gold += g; run.stats.goldEarned += g;
    log(run, `Treasure chest: +${g} gold.`);
    run.screen = 'map';
  }
  return true;
}

// ---------------- TEMPUR ----------------
export function makeEnemy(def, rng) {
  const hpJitter = def.hp + Math.floor(rng() * 7) - 3;
  return {
    id: def.id, name: def.name, icon: def.icon, hp: hpJitter, maxHp: hpJitter,
    block: 0, str: 0, vuln: 0, weak: 0, poison: 0, moves: def.moves, intent: null, alive: true,
  };
}

export function startCombat(run, kind) {
  const act = run.act;
  let defs;
  if (kind === 'boss') defs = [BOSSES.find((b) => b.act === act)];
  else if (kind === 'elite') {
    const pool = ELITES.filter((e) => e.act === act);
    defs = [pick(run.rng, pool)];
    if (run.rng() < 0.4) defs.push(pick(run.rng, ENEMIES.filter((e) => e.act === act)));
  } else {
    const pool = ENEMIES.filter((e) => e.act === act);
    const n = run.rng() < 0.55 ? 2 : 1;
    if (act >= 2 && run.rng() < 0.25) defs = [pick(run.rng, pool), pick(run.rng, pool), pick(run.rng, pool)];
    else defs = n === 2 ? [pick(run.rng, pool), pick(run.rng, pool)] : [pick(run.rng, pool)];
  }
  const enemies = defs.map((d) => makeEnemy(d, run.rng));
  run.combat = {
    kind, enemies, turn: 1, energy: 3, maxEnergy: 3,
    hand: [], drawPile: shuffle(run.rng, run.deck.map((c) => ({ ...c }))),
    discardPile: [], exhaustPile: [],
    block: 0, str: 0, vuln: 0, weak: 0, poison: 0, thorns: 0,
    target: 0, over: false, won: false, phase: 'player', monsoon: 'tailwind',
  };
  run.powers = [];
  run.combatGold = 0; // Ducats plundered in this combat (shown as a badge)
  run.screen = 'combat';
  for (const r of relicsWith(run, 'combatStart')) applyRelic(run, r, 'combatStart');
  for (const e of enemies) e.intent = pick(run.rng, e.moves);
  drawCards(run, 6); // Monsoon Tailwind: +1 draw while the wind favours you
  log(run, `Monsoon Tailwind: draw +1. Combat begins: ${enemies.map((e) => e.name).join(', ')}.`);
}

function applyRelic(run, relic, hook) {
  const c = run.combat;
  switch (relic.kind) {
    case 'energy': if (c) c.energy += relic.val; break;
    case 'energyEmpty': if (c && c.hand.length === 0) c.energy += relic.val; break;
    case 'block': if (c) c.block += relic.val; break;
    case 'str': if (c) c.str += relic.val; break;
    case 'heal': run.hp = Math.min(run.maxHp, run.hp + relic.val); break;
    case 'gold': run.gold += relic.val; run.stats.goldEarned += relic.val; break;
    case 'draw': if (c) drawCards(run, relic.val); break;
    case 'poisonAll': if (c) for (const e of c.enemies) if (e.alive) e.poison += relic.val; break;
    case 'dmgAll': if (c) for (const e of c.enemies) if (e.alive) damageEnemy(run, e, relic.val, true); break;
    case 'maxHp': run.maxHp += relic.val; run.hp += relic.val; break;
    default: break;
  }
}

export function drawCards(run, n) {
  const c = run.combat;
  for (let i = 0; i < n; i++) {
    if (c.drawPile.length === 0) {
      if (c.discardPile.length === 0) break;
      c.drawPile = shuffle(run.rng, c.discardPile);
      c.discardPile = [];
    }
    c.hand.push(c.drawPile.pop());
  }
}

function effectiveCard(card) {
  const base = cardById(card.id);
  const fx = { ...(base.fx || {}) };
  if (card.up && base.up) for (const [k, v] of Object.entries(base.up)) fx[k] = (fx[k] ?? 0) + v;
  return { ...base, fx, upgraded: !!card.up };
}

export function playCard(run, handIndex, targetIndex) {
  const c = run.combat;
  if (!c || c.phase !== 'player' || c.over) return false;
  const card = c.hand[handIndex];
  if (!card) return false;
  const eff = effectiveCard(card);
  if (eff.cost > c.energy) return false;
  if (eff.fx.spendGold && run.gold < eff.fx.spendGold) return false; // cannot afford the Ducat price
  const target = c.enemies[targetIndex ?? c.target] ?? c.enemies.find((e) => e.alive);
  c.energy -= eff.cost;
  c.hand.splice(handIndex, 1);
  run.stats.cardsPlayed++;
  applyCard(run, eff, target);
  if (eff.fx.exhaust) c.exhaustPile.push(card);
  else c.discardPile.push(card);
  // Power yang dimainkan: efek sekali-pakai langsung, efek tiap-giliran didaftar.
  if (eff.type === 'power') {
    if (eff.fx.power === 'str') c.str += eff.fx.val;
    else if (eff.fx.power === 'poisonStart') for (const e of c.enemies) if (e.alive) e.poison += eff.fx.val;
    else run.powers.push({ power: eff.fx.power, val: eff.fx.val });
  }
  log(run, `${eff.name} played.`);
  checkCombatEnd(run);
  return true;
}

function applyCard(run, eff, target) {
  const c = run.combat;
  const fx = eff.fx;
  if (fx.energy) c.energy += fx.energy;
  if (fx.draw) drawCards(run, fx.draw);
  if (fx.block) c.block += fx.block;
  if (fx.heal) run.hp = Math.min(run.maxHp, run.hp + fx.heal);
  if (fx.gold) { run.gold += fx.gold; run.stats.goldEarned += fx.gold; run.combatGold = (run.combatGold || 0) + fx.gold; }
  if (fx.spendGold) { run.gold = Math.max(0, run.gold - fx.spendGold); }
  if (fx.str) c.str += fx.str;
  // Wind scaling: +N damage per Wind remaining when the card is played
  const baseDmg = (fx.dmg || 0) + ((fx.dmgPerWind || 0) + (fx.dmgPerWind && c.monsoon === 'tailwind' ? 1 : 0)) * c.energy; // Monsoon synergy
  if (fx.dmg || fx.dmgPerWind) {
    const targets = fx.aoe ? c.enemies.filter((e) => e.alive) : (target && target.alive ? [target] : []);
    for (const e of targets) {
      const hits = fx.hits || 1;
      for (let h = 0; h < hits; h++) damageEnemy(run, e, baseDmg);
      if (fx.vuln) e.vuln += fx.vuln;
      if (fx.weak) e.weak += fx.weak;
      if (fx.poison) e.poison += fx.poison;
    }
  } else {
    const targets = fx.aoe ? c.enemies.filter((e) => e.alive) : (target && target.alive ? [target] : []);
    for (const e of targets) {
      if (fx.vuln) e.vuln += fx.vuln;
      if (fx.weak) e.weak += fx.weak;
      if (fx.poison) e.poison += fx.poison;
    }
  }
  // Poison burst: trigger the target's Poison stacks as immediate damage
  if (fx.poisonBurst) {
    const targets = fx.aoe ? c.enemies.filter((e) => e.alive) : (target && target.alive ? [target] : []);
    for (const e of targets) if (e.poison > 0) damageEnemy(run, e, e.poison);
  }
}

export function damageEnemy(run, e, amount, ignoreBlock) {
  const c = run.combat;
  let dmg = amount + (c ? c.str : 0);
  if (e.vuln > 0) dmg = Math.floor(dmg * 1.5);
  if (dmg < 0) dmg = 0;
  if (!ignoreBlock && e.block > 0) {
    const absorbed = Math.min(e.block, dmg);
    e.block -= absorbed; dmg -= absorbed;
  }
  e.hp -= dmg;
  run.stats.damageDealt += dmg;
  if (e.hp <= 0 && e.alive) {
    e.alive = false; e.hp = 0;
    run.stats.kills++;
    for (const r of relicsWith(run, 'kill')) applyRelic(run, r, 'kill');
    log(run, `${e.name} defeated!`);
  }
}

function damagePlayer(run, amount) {
  const c = run.combat;
  let dmg = amount;
  if (c.weak > 0) dmg = Math.floor(dmg * 0.75);
  if (c.block > 0) { const a = Math.min(c.block, dmg); c.block -= a; dmg -= a; }
  run.hp -= dmg;
  if (run.hp <= 0) { run.hp = 0; run.defeat = true; }
}

export function endTurn(run) {
  const c = run.combat;
  if (!c || c.phase !== 'player' || c.over) return;
  c.phase = 'enemy';
  // Racun pemain menetes di akhir giliran.
  if (c.poison > 0) { run.hp -= c.poison; if (run.hp <= 0) { run.hp = 0; run.defeat = true; } }
  for (const r of relicsWith(run, 'turnEnd')) applyRelic(run, r, 'turnEnd');
  // Musuh beraksi satu per satu.
  for (const e of c.enemies) {
    if (!e.alive) continue;
    if (e.poison > 0) { e.hp -= e.poison; if (e.hp <= 0) { e.alive = false; e.hp = 0; run.stats.kills++; for (const r of relicsWith(run, 'kill')) applyRelic(run, r, 'kill'); continue; } }
    const m = e.intent;
    if (!m) continue;
    if (m.k === 'atk') {
      let d = m.d + e.str;
      if (e.weak > 0) d = Math.floor(d * 0.75);
      for (let h = 0; h < (m.hits || 1); h++) { damagePlayer(run, d); if (run.defeat) break; }
      const thorns = run.powers.filter((p) => p.power === 'thorns').reduce((a, p) => a + p.val, 0);
      if (thorns > 0 && e.alive) damageEnemy(run, e, thorns, true);
    } else if (m.k === 'block') e.block += m.b;
    else if (m.k === 'vuln') { damagePlayer(run, m.d); c.vuln += m.v; }
    else if (m.k === 'weak') { damagePlayer(run, m.d); c.weak += m.w; }
    else if (m.k === 'poison') { damagePlayer(run, m.d); c.poison += m.p; }
    else if (m.k === 'str') e.str += m.s;
    else if (m.k === 'heal') e.hp = Math.min(e.maxHp, e.hp + m.h);
    if (run.defeat) break;
  }
  if (run.defeat) { c.over = true; run.screen = 'defeat'; return; }
  checkCombatEnd(run);
  if (c.over) return;
  startPlayerTurn(run);
}

function startPlayerTurn(run) {
  const c = run.combat;
  c.turn++;
  run.stats.turns++;
  c.phase = 'player';
  c.block = 0;
  for (const e of c.enemies) if (e.alive) e.block = 0;
  c.energy = c.maxEnergy;
  c.monsoon = Math.floor((c.turn - 1) / 2) % 2 === 0 ? 'tailwind' : 'headwind';
  if (c.monsoon === 'headwind') c.block += 4; // brace against the headwind
  log(run, c.monsoon === 'tailwind' ? 'Monsoon Tailwind: draw +1.' : 'Monsoon Headwind: +4 Block.');
  // Power aktif (hanya yang berulang tiap giliran; str/poisonStart sudah sekali saat dimainkan).
  for (const p of run.powers) {
    if (p.power === 'energy') c.energy += p.val;
    if (p.power === 'blockStart') c.block += p.val;
    if (p.power === 'healTurn') run.hp = Math.min(run.maxHp, run.hp + p.val);
  }
  for (const r of relicsWith(run, 'turnStart')) applyRelic(run, r, 'turnStart');
  c.discardPile.push(...c.hand);
  c.hand = [];
  let draw = c.monsoon === 'tailwind' ? 6 : 5;
  for (const p of run.powers) if (p.power === 'drawTurn') draw += p.val;
  drawCards(run, draw);
  for (const e of c.enemies) if (e.alive) e.intent = pick(run.rng, e.moves);
  if (c.vuln > 0) c.vuln--;
  if (c.weak > 0) c.weak--;
}

function checkCombatEnd(run) {
  const c = run.combat;
  if (!c || c.over) return;
  if (c.enemies.every((e) => !e.alive)) {
    c.over = true; c.won = true;
    const cargoHeld = c.hand.filter((card) => cardById(card.id)?.cargo).length;
    const cargoBonus = cargoHeld * (run.act === 1 ? 12 : run.act === 2 ? 18 : 25);
    const gold = (c.kind === 'boss' ? 60 : c.kind === 'elite' ? 35 : 15) + Math.floor(run.rng() * 16) + cargoBonus;
    run.cargoExport = { held: cargoHeld, bonus: cargoBonus };
    run.gold += gold; run.stats.goldEarned += gold;
    for (const r of relicsWith(run, 'combatEnd')) applyRelic(run, r, 'combatEnd');
    log(run, cargoBonus ? `Victory! Spice Export Bonus: +${cargoBonus} Ducats (${cargoHeld} Cargo held).` : `Victory! +${gold} Ducats.`);
    openReward(run, c.kind);
  }
}

// ---------------- HADIAH ----------------
function rollCardChoices(run, n) {
  const out = [];
  while (out.length < n) {
    const r = run.rng();
    const rarity = r < 0.55 ? 'common' : r < 0.88 ? 'uncommon' : 'rare';
    const pool = CARDS.filter((c) => c.rarity === rarity);
    const c = pick(run.rng, pool);
    if (!out.some((o) => o.id === c.id)) out.push({ ...c, fx: c.fx });
  }
  return out;
}

export function openReward(run, kind) {
  let choices = 3;
  for (const r of relicsWith(run, 'cardReward')) if (r.kind === 'extraChoice') choices += r.val;
  run.reward = { kind, choices: rollCardChoices(run, choices), relic: null, picked: false };
  if (kind === 'elite' || kind === 'boss') {
    const owned = new Set(run.relics);
    const pool = RELICS.filter((r) => !owned.has(r.id));
    if (pool.length) run.reward.relic = pick(run.rng, pool);
  }
  run.screen = 'reward';
}

// Relic yang didapat di tengah lari langsung mengaktifkan hook sekali-pakai (maxHp, emas awal).
export function gainRelic(run, id) {
  run.relics.push(id);
  const r = relicById(id);
  if (r && (r.hook === 'maxHp' || r.hook === 'goldStart')) applyRelic(run, r, r.hook);
}

export function pickRewardCard(run, cardId) {
  if (!run.reward || run.reward.picked) return false;
  run.reward.picked = true;
  run.deck.push({ id: cardId, up: false });
  if (run.reward.relic) { gainRelic(run, run.reward.relic.id); log(run, `Relic gained: ${run.reward.relic.name}.`); }
  finishReward(run);
  return true;
}

export function skipReward(run) {
  if (!run.reward) return;
  if (run.reward.relic) { gainRelic(run, run.reward.relic.id); log(run, `Relic gained: ${run.reward.relic.name}.`); }
  finishReward(run);
}

function finishReward(run) {
  const kind = run.reward.kind;
  run.reward = null;
  if (kind === 'boss') {
    if (run.act >= 3) { run.victory = true; run.screen = 'victory'; return; }
    run.act++;
    run.maxHp += 6; run.hp = Math.min(run.maxHp, run.hp + Math.floor(run.maxHp * 0.4));
    run.map = genMap(run.rng, run.act);
    log(run, `Act ${run.act}: ${ACTS[run.act - 1].name}. Max HP +6.`);
  }
  run.screen = 'map';
}

// ---------------- PASAR ----------------
export function openShop(run) {
  const discount = relicsWith(run, 'shop').reduce((a, r) => (r.kind === 'discount' ? a + r.val : a), 0);
  const price = (base) => Math.max(5, Math.round(base * (1 - discount / 100)));
  const cards = rollCardChoices(run, 5).map((c) => ({
    ...c, price: price(c.rarity === 'common' ? 48 : c.rarity === 'uncommon' ? 72 : 145),
  }));
  const owned = new Set(run.relics);
  const relicPool = RELICS.filter((r) => !owned.has(r.id));
  const shopRelics = shuffle(run.rng, relicPool).slice(0, 2).map((r) => ({ ...r, price: price(r.rarity === 'common' ? 100 : r.rarity === 'uncommon' ? 150 : 200) }));
  run.shop = { cards, relics: shopRelics, removePrice: price(75), bought: new Set() };
  run.screen = 'shop';
}

export function buyShopCard(run, idx) {
  const s = run.shop;
  if (!s || s.bought.has(`c${idx}`)) return false;
  const item = s.cards[idx];
  if (!item || run.gold < item.price) return false;
  run.gold -= item.price;
  run.deck.push({ id: item.id, up: false });
  s.bought.add(`c${idx}`);
  log(run, `Bought ${item.name} (${item.price} gold).`);
  return true;
}

export function buyShopRelic(run, idx) {
  const s = run.shop;
  if (!s || s.bought.has(`r${idx}`)) return false;
  const item = s.relics[idx];
  if (!item || run.gold < item.price) return false;
  run.gold -= item.price;
  gainRelic(run, item.id);
  s.bought.add(`r${idx}`);
  log(run, `Bought relic ${item.name} (${item.price} gold).`);
  return true;
}

export function buyRemoveCard(run, deckIdx) {
  const s = run.shop;
  if (!s || s.bought.has('remove')) return false;
  if (run.gold < s.removePrice || deckIdx < 0 || deckIdx >= run.deck.length) return false;
  run.gold -= s.removePrice;
  const removed = run.deck.splice(deckIdx, 1)[0];
  s.bought.add('remove');
  log(run, `Removed ${cardById(removed.id).name} from deck.`);
  return true;
}

// ---------------- ISTIRAHAT & EVENT ----------------
export function restHeal(run) {
  if (!run.rest || run.rest.used) return false;
  let amount = Math.floor(run.maxHp * 0.5);
  for (const r of relicsWith(run, 'rest')) if (r.kind === 'heal') amount += r.val;
  run.hp = Math.min(run.maxHp, run.hp + amount);
  run.rest.used = true;
  log(run, `Rest: healed ${amount}.`);
  return true;
}

export function restUpgrade(run, deckIdx) {
  if (!run.rest || run.rest.used) return false;
  const card = run.deck[deckIdx];
  if (!card || card.up) return false;
  card.up = true;
  run.rest.used = true;
  log(run, `${cardById(card.id).name} upgraded!`);
  return true;
}

export function leaveRest(run) {
  run.rest = null;
  run.screen = 'map';
}

export function openEvent(run) {
  run.event = { def: pick(run.rng, EVENTS), done: false };
  run.screen = 'event';
}

export function chooseEvent(run, optIdx) {
  const ev = run.event;
  if (!ev || ev.done) return false;
  const opt = ev.def.options[optIdx];
  if (!opt) return false;
  if (opt.need && opt.need.gold && run.gold < opt.need.gold) return false;
  const fx = opt.effect;
  if (fx.gold) { run.gold += fx.gold; if (fx.gold > 0) run.stats.goldEarned += fx.gold; }
  if (fx.heal) run.hp = Math.min(run.maxHp, run.hp + fx.heal);
  if (fx.maxHp) { run.maxHp += fx.maxHp; run.hp += fx.maxHp; }
  if (fx.relic === 'random') {
    const owned = new Set(run.relics);
    const pool = RELICS.filter((r) => !owned.has(r.id));
    if (pool.length) gainRelic(run, pick(run.rng, pool).id);
  }
  ev.done = true;
  log(run, `Event: ${ev.def.title} — ${opt.label}.`);
  run.screen = 'map';
  return true;
}

export function useProvision(run) {
  if (!run.combat || run.combat.over || !(run.provisions > 0) || run.hp >= run.maxHp) return false;
  run.provisions--;
  const healed = Math.min(10, run.maxHp - run.hp);
  run.hp += healed;
  log(run, `Provision used: healed ${healed}.`);
  return true;
}

export function leaveShop(run) {
  run.shop = null;
  run.screen = 'map';
}

export { ACTS };
