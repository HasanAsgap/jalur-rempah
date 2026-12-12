// JALUR REMPAH — data: cards, relics, enemies, events, map.
// Semua angka di sini NYATA dipakai game; judul entri memakai hitungan persis dari file ini.
// Kartu: fx = {dmg, hits, aoe, block, draw, energy, heal, gold, vuln, weak, poison, str,
//               power:'energy|blockStart|str|thorns|healTurn|drawTurn|poisonStart', exhaust}
// type: attack | skill | power. rarity: common | uncommon | rare.
export const CARDS = [
  // ---- starter (juga di pool) ----
  { id: 'tebas-golok', name: 'Golok Slash', icon: 'sword', cost: 1, type: 'attack', rarity: 'common', text: 'Deal 7 damage. Plunder 2 Ducats.', fx: { dmg: 7, gold: 2 }, up: { dmg: 3, gold: 2 } },
  { id: 'perisai-rotan', name: 'Rattan Shield', icon: 'shield', cost: 1, type: 'skill', rarity: 'common', text: 'Gain 6 Block.', fx: { block: 6 }, up: { block: 3 } },
  { id: 'serbuk-lada', cargo: true, name: 'Pepper Dust', icon: 'spice', cost: 1, type: 'attack', rarity: 'common', text: 'Deal 4. Apply 2 Poison.', fx: { dmg: 4, poison: 2 }, up: { dmg: 2, poison: 1 } },
  { id: 'doa-pelaut', name: 'Sailor\'s Prayer', icon: 'lotus', cost: 1, type: 'skill', rarity: 'common', text: 'Heal 3. Draw 1 card.', fx: { heal: 3, draw: 1 }, up: { heal: 3, draw: 1 } },
  // ---- common attacks ----
  { id: 'tikam-keris', name: 'Kris Thrust', icon: 'kris', cost: 1, type: 'attack', rarity: 'common', text: 'Deal 8 damage.', fx: { dmg: 8 }, up: { dmg: 3 } },
  { id: 'serangan-angin', name: 'Tailwind Strike', icon: 'wind', cost: 1, type: 'attack', rarity: 'common', text: 'Deal 6 + 3/Wind in Tailwind.', fx: { dmg: 6, dmgPerWind: 2 }, up: { dmg: 2, dmgPerWind: 1 } },
  { id: 'pukul-gada', name: 'Mace Smash', icon: 'hammer', cost: 2, type: 'attack', rarity: 'common', text: 'Deal 12 damage.', fx: { dmg: 12 }, up: { dmg: 4 } },
  { id: 'serangan-ombak', name: 'Wave Strike', icon: 'wave', cost: 1, type: 'attack', rarity: 'common', text: 'Deal 5 damage to ALL enemies.', fx: { dmg: 5, aoe: true }, up: { dmg: 3 } },
  { id: 'panah-beracun', name: 'Venom Arrow', icon: 'bow', cost: 1, type: 'attack', rarity: 'common', text: 'Deal 5 damage. Apply 3 Poison.', fx: { dmg: 5, poison: 3 }, up: { dmg: 2, poison: 2 } },
  { id: 'sabet-parang', name: 'Parang Sweep', icon: 'machete', cost: 1, type: 'attack', rarity: 'common', text: 'Deal 6 damage. Draw 1 card. Plunder 3 Ducats.', fx: { dmg: 6, draw: 1, gold: 3 }, up: { dmg: 3, draw: 1, gold: 2 } },
  { id: 'tendangan-badai', name: 'Badik Kilat', icon: 'sword', cost: 0, type: 'attack', rarity: 'common', text: 'Deal 3 damage.', fx: { dmg: 3 }, up: { dmg: 2 } },
  { id: 'tembak-meriam', name: 'Cannon Shot', icon: 'bomb', cost: 2, type: 'attack', rarity: 'common', text: 'Deal 14 damage.', fx: { dmg: 14 }, up: { dmg: 5 } },
  { id: 'ledakan-racun', name: 'Venom Burst', icon: 'venomSkull', cost: 1, type: 'attack', rarity: 'common', text: 'Deal 3 damage. Trigger all Poison on the target now.', fx: { dmg: 3, poisonBurst: true }, up: { dmg: 2 } },
  { id: 'serbuan-kapal', name: 'Ship Charge', icon: 'boat', cost: 2, type: 'attack', rarity: 'common', text: 'Deal 10 damage. Gain 4 Block.', fx: { dmg: 10, block: 4 }, up: { dmg: 3, block: 2 } },
  { id: 'cakar-harimau', name: 'Tiger Claw', icon: 'claw', cost: 1, type: 'attack', rarity: 'common', text: 'Deal 7 damage. Apply 1 Vulnerable.', fx: { dmg: 7, vuln: 1 }, up: { dmg: 3, vuln: 1 } },
  { id: 'gigitan-ular', name: 'Serpent Bite', icon: 'venom', cost: 1, type: 'attack', rarity: 'common', text: 'Deal 4 damage. Apply 4 Poison. Plunder 3 Ducats.', fx: { dmg: 4, poison: 4, gold: 3 }, up: { dmg: 2, poison: 2, gold: 2 } },
  // ---- common skills ----
  { id: 'minum-jamu', name: 'Herbal Tonic', icon: 'cup', cost: 1, type: 'skill', rarity: 'common', text: 'Heal 5.', fx: { heal: 5 }, up: { heal: 3 } },
  { id: 'bertahan', name: 'Hold Fast', icon: 'anchor', cost: 1, type: 'skill', rarity: 'common', text: 'Gain 8 Block.', fx: { block: 8 }, up: { block: 3 } },
  { id: 'kumpulkan-angin', name: 'Gather Wind', icon: 'wind', cost: 0, type: 'skill', rarity: 'common', text: 'Gain 1 Wind. Draw 1 card. Exhaust.', fx: { energy: 1, draw: 1, exhaust: true }, up: { energy: 1, draw: 1 } },
  { id: 'sembunyi-kabut', name: 'Mist Veil', icon: 'wind', cost: 1, type: 'skill', rarity: 'common', text: 'Gain 6 Block. Draw 1 card.', fx: { block: 6, draw: 1 }, up: { block: 3, draw: 1 } },
  { id: 'perban-daun', name: 'Leaf Bandage', icon: 'leaf', cost: 1, type: 'skill', rarity: 'common', text: 'Heal 4. Gain 4 Block.', fx: { heal: 4, block: 4 }, up: { heal: 2, block: 2 } },
  { id: 'tawar-menawar', name: 'Merchant\'s Bargain', icon: 'coin', cost: 1, type: 'skill', rarity: 'common', text: 'Spend 5 Ducats: Gain 12 Block. Draw 1 card.', fx: { spendGold: 5, block: 12, draw: 1 }, up: { spendGold: 5, block: 4, draw: 1 } },
  { id: 'isi-ulang', name: 'Reload', icon: 'cycle', cost: 0, type: 'skill', rarity: 'common', text: 'Draw 2 cards. Exhaust.', fx: { draw: 2, exhaust: true }, up: { draw: 1 } },
  { id: 'tahan-napas', name: 'Hold Breath', icon: 'wind', cost: 1, type: 'skill', rarity: 'common', text: 'Gain 9 Block.', fx: { block: 9 }, up: { block: 4 } },
  { id: 'racik-obat', name: 'Brew Remedy', icon: 'flask', cost: 1, type: 'skill', rarity: 'common', text: 'Heal 6.', fx: { heal: 6 }, up: { heal: 4 } },
  { id: 'layar-terkembang', name: 'Full Sail', icon: 'boat', cost: 1, type: 'skill', rarity: 'common', text: 'Gain 5 Block. Draw 1 card.', fx: { block: 5, draw: 1 }, up: { block: 3, draw: 1 } },
  { id: 'koin-keberuntungan', name: 'Lucky Coin', icon: 'coin', cost: 0, type: 'skill', rarity: 'common', text: 'Gain 10 Ducats.', fx: { gold: 10 }, up: { gold: 6 } },
  { id: 'doa-syukur', name: 'Thanksgiving', icon: 'lotus', cost: 2, type: 'skill', rarity: 'common', text: 'Heal 10.', fx: { heal: 10 }, up: { heal: 5 } },
  // ---- uncommon attacks ----
  { id: 'badai-rempah', cargo: true, name: 'Spice Storm', icon: 'chili', cost: 2, type: 'attack', rarity: 'uncommon', text: 'CARGO. Deal 8 damage to ALL enemies. Apply 2 Poison. Hold to export.', fx: { dmg: 8, aoe: true, poison: 2 }, up: { dmg: 3, poison: 1 } },
  { id: 'amuk-kraken', name: 'Kraken Rage', icon: 'kraken', cost: 3, type: 'attack', rarity: 'uncommon', text: 'Deal 18 damage.', fx: { dmg: 18 }, up: { dmg: 6 } },
  { id: 'serangan-kilat', name: 'Lightning Strike', icon: 'bolt', cost: 1, type: 'attack', rarity: 'uncommon', text: 'Deal 6 damage. Gain 1 Wind.', fx: { dmg: 6, energy: 1 }, up: { dmg: 3, energy: 1 } },
  { id: 'hujan-panah', name: 'Arrow Rain', icon: 'bow', cost: 2, type: 'attack', rarity: 'uncommon', text: 'Deal 4 damage, 3 times.', fx: { dmg: 4, hits: 3 }, up: { dmg: 2 } },
  { id: 'tebasan-naga', name: 'Tebasan Naga Api', icon: 'dragon', cost: 2, type: 'attack', rarity: 'uncommon', text: 'Deal 16 damage.', fx: { dmg: 16 }, up: { dmg: 5 } },
  { id: 'ledakan-mesiu', name: 'Powder Blast', icon: 'bomb', cost: 2, type: 'attack', rarity: 'uncommon', text: 'Deal 12 damage to ALL enemies.', fx: { dmg: 12, aoe: true }, up: { dmg: 4 } },
  { id: 'tikaman-berbisa', name: 'Venom Sting', icon: 'fang', cost: 1, type: 'attack', rarity: 'uncommon', text: 'Deal 7 damage. Apply 5 Poison.', fx: { dmg: 7, poison: 5 }, up: { dmg: 3, poison: 2 } },
  { id: 'pukulan-gajah', name: 'Elephant Slam', icon: 'burst', cost: 2, type: 'attack', rarity: 'uncommon', text: 'Deal 13 damage. Apply 2 Vulnerable.', fx: { dmg: 13, vuln: 2 }, up: { dmg: 4, vuln: 1 } },
  { id: 'serbuan-lumba', name: 'Dolphin Rush', icon: 'wave', cost: 1, type: 'attack', rarity: 'uncommon', text: 'Deal 8 damage. Draw 1 card.', fx: { dmg: 8, draw: 1 }, up: { dmg: 3, draw: 1 } },
  { id: 'cakar-garuda', name: 'Garuda Talon', icon: 'wing', cost: 2, type: 'attack', rarity: 'uncommon', text: 'Deal 15 damage.', fx: { dmg: 15 }, up: { dmg: 5 } },
  // ---- uncommon skills ----
  { id: 'meditasi', name: 'Meditation', icon: 'lotus', cost: 1, type: 'skill', rarity: 'uncommon', text: 'Gain 2 Wind. Draw 1 card.', fx: { energy: 2, draw: 1 }, up: { energy: 1, draw: 1 } },
  { id: 'perisai-baja', name: 'Steel Shield', icon: 'shield', cost: 2, type: 'skill', rarity: 'uncommon', text: 'Gain 14 Block.', fx: { block: 14 }, up: { block: 5 } },
  { id: 'ramuan-kuat', name: 'Might Potion', icon: 'burst', cost: 1, type: 'skill', rarity: 'uncommon', text: 'Gain 2 Strength.', fx: { str: 2 }, up: { str: 1 } },
  { id: 'racun-mematikan', name: 'Deadly Venom', icon: 'skull', cost: 2, type: 'skill', rarity: 'uncommon', text: 'Apply 6 Poison. Apply 1 Vulnerable.', fx: { poison: 6, vuln: 1 }, up: { poison: 3, vuln: 1 } },
  { id: 'peta-harta', name: 'Treasure Map', icon: 'map', cost: 1, type: 'skill', rarity: 'uncommon', text: 'Gain 25 Ducats. Draw 2. Exhaust.', fx: { gold: 25, draw: 2, exhaust: true }, up: { gold: 10, draw: 1 } },
  { id: 'angin-puyuh', name: 'Monsoon Squall', icon: 'storm', cost: 1, type: 'attack', rarity: 'uncommon', text: 'Deal 5 damage to ALL enemies. Gain 5 Block.', fx: { dmg: 5, aoe: true, block: 5 }, up: { dmg: 2, block: 2 } },
  { id: 'jampi-pelindung', name: 'Ward Charm', icon: 'eye', cost: 1, type: 'skill', rarity: 'uncommon', text: 'Gain 8 Block. Heal 4.', fx: { block: 8, heal: 4 }, up: { block: 3, heal: 2 } },
  { id: 'seruan-awak', name: 'Crew Call', icon: 'burst', cost: 0, type: 'skill', rarity: 'uncommon', text: 'Draw 3 cards. Exhaust.', fx: { draw: 3, exhaust: true }, up: { draw: 1 } },
  { id: 'tukar-rempah', cargo: true, name: 'Spice Trade', icon: 'cycle', cost: 1, type: 'skill', rarity: 'uncommon', text: 'CARGO. Draw 2 cards. Gain 1 Wind. Hold to export.', fx: { draw: 2, energy: 1 }, up: { draw: 1, energy: 1 } },
  { id: 'istirahat-sejenak', name: 'Brief Rest', icon: 'moon', cost: 0, type: 'skill', rarity: 'uncommon', text: 'Heal 6. Gain 6 Block.', fx: { heal: 6, block: 6 }, up: { heal: 3, block: 3 } },
  // ---- uncommon powers ----
  { id: 'kompas-ajaib', name: 'Pedoman Samudra', icon: 'compass', cost: 1, type: 'power', rarity: 'uncommon', text: 'Each turn: Gain 1 Wind.', fx: { power: 'energy', val: 1 }, up: { val: 1 } },
  { id: 'jimat-pelaut', name: 'Sailor\'s Charm', icon: 'eye', cost: 1, type: 'power', rarity: 'uncommon', text: 'At the start of each combat: Gain 6 Block.', fx: { power: 'blockStart', val: 6 }, up: { val: 4 } },
  { id: 'aura-pedas', name: 'Spicy Aura', icon: 'chili', cost: 2, type: 'power', rarity: 'uncommon', text: 'Attackers take 3 damage.', fx: { power: 'thorns', val: 3 }, up: { val: 2 } },
  { id: 'darah-naga', name: 'Dragon Blood', icon: 'dragon', cost: 2, type: 'power', rarity: 'uncommon', text: 'Gain 2 Strength.', fx: { power: 'str', val: 2 }, up: { val: 1 } },
  // ---- rare attacks ----
  { id: 'murka-samudra', name: 'Ocean\'s Wrath', icon: 'wave', cost: 3, type: 'attack', rarity: 'rare', text: 'Deal 24 damage to ALL enemies.', fx: { dmg: 24, aoe: true }, up: { dmg: 8 } },
  { id: 'tarian-keris', name: 'Kris Dance', icon: 'dagger', cost: 2, type: 'attack', rarity: 'rare', text: 'Deal 5 damage, 4 times.', fx: { dmg: 5, hits: 4 }, up: { dmg: 2 } },
  { id: 'racun-raja', name: 'King\'s Venom', icon: 'skull', cost: 2, type: 'attack', rarity: 'rare', text: 'Apply 10 Poison.', fx: { poison: 10 }, up: { poison: 4 } },
  { id: 'hantaman-badai', name: 'Tempest Slam', icon: 'storm', cost: 3, type: 'attack', rarity: 'rare', text: 'Deal 20 damage. Apply 3 Vulnerable.', fx: { dmg: 20, vuln: 3 }, up: { dmg: 6, vuln: 1 } },
  // ---- rare skills ----
  { id: 'pesta-rempah', cargo: true, name: 'Spice Feast', icon: 'coin', cost: 2, type: 'skill', rarity: 'rare', text: 'CARGO. Draw 4 cards. Gain 1 Wind. Heal 5. Hold to export.', fx: { draw: 4, energy: 1, heal: 5 }, up: { draw: 1, heal: 3 } },
  { id: 'perisai-dewa', name: 'Perisai Majapahit', icon: 'shield', cost: 3, type: 'skill', rarity: 'rare', text: 'Gain 22 Block.', fx: { block: 22 }, up: { block: 8 } },
  { id: 'doa-leluhur', name: 'Ancestor\'s Prayer', icon: 'lotus', cost: 2, type: 'skill', rarity: 'rare', text: 'Heal 14. Draw 2 cards.', fx: { heal: 14, draw: 2 }, up: { heal: 5, draw: 1 } },
  // ---- rare powers ----
  { id: 'mahkota-rempah', name: 'Spice Crown', icon: 'crown', cost: 2, type: 'power', rarity: 'rare', text: 'Gain 3 Strength.', fx: { power: 'str', val: 3 }, up: { val: 1 } },
  { id: 'kulit-baja', name: 'Steel Skin', icon: 'shield', cost: 2, type: 'power', rarity: 'rare', text: 'At the start of each turn: Gain 8 Block.', fx: { power: 'blockStart', val: 8 }, up: { val: 4 } },
  { id: 'hati-samudra', name: 'Ocean Heart', icon: 'heart', cost: 2, type: 'power', rarity: 'rare', text: 'At the start of each turn: Heal 3.', fx: { power: 'healTurn', val: 3 }, up: { val: 2 } },
  { id: 'mata-elang', name: 'Eagle Eye', icon: 'wing', cost: 1, type: 'power', rarity: 'rare', text: 'Each turn: draw 1 extra card.', fx: { power: 'drawTurn', val: 1 }, up: { val: 1 } },
  { id: 'kutukan-badai', name: 'Storm Curse', icon: 'storm', cost: 2, type: 'power', rarity: 'rare', text: 'At combat start: Apply 2 Poison to all enemies.', fx: { power: 'poisonStart', val: 2 }, up: { val: 1 } },
];

