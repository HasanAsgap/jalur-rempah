// JALUR REMPAH — main: bootstrap canvas, input, loop, dan state demo ?shot= untuk screenshot.
import {
  newRun, enterNode, playCard, endTurn, pickRewardCard, skipReward,
  buyShopCard, buyShopRelic, buyRemoveCard, restHeal, restUpgrade, leaveRest,
  openEvent, chooseEvent, leaveShop, startCombat, openReward, openShop,
  cardById, mapNode, makeEnemy,
} from './engine.js';
import { render, W, H } from './render.js';
import { CARDS, ENEMIES } from './data.js';

const canvas = document.getElementById('game');
canvas.width = W; canvas.height = H;
const ctx = canvas.getContext('2d');

const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') || (Date.now() % 100000));
let run = newRun(seed);
let overlay = null; // {mode:'view'|'upgrade'|'remove'}
let mouse = { x: -1, y: -1 };
const zones = [];

function setHand(run, ids) {
  const c = run.combat;
  const wanted = ids.map((id) => ({ id, up: false }));
  // Keluarkan kartu yang diminta dari draw/discard, sisanya tetap.
  const pool = [...c.drawPile, ...c.discardPile];
  c.hand = [];
  for (const w of wanted) {
    const i = pool.findIndex((p) => p.id === w.id);
    if (i >= 0) pool.splice(i, 1);
    c.hand.push(w);
  }
  c.drawPile = pool;
  c.discardPile = [];
}

function buildShot(shot) {
  if (shot === 'combat') {
    run = newRun(7);
    run.hp = 52; run.gold = 120;
    run.deck.push({ id: 'panah-beracun', up: false }, { id: 'meditasi', up: false }, { id: 'tikam-keris', up: false }, { id: 'bertahan', up: false });
    run.relics = ['kompas-kuningan', 'jimat-ibu', 'gelang-mutiara'];
    startCombat(run, 'battle');
    // Paksa 2 musuh yang enak dilihat + tangan 5 kartu yang terbaca.
    const e1 = makeEnemy(ENEMIES.find((e) => e.id === 'perompak-muda'), run.rng);
    const e2 = makeEnemy(ENEMIES.find((e) => e.id === 'ular-laut'), run.rng);
    e1.intent = e1.moves[1]; e2.intent = e2.moves[0];
    run.combat.enemies = [e1, e2];
    setHand(run, ['tebas-golok', 'perisai-rotan', 'serbuk-lada', 'panah-beracun', 'meditasi']);
    run.combat.energy = 3;
  } else if (shot === 'map') {
    run = newRun(11);
    run.hp = 64; run.gold = 86;
    run.relics = ['kompas-kuningan'];
    // Posisikan kapal di lantai 2: tandai node lantai 2 sebagai posisi saat ini.
    const node = run.map.floors[2][0];
    run.map.current = node.id;
    run.map.available = node.next.slice();
    run.floor = 2;
    run.screen = 'map';
  } else if (shot === 'reward') {
    run = newRun(21);
    run.hp = 47; run.gold = 132;
    run.relics = ['kompas-kuningan', 'jimat-ibu'];
    run.deck.push({ id: 'tikam-keris', up: false }, { id: 'bertahan', up: false });
    openReward(run, 'elite');
  } else if (shot === 'shop') {
    run = newRun(31);
    run.hp = 58; run.gold = 180;
    run.relics = ['kompas-kuningan', 'jimat-ibu', 'gelang-mutiara'];
    run.deck.push({ id: 'tikam-keris', up: false }, { id: 'bertahan', up: false }, { id: 'panah-beracun', up: true });
    openShop(run);
  } else if (shot === 'boss') {
    run = newRun(41);
    run.act = 3; run.hp = 48; run.maxHp = 78; run.gold = 240;
    run.deck.push(
      { id: 'murka-samudra', up: false }, { id: 'tebasan-naga', up: false }, { id: 'mahkota-rempah', up: false },
      { id: 'perisai-dewa', up: false }, { id: 'pesta-rempah', up: false },
    );
    run.relics = ['kompas-kuningan', 'pedang-samudra', 'hati-kraken', 'bintang-pemandu'];
    startCombat(run, 'boss');
    setHand(run, ['murka-samudra', 'tebasan-naga', 'mahkota-rempah', 'perisai-dewa', 'pesta-rempah']);
    run.combat.energy = 3;
  }
  window.__run = run;
}

const shot = params.get('shot');
if (shot) buildShot(shot);
window.__run = run;
window.__CARDS = CARDS.length;

function handleAction(action, data) {
  if (action === 'deck') { overlay = { mode: 'view' }; return; }
  if (action === 'closedeck') { overlay = null; return; }
  if (overlay) {
    if (action === 'upgrade') { restUpgrade(run, data); overlay = null; }
    if (action === 'remove') { buyRemoveCard(run, data); overlay = null; }
    return;
  }
  switch (action) {
    case 'start':
      run.screen = 'map';
      break;
    case 'node': enterNode(run, data); break;
    case 'card': playCard(run, data, run.combat ? run.combat.target : 0); break;
    case 'target': if (run.combat) run.combat.target = data; break;
    case 'endturn': endTurn(run); break;
    case 'reward': pickRewardCard(run, data); break;
    case 'skipreward': skipReward(run); break;
    case 'buycard': buyShopCard(run, data); break;
    case 'buyrelic': buyShopRelic(run, data); break;
    case 'removecard': overlay = { mode: 'remove' }; break;
    case 'restheal': restHeal(run); break;
    case 'restupgrade': overlay = { mode: 'upgrade' }; break;
    case 'leaverest': leaveRest(run); break;
    case 'leaveshop': leaveShop(run); break;
    case 'event': chooseEvent(run, data); break;
    case 'restart': {
      const s = seed;
      run = newRun(s);
      run.screen = 'map';
      window.__run = run;
      break;
    }
    default: break;
  }
}

function canvasPos(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) };
}

canvas.addEventListener('mousemove', (e) => { mouse = canvasPos(e); });
canvas.addEventListener('click', (e) => {
  mouse = canvasPos(e);
  for (let i = zones.length - 1; i >= 0; i--) {
    const z = zones[i];
    if (mouse.x >= z.x && mouse.x <= z.x + z.w && mouse.y >= z.y && mouse.y <= z.y + z.h) {
      handleAction(z.action, z.data);
      return;
    }
  }
});
document.addEventListener('keydown', (e) => {
  if (e.code === 'Space' || e.code === 'Enter') {
    if (run.screen === 'combat' && !overlay) { endTurn(run); e.preventDefault(); }
    if (run.screen === 'title') run.screen = 'map';
  }
  if (e.key === 'd' || e.key === 'D') overlay = overlay ? null : { mode: 'view' };
  if (e.key === 'Escape') overlay = null;
});

function loop() {
  render(ctx, run, zones, mouse, overlay);
  requestAnimationFrame(loop);
}
loop();
