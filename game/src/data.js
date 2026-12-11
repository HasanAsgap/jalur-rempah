// JALUR REMPAH — data: kartu, relic, musuh, event, peta.
// Semua angka di sini NYATA dipakai game; judul entri memakai hitungan persis dari file ini.
// Kartu: fx = {dmg, hits, aoe, block, draw, energy, heal, gold, vuln, weak, poison, str,
//               power:'energy|blockStart|str|thorns|healTurn|drawTurn|poisonStart', exhaust}
// type: attack | skill | power. rarity: common | uncommon | rare.
export const CARDS = [
  // ---- starter (juga di pool) ----
  { id: 'tebas-golok', name: 'Tebas Golok', icon: '⚔️', cost: 1, type: 'attack', rarity: 'common', text: 'Serang 7.', fx: { dmg: 7 }, up: { dmg: 3 } },
  { id: 'perisai-rotan', name: 'Perisai Rotan', icon: '🛡️', cost: 1, type: 'skill', rarity: 'common', text: 'Perisai 6.', fx: { block: 6 }, up: { block: 3 } },
  { id: 'serbuk-lada', name: 'Serbuk Lada', icon: '🌶️', cost: 1, type: 'attack', rarity: 'common', text: 'Serang 4. Racun 2.', fx: { dmg: 4, poison: 2 }, up: { dmg: 2, poison: 1 } },
  { id: 'doa-pelaut', name: 'Doa Pelaut', icon: '🙏', cost: 1, type: 'skill', rarity: 'common', text: 'Pulih 3. Ambil 1 kartu.', fx: { heal: 3, draw: 1 }, up: { heal: 3, draw: 1 } },
  // ---- common attacks ----
  { id: 'tikam-keris', name: 'Tikam Keris', icon: '🗡️', cost: 1, type: 'attack', rarity: 'common', text: 'Serang 8.', fx: { dmg: 8 }, up: { dmg: 3 } },
  { id: 'lempar-tombak', name: 'Lempar Tombak', icon: '🎯', cost: 1, type: 'attack', rarity: 'common', text: 'Serang 7.', fx: { dmg: 7 }, up: { dmg: 3 } },
  { id: 'pukul-gada', name: 'Pukul Gada', icon: '🔨', cost: 2, type: 'attack', rarity: 'common', text: 'Serang 12.', fx: { dmg: 12 }, up: { dmg: 4 } },
  { id: 'serangan-ombak', name: 'Serangan Ombak', icon: '🌊', cost: 1, type: 'attack', rarity: 'common', text: 'Serang 5 ke SEMUA musuh.', fx: { dmg: 5, aoe: true }, up: { dmg: 3 } },
  { id: 'panah-beracun', name: 'Panah Beracun', icon: '🏹', cost: 1, type: 'attack', rarity: 'common', text: 'Serang 5. Racun 3.', fx: { dmg: 5, poison: 3 }, up: { dmg: 2, poison: 2 } },
  { id: 'sabet-parang', name: 'Sabet Parang', icon: '🔪', cost: 1, type: 'attack', rarity: 'common', text: 'Serang 6. Ambil 1 kartu.', fx: { dmg: 6, draw: 1 }, up: { dmg: 3, draw: 1 } },
  { id: 'tendangan-badai', name: 'Tendangan Badai', icon: '🦶', cost: 0, type: 'attack', rarity: 'common', text: 'Serang 3.', fx: { dmg: 3 }, up: { dmg: 2 } },
  { id: 'tembak-meriam', name: 'Tembak Meriam', icon: '💣', cost: 2, type: 'attack', rarity: 'common', text: 'Serang 14.', fx: { dmg: 14 }, up: { dmg: 5 } },
  { id: 'tusuk-trisula', name: 'Tusuk Trisula', icon: '🔱', cost: 1, type: 'attack', rarity: 'common', text: 'Serang 9.', fx: { dmg: 9 }, up: { dmg: 4 } },
  { id: 'serbuan-kapal', name: 'Serbuan Kapal', icon: '⛵', cost: 2, type: 'attack', rarity: 'common', text: 'Serang 10. Perisai 4.', fx: { dmg: 10, block: 4 }, up: { dmg: 3, block: 2 } },
  { id: 'cakar-harimau', name: 'Cakar Harimau', icon: '🐅', cost: 1, type: 'attack', rarity: 'common', text: 'Serang 7. Rapuh 1.', fx: { dmg: 7, vuln: 1 }, up: { dmg: 3, vuln: 1 } },
  { id: 'gigitan-ular', name: 'Gigitan Ular', icon: '🐍', cost: 1, type: 'attack', rarity: 'common', text: 'Serang 4. Racun 4.', fx: { dmg: 4, poison: 4 }, up: { dmg: 2, poison: 2 } },
  // ---- common skills ----
  { id: 'minum-jamu', name: 'Minum Jamu', icon: '🍵', cost: 1, type: 'skill', rarity: 'common', text: 'Pulih 5.', fx: { heal: 5 }, up: { heal: 3 } },
  { id: 'bertahan', name: 'Bertahan', icon: '🛡️', cost: 1, type: 'skill', rarity: 'common', text: 'Perisai 8.', fx: { block: 8 }, up: { block: 3 } },
  { id: 'kumpulkan-angin', name: 'Kumpulkan Angin', icon: '💨', cost: 0, type: 'skill', rarity: 'common', text: 'Angin +1. Ambil 1 kartu. Habis pakai.', fx: { energy: 1, draw: 1, exhaust: true }, up: { energy: 1, draw: 1 } },
  { id: 'sembunyi-kabut', name: 'Sembunyi Kabut', icon: '🌫️', cost: 1, type: 'skill', rarity: 'common', text: 'Perisai 6. Ambil 1 kartu.', fx: { block: 6, draw: 1 }, up: { block: 3, draw: 1 } },
  { id: 'perban-daun', name: 'Perban Daun', icon: '🍃', cost: 1, type: 'skill', rarity: 'common', text: 'Pulih 4. Perisai 4.', fx: { heal: 4, block: 4 }, up: { heal: 2, block: 2 } },
  { id: 'tawar-menawar', name: 'Tawar Menawar', icon: '🤝', cost: 1, type: 'skill', rarity: 'common', text: 'Emas +12. Ambil 1 kartu.', fx: { gold: 12, draw: 1 }, up: { gold: 8, draw: 1 } },
  { id: 'isi-ulang', name: 'Isi Ulang', icon: '🔄', cost: 0, type: 'skill', rarity: 'common', text: 'Ambil 2 kartu. Habis pakai.', fx: { draw: 2, exhaust: true }, up: { draw: 1 } },
  { id: 'tahan-napas', name: 'Tahan Napas', icon: '😤', cost: 1, type: 'skill', rarity: 'common', text: 'Perisai 9.', fx: { block: 9 }, up: { block: 4 } },
  { id: 'racik-obat', name: 'Racik Obat', icon: '⚗️', cost: 1, type: 'skill', rarity: 'common', text: 'Pulih 6.', fx: { heal: 6 }, up: { heal: 4 } },
  { id: 'layar-terkembang', name: 'Layar Terkembang', icon: '⛵', cost: 1, type: 'skill', rarity: 'common', text: 'Perisai 5. Ambil 1 kartu.', fx: { block: 5, draw: 1 }, up: { block: 3, draw: 1 } },
  { id: 'koin-keberuntungan', name: 'Koin Keberuntungan', icon: '🪙', cost: 0, type: 'skill', rarity: 'common', text: 'Emas +10.', fx: { gold: 10 }, up: { gold: 6 } },
  { id: 'doa-syukur', name: 'Doa Syukur', icon: '🙏', cost: 2, type: 'skill', rarity: 'common', text: 'Pulih 10.', fx: { heal: 10 }, up: { heal: 5 } },
  // ---- uncommon attacks ----
  { id: 'badai-rempah', name: 'Badai Rempah', icon: '🌶️', cost: 2, type: 'attack', rarity: 'uncommon', text: 'Serang 8 ke SEMUA musuh. Racun 2.', fx: { dmg: 8, aoe: true, poison: 2 }, up: { dmg: 3, poison: 1 } },
  { id: 'amuk-kraken', name: 'Amuk Kraken', icon: '🐙', cost: 3, type: 'attack', rarity: 'uncommon', text: 'Serang 18.', fx: { dmg: 18 }, up: { dmg: 6 } },
  { id: 'serangan-kilat', name: 'Serangan Kilat', icon: '⚡', cost: 1, type: 'attack', rarity: 'uncommon', text: 'Serang 6. Angin +1.', fx: { dmg: 6, energy: 1 }, up: { dmg: 3, energy: 1 } },
  { id: 'hujan-panah', name: 'Hujan Panah', icon: '🏹', cost: 2, type: 'attack', rarity: 'uncommon', text: 'Serang 4, 3 kali.', fx: { dmg: 4, hits: 3 }, up: { dmg: 2 } },
  { id: 'tebasan-naga', name: 'Tebasan Naga', icon: '🐉', cost: 2, type: 'attack', rarity: 'uncommon', text: 'Serang 16.', fx: { dmg: 16 }, up: { dmg: 5 } },
  { id: 'ledakan-mesiu', name: 'Ledakan Mesiu', icon: '🧨', cost: 2, type: 'attack', rarity: 'uncommon', text: 'Serang 12 ke SEMUA musuh.', fx: { dmg: 12, aoe: true }, up: { dmg: 4 } },
  { id: 'tikaman-berbisa', name: 'Tikaman Berbisa', icon: '🐍', cost: 1, type: 'attack', rarity: 'uncommon', text: 'Serang 7. Racun 5.', fx: { dmg: 7, poison: 5 }, up: { dmg: 3, poison: 2 } },
  { id: 'pukulan-gajah', name: 'Pukulan Gajah', icon: '🐘', cost: 2, type: 'attack', rarity: 'uncommon', text: 'Serang 13. Rapuh 2.', fx: { dmg: 13, vuln: 2 }, up: { dmg: 4, vuln: 1 } },
  { id: 'serbuan-lumba', name: 'Serbuan Lumba', icon: '🐬', cost: 1, type: 'attack', rarity: 'uncommon', text: 'Serang 8. Ambil 1 kartu.', fx: { dmg: 8, draw: 1 }, up: { dmg: 3, draw: 1 } },
  { id: 'cakar-garuda', name: 'Cakar Garuda', icon: '🦅', cost: 2, type: 'attack', rarity: 'uncommon', text: 'Serang 15.', fx: { dmg: 15 }, up: { dmg: 5 } },
  // ---- uncommon skills ----
  { id: 'meditasi', name: 'Meditasi', icon: '🧘', cost: 1, type: 'skill', rarity: 'uncommon', text: 'Angin +2. Ambil 1 kartu.', fx: { energy: 2, draw: 1 }, up: { energy: 1, draw: 1 } },
  { id: 'perisai-baja', name: 'Perisai Baja', icon: '🛡️', cost: 2, type: 'skill', rarity: 'uncommon', text: 'Perisai 14.', fx: { block: 14 }, up: { block: 5 } },
  { id: 'ramuan-kuat', name: 'Ramuan Kuat', icon: '💪', cost: 1, type: 'skill', rarity: 'uncommon', text: 'Kekuatan +2.', fx: { str: 2 }, up: { str: 1 } },
  { id: 'racun-mematikan', name: 'Racun Mematikan', icon: '☠️', cost: 2, type: 'skill', rarity: 'uncommon', text: 'Racun 6. Rapuh 1.', fx: { poison: 6, vuln: 1 }, up: { poison: 3, vuln: 1 } },
  { id: 'peta-harta', name: 'Peta Harta', icon: '🗺️', cost: 1, type: 'skill', rarity: 'uncommon', text: 'Emas +25. Ambil 2 kartu.', fx: { gold: 25, draw: 2 }, up: { gold: 10, draw: 1 } },
  { id: 'angin-puyuh', name: 'Angin Puyuh', icon: '🌪️', cost: 1, type: 'skill', rarity: 'uncommon', text: 'Serang 5 ke SEMUA musuh. Perisai 5.', fx: { dmg: 5, aoe: true, block: 5 }, up: { dmg: 2, block: 2 } },
  { id: 'jampi-pelindung', name: 'Jampi Pelindung', icon: '🔮', cost: 1, type: 'skill', rarity: 'uncommon', text: 'Perisai 8. Pulih 4.', fx: { block: 8, heal: 4 }, up: { block: 3, heal: 2 } },
  { id: 'seruan-awak', name: 'Seruan Awak', icon: '📣', cost: 0, type: 'skill', rarity: 'uncommon', text: 'Ambil 3 kartu. Habis pakai.', fx: { draw: 3, exhaust: true }, up: { draw: 1 } },
  { id: 'tukar-rempah', name: 'Tukar Rempah', icon: '🔄', cost: 1, type: 'skill', rarity: 'uncommon', text: 'Ambil 2 kartu. Angin +1.', fx: { draw: 2, energy: 1 }, up: { draw: 1, energy: 1 } },
  { id: 'istirahat-sejenak', name: 'Istirahat Sejenak', icon: '😴', cost: 0, type: 'skill', rarity: 'uncommon', text: 'Pulih 6. Perisai 6.', fx: { heal: 6, block: 6 }, up: { heal: 3, block: 3 } },
  // ---- uncommon powers ----
  { id: 'kompas-ajaib', name: 'Kompas Ajaib', icon: '🧭', cost: 1, type: 'power', rarity: 'uncommon', text: 'Tiap giliran: Angin +1.', fx: { power: 'energy', val: 1 }, up: { val: 1 } },
  { id: 'jimat-pelaut', name: 'Jimat Pelaut', icon: '🧿', cost: 1, type: 'power', rarity: 'uncommon', text: 'Awal tiap tempur: Perisai 6.', fx: { power: 'blockStart', val: 6 }, up: { val: 4 } },
  { id: 'aura-pedas', name: 'Aura Pedas', icon: '🌶️', cost: 2, type: 'power', rarity: 'uncommon', text: 'Musuh yang menyerangmu kena 3 luka.', fx: { power: 'thorns', val: 3 }, up: { val: 2 } },
  { id: 'darah-naga', name: 'Darah Naga', icon: '🐉', cost: 2, type: 'power', rarity: 'uncommon', text: 'Kekuatan +2.', fx: { power: 'str', val: 2 }, up: { val: 1 } },
  // ---- rare attacks ----
  { id: 'murka-samudra', name: 'Murka Samudra', icon: '🌊', cost: 3, type: 'attack', rarity: 'rare', text: 'Serang 24 ke SEMUA musuh.', fx: { dmg: 24, aoe: true }, up: { dmg: 8 } },
  { id: 'tarian-keris', name: 'Tarian Keris', icon: '🗡️', cost: 2, type: 'attack', rarity: 'rare', text: 'Serang 5, 4 kali.', fx: { dmg: 5, hits: 4 }, up: { dmg: 2 } },
  { id: 'racun-raja', name: 'Racun Raja', icon: '☠️', cost: 2, type: 'attack', rarity: 'rare', text: 'Racun 10.', fx: { poison: 10 }, up: { poison: 4 } },
  { id: 'hantaman-badai', name: 'Hantaman Badai', icon: '🌪️', cost: 3, type: 'attack', rarity: 'rare', text: 'Serang 20. Rapuh 3.', fx: { dmg: 20, vuln: 3 }, up: { dmg: 6, vuln: 1 } },
  // ---- rare skills ----
  { id: 'pesta-rempah', name: 'Pesta Rempah', icon: '🎉', cost: 2, type: 'skill', rarity: 'rare', text: 'Ambil 4 kartu. Angin +1. Pulih 5.', fx: { draw: 4, energy: 1, heal: 5 }, up: { draw: 1, heal: 3 } },
  { id: 'perisai-dewa', name: 'Perisai Dewa', icon: '🛡️', cost: 3, type: 'skill', rarity: 'rare', text: 'Perisai 22.', fx: { block: 22 }, up: { block: 8 } },
  { id: 'doa-leluhur', name: 'Doa Leluhur', icon: '🙏', cost: 2, type: 'skill', rarity: 'rare', text: 'Pulih 14. Ambil 2 kartu.', fx: { heal: 14, draw: 2 }, up: { heal: 5, draw: 1 } },
  // ---- rare powers ----
  { id: 'mahkota-rempah', name: 'Mahkota Rempah', icon: '👑', cost: 3, type: 'power', rarity: 'rare', text: 'Kekuatan +3.', fx: { power: 'str', val: 3 }, up: { val: 1 } },
  { id: 'kulit-baja', name: 'Kulit Baja', icon: '🛡️', cost: 2, type: 'power', rarity: 'rare', text: 'Awal tiap giliran: Perisai 8.', fx: { power: 'blockStart', val: 8 }, up: { val: 4 } },
  { id: 'hati-samudra', name: 'Hati Samudra', icon: '💙', cost: 2, type: 'power', rarity: 'rare', text: 'Awal tiap giliran: Pulih 3.', fx: { power: 'healTurn', val: 3 }, up: { val: 2 } },
  { id: 'mata-elang', name: 'Mata Elang', icon: '🦅', cost: 1, type: 'power', rarity: 'rare', text: 'Tiap giliran: ambil 1 kartu ekstra.', fx: { power: 'drawTurn', val: 1 }, up: { val: 1 } },
  { id: 'kutukan-badai', name: 'Kutukan Badai', icon: '⛈️', cost: 2, type: 'power', rarity: 'rare', text: 'Awal tempur: Racun 2 ke SEMUA musuh.', fx: { power: 'poisonStart', val: 2 }, up: { val: 1 } },
];