export const STARTER_DECK = [
  'tebas-golok', 'tebas-golok', 'tebas-golok', 'serangan-angin',
  'perisai-rotan', 'perisai-rotan', 'perisai-rotan',
  'serbuk-lada', 'serbuk-lada', 'tukar-rempah',
];

// ---- Relics: hook = kapan aktif; kind = apa yang terjadi ----
// hook: combatStart | turnStart | turnEnd | combatEnd | kill | rest | shop | maxHp | goldStart | cardReward
export const RELICS = [
  { id: 'kompas-kuningan', name: 'Brass Compass', icon: 'compass', rarity: 'common', text: 'At combat start: Gain 1 Wind on the first turn.', hook: 'combatStart', kind: 'energy', val: 1 },
  { id: 'jimat-ibu', name: 'Mother\'s Charm', icon: 'lotus', rarity: 'common', text: 'After combat: heal 6.', hook: 'combatEnd', kind: 'heal', val: 6 },
  { id: 'kantong-emas', name: 'Gold Pouch', icon: 'coin', rarity: 'common', text: 'At the start of the run: gain 50 Ducats.', hook: 'goldStart', kind: 'gold', val: 50 },
  { id: 'gelang-mutiara', name: 'Pearl Bracelet', icon: 'ring', rarity: 'common', text: 'At the start of each turn: Gain 2 Block.', hook: 'turnStart', kind: 'block', val: 2 },
  { id: 'keris-pusaka', name: 'Heirloom Kris', icon: 'dagger', rarity: 'common', text: 'At combat start: Gain 1 Strength.', hook: 'combatStart', kind: 'str', val: 1 },
  { id: 'topi-pelaut', name: 'Sailor\'s Hat', icon: 'hat', rarity: 'common', text: 'Whenever you kill an enemy: gain 8 Ducats.', hook: 'kill', kind: 'gold', val: 8 },
  { id: 'botol-jamu', name: 'Tonic Flask', icon: 'bottle', rarity: 'common', text: 'Rest heals 8 more.', hook: 'rest', kind: 'heal', val: 8 },
  { id: 'kain-tenun', name: 'Woven Cloth', icon: 'gem', rarity: 'common', text: 'Shop prices 15% cheaper.', hook: 'shop', kind: 'discount', val: 15 },
  { id: 'cincin-badai', name: 'Storm Ring', icon: 'ring', rarity: 'uncommon', text: 'At the start of each turn: Gain 1 Wind if your hand is empty.', hook: 'turnStart', kind: 'energyEmpty', val: 1 },
  { id: 'taring-hiu', name: 'Shark Fang', icon: 'fang', rarity: 'uncommon', text: 'Whenever you kill an enemy: heal 4.', hook: 'kill', kind: 'heal', val: 4 },
  { id: 'lilin-keramat', name: 'Sacred Candle', icon: 'candle', rarity: 'uncommon', text: 'At combat start: Apply 2 Poison to all enemies.', hook: 'combatStart', kind: 'poisonAll', val: 2 },
  { id: 'buku-nahkoda', name: 'Captain\'s Logbook', icon: 'book', rarity: 'uncommon', text: 'Card rewards: 1 extra choice.', hook: 'cardReward', kind: 'extraChoice', val: 1 },
  { id: 'jantung-karang', name: 'Coral Heart', icon: 'rock', rarity: 'uncommon', text: 'Max HP +8.', hook: 'maxHp', kind: 'maxHp', val: 8 },
  { id: 'sisik-naga', name: 'Dragon Scale', icon: 'dragon', rarity: 'uncommon', text: 'At the end of your turn: Gain 4 Block.', hook: 'turnEnd', kind: 'block', val: 4 },
  { id: 'kendi-air', name: 'Holy Water Jug', icon: 'bottle', rarity: 'uncommon', text: 'After combat: heal 10.', hook: 'combatEnd', kind: 'heal', val: 10 },
  { id: 'teropong-elang', name: 'Eagle Spyglass', icon: 'eye', rarity: 'uncommon', text: 'At combat start: draw 2 extra cards.', hook: 'combatStart', kind: 'draw', val: 2 },
  { id: 'mahkota-laut', name: 'Sea Crown', icon: 'crown', rarity: 'rare', text: 'At the start of each turn: Gain 1 Strength.', hook: 'turnStart', kind: 'str', val: 1 },
  { id: 'hati-kraken', name: 'Kraken Heart', icon: 'kraken', rarity: 'rare', text: 'Heal 1 at turn start, max 5 per combat.', hook: 'turnStart', kind: 'heal', val: 1 },
  { id: 'pedang-samudra', name: 'Ocean Blade', icon: 'sword', rarity: 'rare', text: 'At combat start: Gain 3 Strength.', hook: 'combatStart', kind: 'str', val: 3 },
  { id: 'perisai-dewa-relic', name: 'Ancient Perisai Majapahit', icon: 'shield', rarity: 'rare', text: 'At combat start: Gain 12 Block.', hook: 'combatStart', kind: 'block', val: 12 },
  { id: 'koin-hantu', name: 'Ghost Coin', icon: 'coin', rarity: 'rare', text: 'Whenever you kill an enemy: gain 15 Ducats.', hook: 'kill', kind: 'gold', val: 15 },
  { id: 'bintang-pemandu', name: 'Guiding Star', icon: 'star', rarity: 'rare', text: 'At the start of each turn: Gain 1 Wind.', hook: 'turnStart', kind: 'energy', val: 1 },
  { id: 'gigi-naga', name: 'Dragon Fang', icon: 'flame', rarity: 'rare', text: 'At the end of your turn: Deal 3 damage to all enemies.', hook: 'turnEnd', kind: 'dmgAll', val: 3 },
  { id: 'tas-rempah', name: 'Magic Spice Bag', icon: 'gem', rarity: 'rare', text: 'After combat: gain 20 Ducats.', hook: 'combatEnd', kind: 'gold', val: 20 },
];

