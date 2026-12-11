// JALUR REMPAH — render: semua layar digambar di satu canvas 1280x800.
// Tiap layar mendaftarkan zona klik ke `zones` (dipakai main.js untuk input).
import { cardById, relicById } from './engine.js';
import { CARDS, ACTS, FLOORS_PER_ACT } from './data.js';

export const W = 1280, H = 800;

const C = {
  sea1: '#06222e', sea2: '#0e4d5c', sea3: '#14606e',
  gold: '#d9a441', goldD: '#a67c22', parchment: '#f3e2c0', parchmentD: '#e0c896',
  ink: '#2b1d0e', red: '#c65a2e', teal: '#1f7a6d', purple: '#7a4a9e',
  hp: '#e05252', hpBg: '#3a1a1a', block: '#7fb3d5', panel: 'rgba(8,34,46,0.92)',
  panelEdge: '#d9a441', white: '#f7f2e7', muted: '#b9c9c4',
};

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}

function panel(ctx, x, y, w, h, fill = C.panel, edge = C.panelEdge) {
  rr(ctx, x, y, w, h, 12); ctx.fillStyle = fill; ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = edge; ctx.stroke();
}

function text(ctx, s, x, y, size, color, align = 'left', weight = 'normal', font = 'sans-serif') {
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillText(s, x, y);
}

function wrapText(ctx, s, x, y, maxW, size, color, lh = 20) {
  ctx.font = `${size}px sans-serif`; ctx.fillStyle = color; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  const words = String(s).split(' ');
  let line = '', yy = y;
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line) { ctx.fillText(line, x, yy); line = w; yy += lh; }
    else line = test;
  }
  ctx.fillText(line, x, yy);
  return yy;
}

function hpBar(ctx, x, y, w, h, hp, maxHp, showText = true) {
  rr(ctx, x, y, w, h, h / 2); ctx.fillStyle = C.hpBg; ctx.fill();
  if (hp > 0) {
    rr(ctx, x, y, Math.max(h, w * hp / maxHp), h, h / 2); ctx.fillStyle = C.hp; ctx.fill();
  }
  if (showText) text(ctx, `${Math.ceil(hp)} / ${maxHp}`, x + w / 2, y + h / 2 + 1, 13, '#fff', 'center', 'bold');
}

function statusLine(ctx, x, y, items) {
  // items: [{icon, val, color}]
  let cx = x;
  for (const it of items) {
    if (!it.val) continue;
    text(ctx, it.icon, cx, y, 16, '#fff', 'left');
    const wIcon = ctx.measureText(it.icon).width;
    text(ctx, String(it.val), cx + wIcon + 2, y, 15, it.color || '#fff', 'left', 'bold');
    cx += wIcon + 2 + ctx.measureText(String(it.val)).width + 14;
  }
}

function bgSea(ctx, run) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, C.sea1); g.addColorStop(0.6, C.sea2); g.addColorStop(1, '#0a3542');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    for (let x = 0; x <= W; x += 20) ctx.lineTo(x, 120 + i * 130 + Math.sin(x / 90 + i * 2) * 12);
    ctx.stroke();
  }
  text(ctx, '🌶️', 40, 760, 34, '#fff');
  text(ctx, '⛵', 1210, 120, 30, '#fff');
}

const TYPE_COLOR = { attack: '#a83c22', skill: '#1f6f8b', power: '#6b3fa0' };
const RARITY_COLOR = { common: '#cfd8dc', uncommon: '#4fc3f7', rare: '#ffd54f' };