export const STARTER_DECK = [
  'tebas-golok', 'tebas-golok', 'tebas-golok', 'tebas-golok',
  'perisai-rotan', 'perisai-rotan', 'perisai-rotan',
  'serbuk-lada', 'serbuk-lada', 'doa-pelaut',
];

// ---- Relics: hook = kapan aktif; kind = apa yang terjadi ----
// hook: combatStart | turnStart | turnEnd | combatEnd | kill | rest | shop | maxHp | goldStart | cardReward
export const RELICS = [
  { id: 'kompas-kuningan', name: 'Kompas Kuningan', icon: '🧭', rarity: 'common', text: 'Awal tempur: Angin +1 di giliran pertama.', hook: 'combatStart', kind: 'energy', val: 1 },
  { id: 'jimat-ibu', name: 'Jimat Ibu', icon: '🤲', rarity: 'common', text: 'Sesudah tempur: pulih 6.', hook: 'combatEnd', kind: 'heal', val: 6 },
  { id: 'kantong-emas', name: 'Kantong Emas', icon: '💰', rarity: 'common', text: 'Awal lari: emas +50.', hook: 'goldStart', kind: 'gold', val: 50 },
  { id: 'gelang-mutiara', name: 'Gelang Mutiara', icon: '📿', rarity: 'common', text: 'Awal tiap giliran: Perisai 3.', hook: 'turnStart', kind: 'block', val: 3 },
  { id: 'keris-pusaka', name: 'Keris Pusaka', icon: '🗡️', rarity: 'common', text: 'Awal tempur: Kekuatan +1.', hook: 'combatStart', kind: 'str', val: 1 },
  { id: 'topi-pelaut', name: 'Topi Pelaut', icon: '🧢', rarity: 'common', text: 'Tiap bunuh musuh: emas +8.', hook: 'kill', kind: 'gold', val: 8 },
  { id: 'botol-jamu', name: 'Botol Jamu', icon: '🍶', rarity: 'common', text: 'Istirahat memulihkan 8 lebih banyak.', hook: 'rest', kind: 'heal', val: 8 },
  { id: 'kain-tenun', name: 'Kain Tenun', icon: '🧵', rarity: 'common', text: 'Harga pasar 15% lebih murah.', hook: 'shop', kind: 'discount', val: 15 },
  { id: 'cincin-badai', name: 'Cincin Badai', icon: '💍', rarity: 'uncommon', text: 'Awal tiap giliran: Angin +1 bila tangan kosong.', hook: 'turnStart', kind: 'energyEmpty', val: 1 },
  { id: 'taring-hiu', name: 'Taring Hiu', icon: '🦷', rarity: 'uncommon', text: 'Tiap bunuh musuh: pulih 4.', hook: 'kill', kind: 'heal', val: 4 },
  { id: 'lilin-keramat', name: 'Lilin Keramat', icon: '🕯️', rarity: 'uncommon', text: 'Awal tempur: Racun 2 ke semua musuh.', hook: 'combatStart', kind: 'poisonAll', val: 2 },
  { id: 'buku-nahkoda', name: 'Buku Nahkoda', icon: '📖', rarity: 'uncommon', text: 'Hadiah kartu: 1 pilihan ekstra.', hook: 'cardReward', kind: 'extraChoice', val: 1 },
  { id: 'jantung-karang', name: 'Jantung Karang', icon: '🪨', rarity: 'uncommon', text: 'Darah maks +8.', hook: 'maxHp', kind: 'maxHp', val: 8 },
  { id: 'sisik-naga', name: 'Sisik Naga', icon: '🐉', rarity: 'uncommon', text: 'Akhir giliran: Perisai 4.', hook: 'turnEnd', kind: 'block', val: 4 },
  { id: 'kendi-air', name: 'Kendi Air Suci', icon: '🏺', rarity: 'uncommon', text: 'Sesudah tempur: pulih 10.', hook: 'combatEnd', kind: 'heal', val: 10 },
  { id: 'teropong-elang', name: 'Teropong Elang', icon: '🔭', rarity: 'uncommon', text: 'Awal tempur: ambil 2 kartu ekstra.', hook: 'combatStart', kind: 'draw', val: 2 },
  { id: 'mahkota-laut', name: 'Mahkota Laut', icon: '👑', rarity: 'rare', text: 'Awal tiap giliran: Kekuatan +1.', hook: 'turnStart', kind: 'str', val: 1 },
  { id: 'hati-kraken', name: 'Hati Kraken', icon: '🐙', rarity: 'rare', text: 'Awal tiap giliran: pulih 4.', hook: 'turnStart', kind: 'heal', val: 4 },
  { id: 'pedang-samudra', name: 'Pedang Samudra', icon: '⚔️', rarity: 'rare', text: 'Awal tempur: Kekuatan +3.', hook: 'combatStart', kind: 'str', val: 3 },
  { id: 'perisai-dewa-relic', name: 'Perisai Dewa Kuno', icon: '🛡️', rarity: 'rare', text: 'Awal tempur: Perisai 12.', hook: 'combatStart', kind: 'block', val: 12 },
  { id: 'koin-hantu', name: 'Koin Hantu', icon: '🪙', rarity: 'rare', text: 'Tiap bunuh musuh: emas +15.', hook: 'kill', kind: 'gold', val: 15 },
  { id: 'bintang-pemandu', name: 'Bintang Pemandu', icon: '⭐', rarity: 'rare', text: 'Awal tiap giliran: Angin +1.', hook: 'turnStart', kind: 'energy', val: 1 },
  { id: 'gigi-naga', name: 'Gigi Naga Api', icon: '🔥', rarity: 'rare', text: 'Akhir giliran: 3 luka ke semua musuh.', hook: 'turnEnd', kind: 'dmgAll', val: 3 },
  { id: 'tas-rempah', name: 'Tas Rempah Ajaib', icon: '🎒', rarity: 'rare', text: 'Sesudah tempur: emas +20.', hook: 'combatEnd', kind: 'gold', val: 20 },
];