// ---- Musuh: moves: atk {d, hits?} | block {b} | vuln {d,v} | weak {d,w} | poison {d,p} | str {s} | heal {h} ----
export const ENEMIES = [
  // Act 1
  { id: 'perompak-muda', name: 'Young Pirate', icon: 'flag', hp: 28, act: 1, moves: [{ k: 'atk', d: 6 }, { k: 'atk', d: 8 }, { k: 'block', b: 6 }] },
  { id: 'ular-laut', name: 'Sea Serpent', icon: 'fang', hp: 24, act: 1, moves: [{ k: 'poison', d: 3, p: 3 }, { k: 'atk', d: 5 }, { k: 'atk', d: 4, hits: 2 }] },
  { id: 'bajak-mabuk', name: 'Drunken Raider', icon: 'cup', hp: 32, act: 1, moves: [{ k: 'atk', d: 7 }, { k: 'weak', d: 5, w: 1 }, { k: 'block', b: 8 }] },
  { id: 'camar-raksasa', name: 'Giant Gull', icon: 'wing', hp: 22, act: 1, moves: [{ k: 'atk', d: 5, hits: 2 }, { k: 'atk', d: 6 }, { k: 'vuln', d: 4, v: 1 }] },
  { id: 'penyelam-mutiara', name: 'Pearl Diver', icon: 'wave', hp: 26, act: 1, moves: [{ k: 'atk', d: 6 }, { k: 'block', b: 6 }, { k: 'atk', d: 9 }] },
  { id: 'tikus-kapal', name: 'Ship Rat', icon: 'claw', hp: 18, act: 1, moves: [{ k: 'atk', d: 4 }, { k: 'atk', d: 4, hits: 2 }, { k: 'poison', d: 2, p: 2 }] },
  // Act 2
  { id: 'kapten-perompak', name: 'Pirate Captain', icon: 'flag', hp: 42, act: 2, moves: [{ k: 'atk', d: 10 }, { k: 'atk', d: 7, hits: 2 }, { k: 'block', b: 10 }] },
  { id: 'hantu-karang', name: 'Reef Ghost', icon: 'ghost', hp: 38, act: 2, moves: [{ k: 'vuln', d: 6, v: 2 }, { k: 'atk', d: 9 }, { k: 'heal', h: 10 }] },
  { id: 'penjaga-kuil', name: 'Temple Guardian', icon: 'idol', hp: 46, act: 2, moves: [{ k: 'block', b: 12 }, { k: 'atk', d: 11 }, { k: 'str', s: 2 }] },
  { id: 'pedagang-gelap', name: 'Shadow Merchant', icon: 'mask', hp: 40, act: 2, moves: [{ k: 'poison', d: 5, p: 4 }, { k: 'atk', d: 8 }, { k: 'weak', d: 6, w: 1 }] },
  { id: 'badai-hidup', name: 'Living Storm', icon: 'storm', hp: 42, act: 2, moves: [{ k: 'atk', d: 8, hits: 2 }, { k: 'atk', d: 13 }, { k: 'block', b: 9 }] },
  { id: 'naga-kecil', name: 'Lesser Dragon', icon: 'dragon', hp: 44, act: 2, moves: [{ k: 'atk', d: 12 }, { k: 'poison', d: 4, p: 3 }, { k: 'str', s: 3 }] },
  // Act 3
  { id: 'laksamana-bajak', name: 'Pirate Admiral', icon: 'anchor', hp: 64, act: 3, moves: [{ k: 'atk', d: 14 }, { k: 'atk', d: 9, hits: 2 }, { k: 'block', b: 14 }] },
  { id: 'raksasa-laut', name: 'Sea Giant', icon: 'kraken', hp: 70, act: 3, moves: [{ k: 'atk', d: 16 }, { k: 'poison', d: 6, p: 4 }, { k: 'heal', h: 14 }] },
  { id: 'penjaga-harta', name: 'Treasure Guardian', icon: 'gem', hp: 62, act: 3, moves: [{ k: 'block', b: 16 }, { k: 'atk', d: 15 }, { k: 'str', s: 3 }] },
  { id: 'dukun-badai', name: 'Storm Shaman', icon: 'wizard', hp: 60, act: 3, moves: [{ k: 'vuln', d: 8, v: 2 }, { k: 'weak', d: 7, w: 2 }, { k: 'atk', d: 13 }] },
  { id: 'siluman-ombak', name: 'Wave Phantom', icon: 'wave', hp: 66, act: 3, moves: [{ k: 'atk', d: 12, hits: 2 }, { k: 'atk', d: 17 }, { k: 'block', b: 12 }] },
  { id: 'kapten-hantu', name: 'Ghost Captain', icon: 'skull', hp: 62, act: 3, moves: [{ k: 'atk', d: 15 }, { k: 'poison', d: 5, p: 5 }, { k: 'heal', h: 12 }] },
];