export function drawCard(ctx, card, x, y, w, h, opts = {}) {
  const base = cardById(card.id);
  const fx = { ...base.fx };
  if (card.up && base.up) for (const [k, v] of Object.entries(base.up)) fx[k] = (fx[k] ?? 0) + v;
  const lift = opts.hover ? -14 : 0;
  y += lift;
  rr(ctx, x, y, w, h, 12);
  ctx.fillStyle = C.parchment; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = opts.selected ? C.gold : RARITY_COLOR[base.rarity]; ctx.stroke();
  // pita tipe
  ctx.fillStyle = TYPE_COLOR[base.type];
  ctx.fillRect(x + 3, y + 3, w - 6, 26);
  text(ctx, base.type === 'attack' ? 'SERANG' : base.type === 'skill' ? 'TAKTIK' : 'JIMAT', x + w / 2, y + 17, 12, '#fff', 'center', 'bold');
  // biaya
  ctx.beginPath(); ctx.arc(x + 22, y + 22, 15, 0, Math.PI * 2);
  ctx.fillStyle = '#1b4f72'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#fff'; ctx.stroke();
  text(ctx, String(base.cost), x + 22, y + 23, 16, '#fff', 'center', 'bold');
  if (card.up) text(ctx, '+', x + w - 16, y + 22, 18, C.goldD, 'center', 'bold');
  // art emoji
  text(ctx, base.icon, x + w / 2, y + h * 0.42, Math.floor(h * 0.30), '#fff', 'center');
  text(ctx, base.name, x + w / 2, y + h * 0.68, 15, C.ink, 'center', 'bold');
  ctx.font = '13px sans-serif';
  const lines = wrapCardText(ctx, base.text, w - 18);
  let ty = y + h * 0.76;
  ctx.fillStyle = '#4a3520'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (const ln of lines) { ctx.fillText(ln, x + w / 2, ty); ty += 16; }
  if (opts.price !== undefined) {
    panel(ctx, x + w / 2 - 42, y + h - 6, 84, 26, '#3a2a12', C.gold);
    text(ctx, `🪙 ${opts.price}`, x + w / 2, y + h + 7, 14, C.gold, 'center', 'bold');
  }
  return { x, y: y - lift, w, h };
}

function wrapCardText(ctx, s, maxW) {
  const words = s.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; }
    else line = test;
  }
  lines.push(line);
  return lines.slice(0, 3);
}