// ---- Musuh: moves: atk {d, hits?} | block {b} | vuln {d,v} | weak {d,w} | poison {d,p} | str {s} | heal {h} ----
export const ENEMIES = [
  // Act 1
  { id: 'perompak-muda', name: 'Perompak Muda', icon: '🏴‍☠️', hp: 28, act: 1, moves: [{ k: 'atk', d: 6 }, { k: 'atk', d: 8 }, { k: 'block', b: 6 }] },
  { id: 'ular-laut', name: 'Ular Laut', icon: '🐍', hp: 24, act: 1, moves: [{ k: 'poison', d: 3, p: 3 }, { k: 'atk', d: 5 }, { k: 'atk', d: 4, hits: 2 }] },
  { id: 'bajak-mabuk', name: 'Bajak Laut Mabuk', icon: '🍺', hp: 32, act: 1, moves: [{ k: 'atk', d: 7 }, { k: 'weak', d: 5, w: 1 }, { k: 'block', b: 8 }] },
  { id: 'camar-raksasa', name: 'Camar Raksasa', icon: '🦅', hp: 22, act: 1, moves: [{ k: 'atk', d: 5, hits: 2 }, { k: 'atk', d: 6 }, { k: 'vuln', d: 4, v: 1 }] },
  { id: 'penyelam-mutiara', name: 'Penyelam Mutiara', icon: '🤿', hp: 26, act: 1, moves: [{ k: 'atk', d: 6 }, { k: 'block', b: 6 }, { k: 'atk', d: 9 }] },
  { id: 'tikus-kapal', name: 'Tikus Kapal', icon: '🐀', hp: 18, act: 1, moves: [{ k: 'atk', d: 4 }, { k: 'atk', d: 4, hits: 2 }, { k: 'poison', d: 2, p: 2 }] },
  // Act 2
  { id: 'kapten-perompak', name: 'Kapten Perompak', icon: '🧔‍☠️', hp: 42, act: 2, moves: [{ k: 'atk', d: 10 }, { k: 'atk', d: 7, hits: 2 }, { k: 'block', b: 10 }] },
  { id: 'hantu-karang', name: 'Hantu Karang', icon: '👻', hp: 38, act: 2, moves: [{ k: 'vuln', d: 6, v: 2 }, { k: 'atk', d: 9 }, { k: 'heal', h: 10 }] },
  { id: 'penjaga-kuil', name: 'Penjaga Kuil', icon: '🗿', hp: 46, act: 2, moves: [{ k: 'block', b: 12 }, { k: 'atk', d: 11 }, { k: 'str', s: 2 }] },
  { id: 'pedagang-gelap', name: 'Pedagang Gelap', icon: '🎭', hp: 40, act: 2, moves: [{ k: 'poison', d: 5, p: 4 }, { k: 'atk', d: 8 }, { k: 'weak', d: 6, w: 1 }] },
  { id: 'badai-hidup', name: 'Badai Hidup', icon: '🌪️', hp: 42, act: 2, moves: [{ k: 'atk', d: 8, hits: 2 }, { k: 'atk', d: 13 }, { k: 'block', b: 9 }] },
  { id: 'naga-kecil', name: 'Naga Kecil', icon: '🐲', hp: 44, act: 2, moves: [{ k: 'atk', d: 12 }, { k: 'poison', d: 4, p: 3 }, { k: 'str', s: 3 }] },
  // Act 3
  { id: 'laksamana-bajak', name: 'Laksamana Bajak Laut', icon: '⚓', hp: 64, act: 3, moves: [{ k: 'atk', d: 14 }, { k: 'atk', d: 9, hits: 2 }, { k: 'block', b: 14 }] },
  { id: 'raksasa-laut', name: 'Raksasa Laut', icon: '🦑', hp: 70, act: 3, moves: [{ k: 'atk', d: 16 }, { k: 'poison', d: 6, p: 4 }, { k: 'heal', h: 14 }] },
  { id: 'penjaga-harta', name: 'Penjaga Harta Karun', icon: '💎', hp: 62, act: 3, moves: [{ k: 'block', b: 16 }, { k: 'atk', d: 15 }, { k: 'str', s: 3 }] },
  { id: 'dukun-badai', name: 'Dukun Badai', icon: '🧙', hp: 60, act: 3, moves: [{ k: 'vuln', d: 8, v: 2 }, { k: 'weak', d: 7, w: 2 }, { k: 'atk', d: 13 }] },
  { id: 'siluman-ombak', name: 'Siluman Ombak', icon: '🌊', hp: 66, act: 3, moves: [{ k: 'atk', d: 12, hits: 2 }, { k: 'atk', d: 17 }, { k: 'block', b: 12 }] },
  { id: 'kapten-hantu', name: 'Kapten Hantu', icon: '💀', hp: 62, act: 3, moves: [{ k: 'atk', d: 15 }, { k: 'poison', d: 5, p: 5 }, { k: 'heal', h: 12 }] },
];