export const ELITES = [
  { id: 'kraken-muda', name: 'Young Kraken', icon: 'kraken', hp: 58, act: 1, moves: [{ k: 'atk', d: 10, hits: 2 }, { k: 'atk', d: 15 }, { k: 'block', b: 12 }] },
  { id: 'raja-bajak', name: 'Pirate King', icon: 'crown', hp: 64, act: 1, moves: [{ k: 'atk', d: 13 }, { k: 'str', s: 3 }, { k: 'atk', d: 9, hits: 2 }] },
  { id: 'naga-laut', name: 'Sea Dragon', icon: 'dragon', hp: 80, act: 2, moves: [{ k: 'atk', d: 16 }, { k: 'poison', d: 6, p: 4 }, { k: 'str', s: 3 }] },
  { id: 'penjaga-candi', name: 'Shrine Guardian', icon: 'temple', hp: 84, act: 2, moves: [{ k: 'block', b: 18 }, { k: 'atk', d: 17 }, { k: 'vuln', d: 9, v: 2 }] },
  { id: 'badai-abadi', name: 'Eternal Storm', icon: 'storm', hp: 94, act: 3, moves: [{ k: 'atk', d: 14, hits: 2 }, { k: 'atk', d: 20 }, { k: 'weak', d: 10, w: 2 }] },
  { id: 'ratu-mutiara', name: 'Pearl Queen', icon: 'crown', hp: 90, act: 3, moves: [{ k: 'atk', d: 18 }, { k: 'heal', h: 16 }, { k: 'poison', d: 7, p: 5 }] },
];