function drawEnemy(ctx, e, x, y, size, run) {
  const s = size;
  // bayangan + badan
  ctx.beginPath(); ctx.ellipse(x + s / 2, y + s + 6, s * 0.55, 10, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fill();
  rr(ctx, x, y, s, s, 18); ctx.fillStyle = 'rgba(20,40,50,0.85)'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = e.alive ? '#e8b64c' : '#666'; ctx.stroke();
  text(ctx, e.icon, x + s / 2, y + s * 0.42, Math.floor(s * 0.52), '#fff', 'center');
  text(ctx, e.name, x + s / 2, y + s + 26, 15, e.alive ? '#fff' : '#888', 'center', 'bold');
  hpBar(ctx, x, y + s + 44, s, 16, e.hp, e.maxHp);
  statusLine(ctx, x, y + s + 74, [
    { icon: '🛡️', val: e.block }, { icon: '💪', val: e.str },
    { icon: '💔', val: e.vuln }, { icon: '😖', val: e.weak }, { icon: '☠️', val: e.poison },
  ]);
  // intent bubble
  if (e.alive && e.intent) {
    const m = e.intent;
    let label = '?', icon = '❓';
    if (m.k === 'atk') { label = `${m.d + e.str}${m.hits ? '×' + m.hits : ''}`; icon = '⚔️'; }
    if (m.k === 'block') { label = `+${m.b}`; icon = '🛡️'; }
    if (m.k === 'vuln') { label = `${m.d} 💔${m.v}`; icon = '💔'; }
    if (m.k === 'weak') { label = `${m.d} 😖${m.w}`; icon = '😖'; }
    if (m.k === 'poison') { label = `${m.d} ☠️${m.p}`; icon = '☠️'; }
    if (m.k === 'str') { label = `💪+${m.s}`; icon = '💪'; }
    if (m.k === 'heal') { label = `+${m.h} ❤️`; icon = '❤️'; }
    ctx.beginPath(); ctx.arc(x + s - 8, y - 6, 30, 0, Math.PI * 2);
    ctx.fillStyle = '#f3e2c0'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = C.gold; ctx.stroke();
    text(ctx, icon, x + s - 8, y - 14, 17, '#fff', 'center');
    text(ctx, label, x + s - 8, y + 8, 13, C.ink, 'center', 'bold');
    text(ctx, 'NIAT', x + s - 8, y - 44, 10, C.gold, 'center', 'bold');
  }
}

function drawRelicRow(ctx, run, x, y, maxN = 24) {
  const shown = run.relics.slice(0, maxN);
  shown.forEach((id, i) => {
    const r = relicById(id);
    ctx.beginPath(); ctx.arc(x + i * 30 + 15, y + 15, 14, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(243,226,192,0.15)'; ctx.fill();
    ctx.lineWidth = 1.5; ctx.strokeStyle = RARITY_COLOR[r.rarity]; ctx.stroke();
    text(ctx, r.icon, x + i * 30 + 15, y + 16, 17, '#fff', 'center');
  });
  if (run.relics.length > maxN) text(ctx, `+${run.relics.length - maxN}`, x + maxN * 30 + 10, y + 16, 13, C.gold, 'left', 'bold');
}

function drawHUD(ctx, run, zones) {
  panel(ctx, 0, 0, W, 64, 'rgba(4,26,36,0.95)', C.gold);
  text(ctx, '🌶️ JALUR REMPAH', 18, 32, 22, C.gold, 'left', 'bold');
  text(ctx, `Babak ${run.act} · ${ACTS[run.act - 1].name}`, 250, 32, 15, C.white, 'left');
  hpBar(ctx, 430, 22, 220, 20, run.hp, run.maxHp);
  text(ctx, '❤️', 405, 32, 16, '#fff');
  text(ctx, `🪙 ${run.gold}`, 680, 32, 18, C.gold, 'left', 'bold');
  drawRelicRow(ctx, run, 800, 17);
  zones.push({ x: 1130, y: 12, w: 132, h: 40, action: 'deck', label: `🃏 Deck ${run.deck.length}` });
  panel(ctx, 1130, 12, 132, 40, '#1b4f72', '#fff');
  text(ctx, `🃏 Deck ${run.deck.length}`, 1196, 33, 14, '#fff', 'center', 'bold');
}

function drawLog(ctx, run) {
  panel(ctx, 16, 66, 300, 88, 'rgba(4,26,36,0.85)', 'rgba(217,164,65,0.5)');
  text(ctx, 'CATATAN PELAYARAN', 28, 84, 11, C.gold, 'left', 'bold');
  ctx.font = '12px sans-serif'; ctx.fillStyle = C.muted; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  run.log.slice(0, 3).forEach((l, i) => ctx.fillText('• ' + l, 28, 104 + i * 18));
}

function button(ctx, zones, x, y, w, h, label, action, data, opts = {}) {
  panel(ctx, x, y, w, h, opts.fill || '#1b4f72', opts.edge || C.gold);
  text(ctx, label, x + w / 2, y + h / 2 + 1, opts.size || 16, opts.color || '#fff', 'center', 'bold');
  zones.push({ x, y, w, h, action, data });
}

// ---------------- LAYAR ----------------
function drawTitle(ctx, run, zones) {
  text(ctx, '⛵', W / 2, 150, 90, '#fff', 'center');
  text(ctx, 'JALUR REMPAH', W / 2, 260, 64, C.gold, 'center', 'bold');
  text(ctx, 'Roguelike Deckbuilder di Jalur Rempah Nusantara', W / 2, 312, 22, C.white, 'center');
  panel(ctx, W / 2 - 330, 350, 660, 96, C.panel, C.gold);
  text(ctx, `🃏 ${CARDS.length} kartu  ·  🧿 ${24} relic  ·  👹 27 musuh (6 elite, 3 bos)`, W / 2, 380, 18, '#fff', 'center', 'bold');
  text(ctx, '🗺️ 3 babak · 39 lantai · 108 pulau  ·  💨 Angin 3 per giliran', W / 2, 412, 18, '#fff', 'center', 'bold');
  text(ctx, 'Semua angka di atas nyata di dalam game.', W / 2, 438, 13, C.muted, 'center');
  button(ctx, zones, W / 2 - 140, 480, 280, 58, '⛵  BERLAYAR', 'start', null, { fill: C.red, size: 20 });
  text(ctx, 'Klik kartu untuk memainkannya · Spasi = akhiri giliran · D = lihat deck', W / 2, 570, 14, C.muted, 'center');
  text(ctx, 'Kalahkan bos tiap babak. Kalah bila darah habis. Menang bila Raja Rempah tumbang.', W / 2, 596, 14, C.muted, 'center');
}

function drawMap(ctx, run, zones, mouse) {
  text(ctx, `🗺️ PETA — Babak ${run.act} · ${ACTS[run.act - 1].name}`, W / 2, 92, 24, C.gold, 'center', 'bold');
  const legend = [['⚔️', 'Tempur'], ['💀', 'Elite'], ['🏪', 'Pasar'], ['🛖', 'Istirahat'], ['❓', 'Peristiwa'], ['💎', 'Harta'], ['👑', 'Bos']];
  legend.forEach(([ic, lb], i) => text(ctx, `${ic} ${lb}`, 340 + i * 105, 122, 13, C.white, 'left'));
  text(ctx, 'Klik pulau emas yang terhubung untuk berlayar ke sana.', W / 2, 778, 13, C.muted, 'center');
  const mapTop = 150, mapBottom = 740, mapLeft = 90, mapRight = 1190;
  const fy = (f) => mapBottom - (f / FLOORS_PER_ACT) * (mapBottom - mapTop);
  const fx = (x) => mapLeft + x * (mapRight - mapLeft);
  const icons = { battle: '⚔️', elite: '💀', rest: '🛖', shop: '🏪', event: '❓', treasure: '💎', boss: '👑' };
  // edges
  ctx.lineWidth = 2;
  for (const floor of run.map.floors) {
    for (const n of floor) {
      for (const nid of n.next) {
        const m = run.map.floors.flat().find((q) => q.id === nid);
        if (!m) continue;
        const avail = run.map.available.includes(n.id) || run.map.current === n.id;
        ctx.strokeStyle = avail ? 'rgba(217,164,65,0.8)' : 'rgba(255,255,255,0.18)';
        ctx.beginPath(); ctx.moveTo(fx(n.x), fy(n.floor)); ctx.lineTo(fx(m.x), fy(m.floor)); ctx.stroke();
      }
    }
  }
  // nodes
  for (const floor of run.map.floors) {
    for (const n of floor) {
      const x = fx(n.x), y = fy(n.floor);
      const isCurrent = run.map.current === n.id;
      const isAvail = run.map.available.includes(n.id);
      const r = n.type === 'boss' ? 26 : 20;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = isCurrent ? C.gold : isAvail ? '#2e7d6b' : 'rgba(20,50,62,0.9)';
      ctx.fill();
      ctx.lineWidth = isAvail ? 3 : 2; ctx.strokeStyle = isAvail ? '#ffe9a8' : 'rgba(255,255,255,0.4)'; ctx.stroke();
      text(ctx, icons[n.type], x, y + 1, n.type === 'boss' ? 26 : 20, '#fff', 'center');
      if (isCurrent) { text(ctx, '⛵', x, y - r - 16, 22, '#fff', 'center'); }
      if (isAvail) {
        zones.push({ x: x - r, y: y - r, w: r * 2, h: r * 2, action: 'node', data: n.id });
        if (mouse && mouse.x > x - r && mouse.x < x + r && mouse.y > y - r && mouse.y < y + r) {
          ctx.beginPath(); ctx.arc(x, y, r + 6, 0, Math.PI * 2);
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
        }
      }
    }
  }
  drawLog(ctx, run);
}

function drawCombat(ctx, run, zones, mouse) {
  const c = run.combat;
  // musuh
  const alive = c.enemies.filter((e) => e.alive);
  const ew = 170, gap = 60;
  const totalW = alive.length * ew + (alive.length - 1) * gap;
  let ex = (W - totalW) / 2;
  c.enemies.forEach((e, i) => {
    if (!e.alive) return;
    drawEnemy(ctx, e, ex, 150, ew, run);
    zones.push({ x: ex, y: 100, w: ew, h: ew + 100, action: 'target', data: i });
    if (c.target === i) {
      ctx.beginPath(); ctx.arc(ex + ew / 2, 150 - 14, 10, 0, Math.PI * 2);
      ctx.fillStyle = C.red; ctx.fill();
      text(ctx, '▼', ex + ew / 2, 150 - 14, 12, '#fff', 'center');
    }
    ex += ew + gap;
  });
  text(ctx, `Giliran ${c.turn} · ${c.kind === 'boss' ? '👑 BOS' : c.kind === 'elite' ? '💀 ELITE' : '⚔️ TEMPUR'}`, W - 40, 92, 18, C.gold, 'right', 'bold');
  // status pemain
  panel(ctx, 40, 470, 360, 74, C.panel, C.gold);
  hpBar(ctx, 56, 486, 240, 20, run.hp, run.maxHp);
  statusLine(ctx, 56, 522, [
    { icon: '🛡️', val: c.block }, { icon: '💪', val: c.str },
    { icon: '💔', val: c.vuln }, { icon: '😖', val: c.weak }, { icon: '☠️', val: c.poison },
  ]);
  text(ctx, `Deck: ${c.drawPile.length}  ·  Buang: ${c.discardPile.length}`, 310, 522, 12, C.muted, 'left');
  // energi
  ctx.beginPath(); ctx.arc(1080, 505, 40, 0, Math.PI * 2);
  ctx.fillStyle = '#1b4f72'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = C.gold; ctx.stroke();
  text(ctx, '💨', 1080, 490, 22, '#fff', 'center');
  text(ctx, `${c.energy}/${c.maxEnergy}`, 1080, 520, 18, '#fff', 'center', 'bold');
  text(ctx, 'ANGIN', 1080, 552, 11, C.gold, 'center', 'bold');
  button(ctx, zones, 1140, 480, 120, 54, 'Akhiri ⏎', 'endturn', null, { fill: C.red, size: 15 });
  // tangan
  const cw = 150, ch = 205, cy = 566;
  const n = c.hand.length;
  const total = n * cw + (n - 1) * 12;
  let cx = (W - total) / 2;
  c.hand.forEach((card, i) => {
    const hover = mouse && mouse.x > cx && mouse.x < cx + cw && mouse.y > cy - 14 && mouse.y < cy + ch;
    const afford = cardById(card.id).cost <= c.energy;
    if (!afford) { ctx.globalAlpha = 0.55; }
    drawCard(ctx, card, cx, cy, cw, ch, { hover });
    ctx.globalAlpha = 1;
    zones.push({ x: cx, y: cy - 14, w: cw, h: ch + 14, action: 'card', data: i });
    cx += cw + 12;
  });
  if (c.hand.length === 0) text(ctx, 'Tangan kosong — akhiri giliran.', W / 2, 660, 16, C.muted, 'center');
  drawLog(ctx, run);
}

function drawReward(ctx, run, zones, mouse) {
  const r = run.reward;
  text(ctx, '🏆 MENANG!', W / 2, 100, 34, C.gold, 'center', 'bold');
  text(ctx, r.kind === 'boss' ? 'Bos tumbang! Pilih 1 kartu, lalu lanjut ke babak berikut.' : r.kind === 'elite' ? 'Elite tumbang! Pilih 1 kartu + 1 relic.' : 'Pilih 1 kartu untuk deck-mu.', W / 2, 138, 16, C.white, 'center');
  const cw = 170, ch = 232;
  const total = r.choices.length * cw + (r.choices.length - 1) * 24;
  let cx = (W - total) / 2;
  r.choices.forEach((card, i) => {
    const hover = mouse && mouse.x > cx && mouse.x < cx + cw && mouse.y > 190 && mouse.y < 190 + ch;
    drawCard(ctx, { id: card.id, up: false }, cx, 190, cw, ch, { hover });
    zones.push({ x: cx, y: 190, w: cw, h: ch, action: 'reward', data: card.id });
    cx += cw + 24;
  });
  if (r.relic) {
    panel(ctx, W / 2 - 260, 470, 520, 90, C.panel, C.gold);
    text(ctx, `${r.relic.icon}  RELIC: ${r.relic.name}`, W / 2, 500, 18, C.gold, 'center', 'bold');
    text(ctx, r.relic.text, W / 2, 530, 14, C.white, 'center');
  }
  button(ctx, zones, W / 2 - 90, 600, 180, 48, 'Lewati ➜', 'skipreward', null, { size: 16 });
  drawLog(ctx, run);
}

function drawShop(ctx, run, zones, mouse) {
  const s = run.shop;
  text(ctx, '🏪 PASAR REMPAH — Pelabuhan Dagang', W / 2, 96, 26, C.gold, 'center', 'bold');
  text(ctx, `Emasmu: 🪙 ${run.gold}`, W / 2, 128, 16, C.white, 'center');
  const cw = 150, ch = 205;
  let cx = (W - (5 * cw + 4 * 16)) / 2;
  s.cards.forEach((card, i) => {
    const sold = s.bought.has(`c${i}`);
    const hover = mouse && mouse.x > cx && mouse.x < cx + cw && mouse.y > 160 && mouse.y < 160 + ch;
    if (sold) ctx.globalAlpha = 0.35;
    drawCard(ctx, { id: card.id, up: false }, cx, 160, cw, ch, { hover, price: card.price });
    ctx.globalAlpha = 1;
    if (!sold) zones.push({ x: cx, y: 160, w: cw, h: ch + 26, action: 'buycard', data: i });
    else text(ctx, 'TERJUAL', cx + cw / 2, 270, 16, C.red, 'center', 'bold');
    cx += cw + 16;
  });
  text(ctx, '🧿 RELIC', 60, 440, 18, C.gold, 'left', 'bold');
  s.relics.forEach((r, i) => {
    const sold = s.bought.has(`r${i}`);
    const x = 60 + i * 560;
    panel(ctx, x, 462, 540, 84, C.panel, sold ? '#555' : C.gold);
    text(ctx, r.icon, x + 40, 504, 34, '#fff', 'center');
    text(ctx, r.name, x + 80, 490, 17, sold ? '#888' : '#fff', 'left', 'bold');
    text(ctx, r.text, x + 80, 516, 13, C.muted, 'left');
    if (!sold) {
      button(ctx, zones, x + 420, 486, 100, 36, `🪙 ${r.price}`, 'buyrelic', i, { size: 14 });
    } else text(ctx, 'TERJUAL', x + 470, 504, 14, C.red, 'center', 'bold');
  });
  panel(ctx, 60, 570, 540, 84, C.panel, C.gold);
  text(ctx, '🗑️  Hapus 1 kartu dari deck', 80, 596, 17, '#fff', 'left', 'bold');
  text(ctx, 'Pilih kartu di tampilan deck (tombol Deck di atas).', 80, 622, 13, C.muted, 'left');
  button(ctx, zones, 480, 594, 100, 36, `🪙 ${s.removePrice}`, 'removecard', null, { size: 14 });
  button(ctx, zones, W - 220, 690, 160, 48, 'Lanjut ➜', 'leaveshop', null, { fill: C.red, size: 16 });
  drawLog(ctx, run);
}

function drawRest(ctx, run, zones) {
  text(ctx, '🛖 PELABUHAN — Istirahat Sejenak', W / 2, 100, 28, C.gold, 'center', 'bold');
  text(ctx, `Darah: ${run.hp} / ${run.maxHp}`, W / 2, 136, 16, C.white, 'center');
  const used = run.rest.used;
  panel(ctx, 180, 180, 400, 220, C.panel, used ? '#555' : C.gold);
  text(ctx, '😴', 380, 250, 56, '#fff', 'center');
  text(ctx, 'Tidur Nyenyak', 380, 310, 20, '#fff', 'center', 'bold');
  text(ctx, `Pulih ${Math.floor(run.maxHp * 0.3)} darah.`, 380, 340, 14, C.muted, 'center');
  if (!used) button(ctx, zones, 280, 360, 200, 44, 'Istirahat', 'restheal', null);
  panel(ctx, 700, 180, 400, 220, C.panel, used ? '#555' : C.gold);
  text(ctx, '⚒️', 900, 250, 56, '#fff', 'center');
  text(ctx, 'Tempa Kartu', 900, 310, 20, '#fff', 'center', 'bold');
  text(ctx, 'Tingkatkan 1 kartu (klik kartu di deck).', 900, 340, 14, C.muted, 'center');
  if (!used) button(ctx, zones, 800, 360, 200, 44, 'Pilih Kartu', 'restupgrade', null);
  if (used) text(ctx, 'Kamu sudah memakai waktu istirahatmu.', W / 2, 440, 15, C.muted, 'center');
  button(ctx, zones, W / 2 - 90, 500, 180, 48, 'Lanjut ➜', 'leaverest', null, { fill: C.red, size: 16 });
  drawLog(ctx, run);
}

function drawEvent(ctx, run, zones) {
  const ev = run.event.def;
  panel(ctx, W / 2 - 360, 150, 720, 300, C.panel, C.gold);
  text(ctx, `${ev.icon}  ${ev.title}`, W / 2, 200, 26, C.gold, 'center', 'bold');
  wrapText(ctx, ev.text, W / 2 - 300, 250, 600, 17, C.white, 26);
  ev.options.forEach((opt, i) => {
    const disabled = opt.need && opt.need.gold && run.gold < opt.need.gold;
    button(ctx, zones, W / 2 - 300, 320 + i * 56, 600, 44, opt.label + (disabled ? ' (emas kurang)' : ''), 'event', i, { fill: disabled ? '#444' : '#1b4f72', size: 15 });
  });
  drawLog(ctx, run);
}

function drawDeckOverlay(ctx, run, zones, mouse, mode) {
  ctx.fillStyle = 'rgba(2,12,18,0.88)'; ctx.fillRect(0, 0, W, H);
  text(ctx, mode === 'upgrade' ? '⚒️ Pilih kartu untuk ditingkatkan' : mode === 'remove' ? '🗑️ Pilih kartu untuk dihapus' : `🃏 DECK — ${run.deck.length} kartu`, W / 2, 50, 26, C.gold, 'center', 'bold');
  const cw = 130, ch = 178;
  const perRow = 7;
  run.deck.forEach((card, i) => {
    const row = Math.floor(i / perRow), col = i % perRow;
    const x = (W - (perRow * cw + (perRow - 1) * 12)) / 2 + col * (cw + 12);
    const y = 90 + row * (ch + 14);
    const hover = mouse && mouse.x > x && mouse.x < x + cw && mouse.y > y && mouse.y < y + ch;
    if (card.up) { ctx.globalAlpha = 0.85; }
    drawCard(ctx, card, x, y, cw, ch, { hover });
    ctx.globalAlpha = 1;
    if (mode === 'upgrade' && !card.up) zones.push({ x, y, w: cw, h: ch, action: 'upgrade', data: i });
    if (mode === 'remove') zones.push({ x, y, w: cw, h: ch, action: 'remove', data: i });
  });
  button(ctx, zones, W / 2 - 80, 730, 160, 44, 'Tutup ✕', 'closedeck', null, { fill: C.red, size: 15 });
}

function drawEnd(ctx, run, zones, win) {
  panel(ctx, W / 2 - 340, 170, 680, 400, C.panel, C.gold);
  text(ctx, win ? '👑 MENANG!' : '💀 LARI BERAKHIR', W / 2, 230, 40, win ? C.gold : C.hp, 'center', 'bold');
  text(ctx, win ? 'Raja Rempah Terkutuk tumbang. Jalur rempah kini milikmu!' : 'Kapalmu karam di tengah samudra. Coba lagi, nahkoda.', W / 2, 280, 16, C.white, 'center');
  const s = run.stats;
  const rows = [
    ['Babak dicapai', `${run.act} / 3`], ['Ruangan dilewati', `${s.rooms}`],
    ['Giliran tempur', `${s.turns}`], ['Kartu dimainkan', `${s.cardsPlayed}`],
    ['Luka diberikan', `${s.damageDealt}`], ['Musuh ditumbangkan', `${s.kills}`],
    ['Emas dikumpulkan', `${s.goldEarned}`], ['Kartu di deck', `${run.deck.length}`],
    ['Relic dikumpulkan', `${run.relics.length}`],
  ];
  rows.forEach(([k, v], i) => {
    text(ctx, k, W / 2 - 260, 320 + i * 26, 15, C.muted, 'left');
    text(ctx, v, W / 2 + 260, 320 + i * 26, 15, '#fff', 'right', 'bold');
  });
  button(ctx, zones, W / 2 - 130, 500, 260, 52, '🔄  LARI BARU', 'restart', null, { fill: C.red, size: 17 });
}

export function render(ctx, run, zones, mouse, overlay) {
  zones.length = 0;
  bgSea(ctx, run);
  if (run.screen === 'title') { drawTitle(ctx, run, zones); return; }
  drawHUD(ctx, run, zones);
  if (run.screen === 'map') drawMap(ctx, run, zones, mouse);
  else if (run.screen === 'combat') drawCombat(ctx, run, zones, mouse);
  else if (run.screen === 'reward') drawReward(ctx, run, zones, mouse);
  else if (run.screen === 'shop') drawShop(ctx, run, zones, mouse);
  else if (run.screen === 'rest') drawRest(ctx, run, zones);
  else if (run.screen === 'event') drawEvent(ctx, run, zones);
  else if (run.screen === 'victory') drawEnd(ctx, run, zones, true);
  else if (run.screen === 'defeat') drawEnd(ctx, run, zones, false);
  if (overlay) drawDeckOverlay(ctx, run, zones, mouse, overlay.mode);
}