export const ELITES = [
  { id: 'kraken-muda', name: 'Kraken Muda', icon: '🐙', hp: 58, act: 1, moves: [{ k: 'atk', d: 10, hits: 2 }, { k: 'atk', d: 15 }, { k: 'block', b: 12 }] },
  { id: 'raja-bajak', name: 'Raja Bajak Laut', icon: '👑', hp: 64, act: 1, moves: [{ k: 'atk', d: 13 }, { k: 'str', s: 3 }, { k: 'atk', d: 9, hits: 2 }] },
  { id: 'naga-laut', name: 'Naga Laut', icon: '🐉', hp: 80, act: 2, moves: [{ k: 'atk', d: 16 }, { k: 'poison', d: 6, p: 4 }, { k: 'str', s: 3 }] },
  { id: 'penjaga-candi', name: 'Penjaga Candi', icon: '🛕', hp: 84, act: 2, moves: [{ k: 'block', b: 18 }, { k: 'atk', d: 17 }, { k: 'vuln', d: 9, v: 2 }] },
  { id: 'badai-abadi', name: 'Badai Abadi', icon: '⛈️', hp: 94, act: 3, moves: [{ k: 'atk', d: 14, hits: 2 }, { k: 'atk', d: 20 }, { k: 'weak', d: 10, w: 2 }] },
  { id: 'ratu-mutiara', name: 'Ratu Mutiara', icon: '👸', hp: 90, act: 3, moves: [{ k: 'atk', d: 18 }, { k: 'heal', h: 16 }, { k: 'poison', d: 7, p: 5 }] },
];