export const BOSSES = [
  { id: 'kapten-hitam', name: 'Black Pirate Captain', icon: 'flag', hp: 78, act: 1, moves: [{ k: 'atk', d: 12 }, { k: 'atk', d: 8, hits: 2 }, { k: 'block', b: 14 }, { k: 'str', s: 2 }] },
  { id: 'naga-samudra', name: 'Ocean Dragon', icon: 'dragon', hp: 118, act: 2, moves: [{ k: 'atk', d: 18 }, { k: 'poison', d: 7, p: 4 }, { k: 'atk', d: 11, hits: 2 }, { k: 'str', s: 3 }] },
  { id: 'raja-rempah', name: 'Sang Naga Banda Api', icon: 'dragon', hp: 150, act: 3, moves: [{ k: 'atk', d: 20 }, { k: 'vuln', d: 10, v: 2 }, { k: 'atk', d: 13, hits: 2 }, { k: 'heal', h: 20 }] },
];

// ---- Event: pilihan 2, hasil langsung ----
export const EVENTS = [
  { id: 'pedagang-misterius', title: 'Mysterious Merchant', icon: 'wizard', text: 'A hooded merchant offers a rare relic for 75 gold.',
    options: [
      { label: 'Buy relic (75 gold)', need: { gold: 75 }, effect: { relic: 'random', gold: -75 } },
      { label: 'Walk away', effect: {} },
    ] },
  { id: 'kuil-tua', title: 'Old Island Temple', icon: 'temple', text: 'An old stone temple glows with warm light. Praying here feels calming.',
    options: [
      { label: 'Pray (heal 12)', effect: { heal: 12 } },
      { label: 'Donate 20 gold (max HP +6)', need: { gold: 20 }, effect: { gold: -20, maxHp: 6 } },
    ] },
  { id: 'peti-harta', title: 'Treasure Chest', icon: 'gem', text: 'A wooden chest washed up on the beach. Its lock is rusted — it can be forced open.',
    options: [
      { label: 'Open the chest (+40 gold)', effect: { gold: 40 } },
      { label: 'Leave it (be careful)', effect: { heal: 4 } },
    ] },
  { id: 'nelayan-tua', title: 'Old Fisherman', icon: 'anchor', text: 'An old fisherman offers you warm tonic. He asks 15 gold in return.',
    options: [
      { label: 'Buy tonic (15 gold, heal 12)', need: { gold: 15 }, effect: { gold: -15, heal: 12 } },
      { label: 'Decline politely', effect: {} },
    ] },
  { id: 'botol-hanyut', title: 'Drifting Bottle', icon: 'bottle', text: 'A sealed bottle bobs beside the hull. Inside, a scrap of map and 30 gold.',
    options: [
      { label: 'Fish it out (+30 gold)', effect: { gold: 30 } },
      { label: 'Let it drift (heal 6)', effect: { heal: 6 } },
    ] },
  { id: 'pusaran-air', title: 'Whirlpool', icon: 'storm', text: 'A whirlpool spins ahead. Riding it saves time but rattles the hull.',
    options: [
      { label: 'Ride the current (heal 8)', effect: { heal: 8 } },
      { label: 'Steer around (max HP +4)', effect: { maxHp: 4 } },
    ] },
  { id: 'penumpang-gelap', title: 'Stowaway', icon: 'ghost', text: 'A stowaway is found hiding in the spice hold. He begs to stay aboard.',
    options: [
      { label: 'Take him aboard (+25 gold)', effect: { gold: 25 } },
      { label: 'Put him ashore (heal 10)', effect: { heal: 10 } },
    ] },
  { id: 'lelang-rempah', title: 'Spice Auction', icon: 'coin', text: 'A dockside auction sells a crate of nutmeg at a bargain.',
    options: [
      { label: 'Bid 40 gold (gain a relic)', need: { gold: 40 }, effect: { gold: -40, relic: 'random' } },
      { label: 'Pass (heal 6)', effect: { heal: 6 } },
    ] },
  { id: 'kuil-laut', title: 'Sea Shrine', icon: 'idol', text: 'A small shrine to the sea goddess stands on a rock. Offerings bring luck.',
    options: [
      { label: 'Offer 25 gold (max HP +6)', need: { gold: 25 }, effect: { gold: -25, maxHp: 6 } },
      { label: 'Bow and sail on (heal 8)', effect: { heal: 8 } },
    ] },
  { id: 'kabut-tebal', title: 'Fog Bank', icon: 'moon', text: 'Thick fog swallows the ship. The crew hears singing from the mist.',
    options: [
      { label: 'Follow the song (+35 gold)', effect: { gold: 35 } },
      { label: 'Row through quietly (heal 10)', effect: { heal: 10 } },
    ] },
  { id: 'korban-kapal', title: 'Castaway', icon: 'boat', text: 'A castaway clings to a broken mast. He offers a brass charm for rescue.',
    options: [
      { label: 'Rescue him (gain a relic)', effect: { relic: 'random' } },
      { label: 'Sail on (heal 6)', effect: { heal: 6 } },
    ] },
  { id: 'terumbu-karang', title: 'Coral Reef', icon: 'gem', text: 'A coral reef glitters below. Divers could pry loose a pearl.',
    options: [
      { label: 'Dive for pearls (+45 gold)', effect: { gold: 45 } },
      { label: 'Admire and sail on (max HP +4)', effect: { maxHp: 4 } },
    ] },
  { id: 'peringatan-badai', title: 'Storm Warning', icon: 'bolt', text: 'Dark clouds gather. The crew can batten down or outrun the squall.',
    options: [
      { label: 'Batten down (heal 12)', effect: { heal: 12 } },
      { label: 'Outrun it (+20 gold)', effect: { gold: 20 } },
    ] },
  { id: 'teluk-penyelundup', title: "Smuggler's Cove", icon: 'mask', text: 'A smuggler offers black-market spice at a steep price.',
    options: [
      { label: 'Pay 60 Ducats (gain a relic)', need: { gold: 60 }, effect: { gold: -60, relic: 'random' } },
      { label: 'Refuse (heal 8)', effect: { heal: 8 } },
    ] },
];

// ---- Peta: 3 babak, tiap babak 12 lantai + lantai bos (13 lantai total per babak) ----
export const ACTS = [
  { num: 1, name: 'Malacca Strait', color: '#2e8b8b' },
  { num: 2, name: 'Banda Sea', color: '#b3541e' },
  { num: 3, name: 'Spice Ocean', color: '#7a4a9e' },
];
export const FLOORS_PER_ACT = 12; // lantai 0..11 + bos di lantai 12
export const ROOM_TYPES = ['battle', 'elite', 'rest', 'shop', 'event', 'treasure', 'boss'];