export const BOSSES = [
  { id: 'kapten-hitam', name: 'Kapten Bajak Laut Hitam', icon: '🏴‍☠️', hp: 78, act: 1, moves: [{ k: 'atk', d: 12 }, { k: 'atk', d: 8, hits: 2 }, { k: 'block', b: 14 }, { k: 'str', s: 2 }] },
  { id: 'naga-samudra', name: 'Naga Samudra', icon: '🐉', hp: 118, act: 2, moves: [{ k: 'atk', d: 18 }, { k: 'poison', d: 7, p: 4 }, { k: 'atk', d: 11, hits: 2 }, { k: 'str', s: 3 }] },
  { id: 'raja-rempah', name: 'Raja Rempah Terkutuk', icon: '👑', hp: 150, act: 3, moves: [{ k: 'atk', d: 20 }, { k: 'vuln', d: 10, v: 2 }, { k: 'atk', d: 13, hits: 2 }, { k: 'heal', h: 20 }] },
];

// ---- Event: pilihan 2, hasil langsung ----
export const EVENTS = [
  { id: 'pedagang-misterius', title: 'Pedagang Misterius', icon: '🧙', text: 'Seorang pedagang berkerudung menawarkan relic langka seharga 75 emas.',
    options: [
      { label: 'Beli relic (75 emas)', need: { gold: 75 }, effect: { relic: 'random', gold: -75 } },
      { label: 'Pergi saja', effect: {} },
    ] },
  { id: 'kuil-tua', title: 'Kuil Tua di Pulau', icon: '🛕', text: 'Kuil batu tua memancarkan cahaya hangat. Berdoa di sini terasa menenangkan.',
    options: [
      { label: 'Berdoa (pulih 12)', effect: { heal: 12 } },
      { label: 'Bersedekah 20 emas (darah maks +6)', need: { gold: 20 }, effect: { gold: -20, maxHp: 6 } },
    ] },
  { id: 'peti-harta', title: 'Peti Harta Karun', icon: '🧰', text: 'Peti kayu hanyut terdampar di pantai. Gemboknya berkarat — bisa dibuka paksa.',
    options: [
      { label: 'Buka peti (+40 emas)', effect: { gold: 40 } },
      { label: 'Biarkan (hati-hati)', effect: { heal: 4 } },
    ] },
  { id: 'nelayan-tua', title: 'Nelayan Tua', icon: '🎣', text: 'Nelayan tua menawarimu jamu hangat. Ia meminta 15 emas sebagai ganti.',
    options: [
      { label: 'Beli jamu (15 emas, pulih 12)', need: { gold: 15 }, effect: { gold: -15, heal: 12 } },
      { label: 'Tolak dengan sopan', effect: {} },
    ] },
];

// ---- Peta: 3 babak, tiap babak 12 lantai + lantai bos (13 lantai total per babak) ----
export const ACTS = [
  { num: 1, name: 'Selat Malaka', color: '#2e8b8b' },
  { num: 2, name: 'Laut Banda', color: '#b3541e' },
  { num: 3, name: 'Samudra Rempah', color: '#7a4a9e' },
];
export const FLOORS_PER_ACT = 12; // lantai 0..11 + bos di lantai 12
export const ROOM_TYPES = ['battle', 'elite', 'rest', 'shop', 'event', 'treasure', 'boss'];
