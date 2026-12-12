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

// ---- Vector icons (woodblock style, ZERO emoji on screen) ----
// Draws a clean vector emblem centered at (cx,cy), bounding box ~s. `key` is a
// semantic icon name; `color` is the fill. All icons use a dark ink outline.
// The `icon` field in data.js now holds one of these keys (never an emoji).
function drawIcon(ctx, key, cx, cy, s, color) {
  const u = s / 2; // half-size unit
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = color || '#fff';
  ctx.strokeStyle = '#2b1d0e';
  ctx.lineWidth = Math.max(1.5, s * 0.06);
  ctx.lineJoin = 'round';
  const poly = (pts) => { ctx.beginPath(); ctx.moveTo(pts[0][0] * u, pts[0][1] * u); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0] * u, pts[i][1] * u); ctx.closePath(); ctx.fill(); ctx.stroke(); };
  const circ = (x, y, r) => { ctx.beginPath(); ctx.arc(x * u, y * u, r * u, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); };
  const line = (x1, y1, x2, y2, w) => { ctx.beginPath(); ctx.moveTo(x1 * u, y1 * u); ctx.lineTo(x2 * u, y2 * u); ctx.lineWidth = Math.max(1.5, (w || 0.14) * s); ctx.stroke(); };
  switch (key) {
    case 'sword': poly([[-0.12, -0.95], [0.12, -0.95], [0.16, 0.1], [0.34, 0.28], [0.34, 0.44], [-0.34, 0.44], [-0.34, 0.28], [-0.16, 0.1]]); line(0, 0.44, 0, 0.85, 0.16); circ(0, 0.92, 0.1); break;
    case 'kris':
      // wavy luk blade (Indonesian kris dagger) — steel/silver blade, brass
      // ganja crossguard, dark-wood hulu hilt, so the blade/hilt separate.
      ctx.beginPath();
      ctx.moveTo(0, -0.95 * u);
      ctx.quadraticCurveTo(0.32 * u, -0.62 * u, 0, -0.36 * u);
      ctx.quadraticCurveTo(-0.32 * u, -0.1 * u, 0, 0.16 * u);
      ctx.quadraticCurveTo(0.32 * u, 0.42 * u, 0, 0.55 * u);
      ctx.closePath();
      ctx.fillStyle = '#d9d9d9'; ctx.fill(); ctx.strokeStyle = '#2b1d0e'; ctx.lineWidth = Math.max(2, s * 0.07); ctx.stroke();
      // centre fuller line down the blade
      ctx.strokeStyle = '#8a8a8a'; ctx.lineWidth = Math.max(1.5, s * 0.04);
      ctx.beginPath(); ctx.moveTo(0, -0.85 * u); ctx.lineTo(0, 0.45 * u); ctx.stroke();
      // brass ganja crossguard
      ctx.fillStyle = '#d9a441'; ctx.fillRect(-0.3 * u, 0.55 * u, 0.6 * u, 0.12 * u);
      ctx.strokeStyle = '#2b1d0e'; ctx.lineWidth = Math.max(1.5, s * 0.05); ctx.strokeRect(-0.3 * u, 0.55 * u, 0.6 * u, 0.12 * u);
      // dark-wood hulu hilt
      ctx.fillStyle = '#4a2c14'; ctx.fillRect(-0.14 * u, 0.67 * u, 0.28 * u, 0.28 * u);
      ctx.strokeStyle = '#2b1d0e'; ctx.lineWidth = Math.max(1.5, s * 0.05); ctx.strokeRect(-0.14 * u, 0.67 * u, 0.28 * u, 0.28 * u);
      break;
    case 'venomSac':
      // bursting green venom sac with droplets (Venom Burst) — not an asterisk
      ctx.beginPath(); ctx.arc(0, 0.1 * u, 0.42 * u, 0, Math.PI * 2);
      ctx.fillStyle = '#2e7d6b'; ctx.fill(); ctx.strokeStyle = '#2b1d0e'; ctx.lineWidth = Math.max(2, s * 0.07); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -0.05 * u, 0.22 * u, 0, Math.PI * 2);
      ctx.fillStyle = '#7ee787'; ctx.fill();
      ctx.fillStyle = '#2e7d6b';
      circ(0.55, -0.55, 0.12); circ(-0.5, -0.65, 0.1); circ(0.65, 0.35, 0.1); circ(-0.6, 0.45, 0.12);
      break;
    case 'venomSkull':
      // skull with green venom droplets (Venom Burst) — tapered cranium +
      // narrow tapered jaw (no rectangular jaw block)
      ctx.beginPath(); ctx.arc(0, -0.15 * u, 0.45 * u, 0, Math.PI * 2);
      ctx.fillStyle = '#f3e3c3'; ctx.fill(); ctx.strokeStyle = '#2b1d0e'; ctx.lineWidth = Math.max(2, s * 0.07); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-0.28 * u, 0.1 * u); ctx.lineTo(0.28 * u, 0.1 * u); ctx.lineTo(0.18 * u, 0.48 * u); ctx.lineTo(-0.18 * u, 0.48 * u); ctx.closePath();
      ctx.fillStyle = '#f3e3c3'; ctx.fill(); ctx.strokeStyle = '#2b1d0e'; ctx.stroke();
      ctx.beginPath(); ctx.arc(-0.18 * u, -0.2 * u, 0.1 * u, 0, Math.PI * 2); ctx.arc(0.18 * u, -0.2 * u, 0.1 * u, 0, Math.PI * 2);
      ctx.fillStyle = '#2b1d0e'; ctx.fill(); // eye sockets
      ctx.beginPath(); ctx.moveTo(0, -0.05 * u); ctx.lineTo(-0.08 * u, 0.12 * u); ctx.lineTo(0.08 * u, 0.12 * u); ctx.closePath();
      ctx.fillStyle = '#2b1d0e'; ctx.fill(); // nose
      ctx.fillStyle = '#2e7d6b';
      circ(0.55, -0.55, 0.1); circ(-0.55, -0.45, 0.09); circ(0.6, 0.25, 0.09); // venom droplets (tucked inside the icon bounds)
      break;
      break;
    case 'machete':
      // curved single-edge parang blade
      ctx.beginPath();
      ctx.moveTo(-0.1 * u, -0.9 * u);
      ctx.quadraticCurveTo(0.55 * u, -0.5 * u, 0.6 * u, 0.15 * u);
      ctx.quadraticCurveTo(0.62 * u, 0.55 * u, 0.25 * u, 0.62 * u);
      ctx.quadraticCurveTo(0.1 * u, 0.2 * u, -0.1 * u, -0.2 * u);
      ctx.closePath();
      ctx.fillStyle = color || '#fff'; ctx.fill(); ctx.strokeStyle = '#2b1d0e'; ctx.lineWidth = Math.max(2, s * 0.07); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-0.1 * u, -0.2 * u); ctx.lineTo(-0.28 * u, 0.9 * u);
      ctx.lineWidth = Math.max(3, s * 0.12); ctx.strokeStyle = '#2b1d0e'; ctx.stroke();
      break;
    case 'dagger': poly([[-0.1, -0.9], [0.1, -0.9], [0.12, 0.3], [0.3, 0.42], [0.3, 0.52], [-0.3, 0.52], [-0.3, 0.42], [-0.12, 0.3]]); line(0, 0.52, 0, 0.9, 0.14); break;
    case 'shield': ctx.beginPath(); ctx.moveTo(-0.7 * u, -0.7 * u); ctx.lineTo(0.7 * u, -0.7 * u); ctx.lineTo(0.7 * u, 0.1 * u); ctx.quadraticCurveTo(0.7 * u, 0.7 * u, 0, 0.95 * u); ctx.quadraticCurveTo(-0.7 * u, 0.7 * u, -0.7 * u, 0.1 * u); ctx.closePath(); ctx.fill(); ctx.stroke(); line(0, -0.7, 0, 0.95, 0.1); ctx.beginPath(); ctx.moveTo(-0.45 * u, -0.4 * u); ctx.lineTo(0.45 * u, 0.4 * u); ctx.moveTo(0.45 * u, -0.4 * u); ctx.lineTo(-0.45 * u, 0.4 * u); ctx.strokeStyle = 'rgba(43,29,14,0.5)'; ctx.lineWidth = Math.max(1.5, s * 0.05); ctx.stroke(); break;
    case 'heart': ctx.beginPath(); ctx.moveTo(0, 0.85 * u); ctx.bezierCurveTo(-1.05 * u, -0.1 * u, -0.62 * u, -0.95 * u, 0, -0.35 * u); ctx.bezierCurveTo(0.62 * u, -0.95 * u, 1.05 * u, -0.1 * u, 0, 0.85 * u); ctx.fill(); ctx.stroke(); break;
    case 'coin':
      // brass kepeng coin: outer ring + inner ring + square centre hole
      circ(0, 0, 0.8);
      ctx.beginPath(); ctx.arc(0, 0, 0.55 * u, 0, Math.PI * 2); ctx.strokeStyle = color || '#fff'; ctx.lineWidth = Math.max(1.5, s * 0.05); ctx.stroke();
      ctx.beginPath(); ctx.rect(-0.22 * u, -0.22 * u, 0.44 * u, 0.44 * u); ctx.fillStyle = '#2b1d0e'; ctx.fill();
      ctx.beginPath(); ctx.arc(0, 0, 0.8 * u, Math.PI * 1.1, Math.PI * 1.5); ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = Math.max(2, s * 0.07); ctx.stroke();
      break;
    case 'skull': circ(0, -0.15, 0.62); poly([[-0.4, 0.3], [0.4, 0.3], [0.32, 0.85], [-0.32, 0.85]]); ctx.fillStyle = '#2b1d0e'; circ(-0.24, -0.2, 0.13); circ(0.24, -0.2, 0.13); poly([[0, 0.05], [0.12, 0.3], [-0.12, 0.3]]); break;
    case 'gem': poly([[0, -0.9], [0.7, -0.3], [0.45, 0.85], [-0.45, 0.85], [-0.7, -0.3]]); line(-0.7, -0.3, 0.7, -0.3, 0.08); line(0, -0.9, 0, 0.85, 0.08); break;
    case 'crown':
      poly([[-0.8, 0.6], [-0.8, -0.2], [-0.4, 0.25], [0, -0.7], [0.4, 0.25], [0.8, -0.2], [0.8, 0.6]]); circ(0, -0.85, 0.12);
      // inner woodcut hatch lines so the crown is not a flat silhouette
      ctx.strokeStyle = '#2b1d0e'; ctx.lineWidth = Math.max(1.5, s * 0.05);
      ctx.beginPath(); ctx.moveTo(-0.45 * u, 0.35 * u); ctx.lineTo(-0.45 * u, -0.05 * u); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0.45 * u, 0.35 * u); ctx.lineTo(0.45 * u, -0.05 * u); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-0.6 * u, 0.35 * u); ctx.lineTo(0.6 * u, 0.35 * u); ctx.stroke();
      break;
    case 'wave': for (let k = 0; k < 3; k++) { const yy = -0.55 + k * 0.55; ctx.beginPath(); ctx.moveTo(-0.85 * u, yy * u); ctx.quadraticCurveTo(-0.4 * u, (yy - 0.35) * u, 0, yy * u); ctx.quadraticCurveTo(0.4 * u, (yy + 0.35) * u, 0.85 * u, yy * u); ctx.lineWidth = Math.max(2, s * 0.12); ctx.strokeStyle = color || '#fff'; ctx.stroke(); } break;
    case 'flame': ctx.beginPath(); ctx.moveTo(0, -0.95 * u); ctx.bezierCurveTo(0.55 * u, -0.3 * u, 0.75 * u, 0.25 * u, 0.45 * u, 0.7 * u); ctx.bezierCurveTo(0.2 * u, 0.95 * u, -0.2 * u, 0.95 * u, -0.45 * u, 0.7 * u); ctx.bezierCurveTo(-0.75 * u, 0.25 * u, -0.55 * u, -0.3 * u, 0, -0.95 * u); ctx.fill(); ctx.stroke(); break;
    case 'bolt': poly([[0.25, -0.95], [-0.45, 0.1], [-0.05, 0.1], [-0.25, 0.95], [0.45, -0.1], [0.05, -0.1]]); break;
    case 'star': poly([[0, -0.95], [0.22, -0.3], [0.9, -0.3], [0.36, 0.12], [0.56, 0.75], [0, 0.35], [-0.56, 0.75], [-0.36, 0.12], [-0.9, -0.3], [-0.22, -0.3]]); break;
    case 'anchor': line(0, -0.85, 0, 0.7, 0.16); line(-0.5, -0.55, 0.5, -0.55, 0.14); circ(0, -0.85, 0.14); ctx.beginPath(); ctx.arc(0, 0.45 * u, 0.45 * u, 0.15 * Math.PI, 0.85 * Math.PI); ctx.lineWidth = Math.max(2, s * 0.12); ctx.stroke(); break;
    case 'boat': poly([[-0.8, 0.25], [0.8, 0.25], [0.55, 0.85], [-0.55, 0.85]]); line(0, 0.25, 0, -0.85, 0.1); poly([[0.08, -0.8], [0.08, 0.15], [0.7, 0.15]]); break;
    case 'chili': ctx.beginPath(); ctx.moveTo(-0.55 * u, -0.6 * u); ctx.quadraticCurveTo(0.5 * u, -0.7 * u, 0.55 * u, 0.25 * u); ctx.quadraticCurveTo(0.55 * u, 0.85 * u, -0.15 * u, 0.85 * u); ctx.quadraticCurveTo(0.3 * u, 0.5 * u, 0.25 * u, -0.1 * u); ctx.quadraticCurveTo(0.2 * u, -0.55 * u, -0.55 * u, -0.6 * u); ctx.fill(); ctx.stroke(); line(0.35, -0.6, 0.6, -0.9, 0.12); break;
    case 'leaf': ctx.beginPath(); ctx.moveTo(0, -0.9 * u); ctx.quadraticCurveTo(0.85 * u, -0.2 * u, 0.35 * u, 0.75 * u); ctx.quadraticCurveTo(-0.45 * u, 0.75 * u, -0.6 * u, -0.1 * u); ctx.quadraticCurveTo(-0.55 * u, -0.6 * u, 0, -0.9 * u); ctx.fill(); ctx.stroke(); line(0, -0.9, -0.1, 0.9, 0.08); break;
    case 'claw': line(-0.55, -0.8, -0.15, 0.85, 0.16); line(0, -0.85, 0.1, 0.9, 0.16); line(0.55, -0.8, 0.35, 0.85, 0.16); break;
    case 'fang': ctx.beginPath(); ctx.moveTo(-0.15 * u, -0.9 * u); ctx.quadraticCurveTo(0.45 * u, -0.3 * u, 0.15 * u, 0.9 * u); ctx.quadraticCurveTo(-0.1 * u, 0.3 * u, -0.35 * u, -0.6 * u); ctx.closePath(); ctx.fill(); ctx.stroke(); break;
    case 'venom':
      // twin fangs + green venom droplets (Serpent Bite — distinct from a plain fang)
      ctx.beginPath(); ctx.moveTo(-0.35 * u, -0.85 * u); ctx.quadraticCurveTo(-0.1 * u, -0.2 * u, -0.3 * u, 0.55 * u); ctx.quadraticCurveTo(-0.45 * u, 0.1 * u, -0.55 * u, -0.5 * u); ctx.closePath();
      ctx.fillStyle = color || '#fff'; ctx.fill(); ctx.strokeStyle = '#2b1d0e'; ctx.lineWidth = Math.max(2, s * 0.07); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0.35 * u, -0.85 * u); ctx.quadraticCurveTo(0.1 * u, -0.2 * u, 0.3 * u, 0.55 * u); ctx.quadraticCurveTo(0.45 * u, 0.1 * u, 0.55 * u, -0.5 * u); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(-0.3 * u, 0.75 * u, s * 0.09, 0, Math.PI * 2); ctx.arc(0.3 * u, 0.75 * u, s * 0.09, 0, Math.PI * 2);
      ctx.fillStyle = '#7ee787'; ctx.fill();
      break;
    case 'spice':
      // red/gold spice dots in a small pile (Pepper Dust — distinct from a plain chili)
      ctx.beginPath(); ctx.arc(-0.25 * u, 0.35 * u, s * 0.16, 0, Math.PI * 2); ctx.fillStyle = '#b83b2a'; ctx.fill(); ctx.strokeStyle = '#2b1d0e'; ctx.lineWidth = Math.max(1.5, s * 0.05); ctx.stroke();
      ctx.beginPath(); ctx.arc(0.2 * u, 0.45 * u, s * 0.14, 0, Math.PI * 2); ctx.fillStyle = '#d99b26'; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(0.05 * u, 0.05 * u, s * 0.15, 0, Math.PI * 2); ctx.fillStyle = '#b83b2a'; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(-0.05 * u, -0.35 * u, s * 0.13, 0, Math.PI * 2); ctx.fillStyle = '#d99b26'; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(0.35 * u, -0.25 * u, s * 0.11, 0, Math.PI * 2); ctx.fillStyle = '#b83b2a'; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(-0.45 * u, -0.15 * u, s * 0.1, 0, Math.PI * 2); ctx.fillStyle = '#d99b26'; ctx.fill(); ctx.stroke();
      break;
    case 'wing': ctx.beginPath(); ctx.moveTo(-0.8 * u, 0.6 * u); ctx.quadraticCurveTo(-0.7 * u, -0.7 * u, 0.7 * u, -0.6 * u); ctx.quadraticCurveTo(0.2 * u, -0.1 * u, -0.1 * u, 0.3 * u); ctx.quadraticCurveTo(-0.4 * u, 0.5 * u, -0.8 * u, 0.6 * u); ctx.fill(); ctx.stroke(); break;
    case 'eye':
      // fierce raptor eye: brow feathers + almond eye + pupil (not a flat almond)
      ctx.beginPath(); ctx.moveTo(-0.85 * u, -0.1 * u); ctx.quadraticCurveTo(-0.4 * u, -0.7 * u, 0.2 * u, -0.55 * u); ctx.quadraticCurveTo(0.7 * u, -0.4 * u, 0.85 * u, 0); ctx.quadraticCurveTo(0.5 * u, 0.35 * u, 0, 0.4 * u); ctx.quadraticCurveTo(-0.5 * u, 0.4 * u, -0.85 * u, -0.1 * u);
      ctx.fillStyle = color || '#fff'; ctx.fill(); ctx.strokeStyle = '#2b1d0e'; ctx.lineWidth = Math.max(2, s * 0.07); ctx.stroke();
      // brow feather ridge
      ctx.strokeStyle = '#2b1d0e'; ctx.lineWidth = Math.max(2, s * 0.06);
      ctx.beginPath(); ctx.moveTo(-0.7 * u, -0.35 * u); ctx.quadraticCurveTo(0, -0.75 * u, 0.7 * u, -0.3 * u); ctx.stroke();
      // pupil + iris ring + glint
      ctx.beginPath(); ctx.arc(0.05 * u, -0.05 * u, 0.18 * u, 0, Math.PI * 2); ctx.fillStyle = '#2b1d0e'; ctx.fill();
      ctx.beginPath(); ctx.arc(0.05 * u, -0.05 * u, 0.26 * u, 0, Math.PI * 2); ctx.strokeStyle = '#d9a441'; ctx.lineWidth = Math.max(1.5, s * 0.04); ctx.stroke();
      ctx.beginPath(); ctx.arc(0.12 * u, -0.12 * u, 0.06 * u, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
      break;
    case 'compass': circ(0, 0, 0.85); poly([[0, -0.7], [0.18, 0], [0, 0.7], [-0.18, 0]]); line(-0.85, 0, 0.85, 0, 0.08); break;
    case 'flask': circ(0, 0.35, 0.5); poly([[-0.22, -0.9], [0.22, -0.9], [0.22, 0.1], [-0.22, 0.1]]); line(-0.35, -0.9, 0.35, -0.9, 0.1); break;
    case 'bomb':
      // bomb: round body + fuse + spark + specular highlight arcs (not a plain circle)
      circ(0, 0.15, 0.62);
      ctx.beginPath(); ctx.arc(0, 0.15 * u, 0.4 * u, Math.PI * 1.15, Math.PI * 1.6); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = Math.max(2, s * 0.07); ctx.stroke();
      ctx.beginPath(); ctx.arc(0.15 * u, 0.3 * u, 0.18 * u, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fill();
      line(0.3, -0.35, 0.6, -0.75, 0.12); poly([[0.6, -0.95], [0.72, -0.7], [0.95, -0.75], [0.75, -0.55], [0.8, -0.3], [0.6, -0.45], [0.45, -0.65], [0.6, -0.7]]);
      break;
    case 'hammer': poly([[-0.6, -0.75], [0.6, -0.75], [0.6, -0.25], [-0.6, -0.25]]); line(0, -0.25, 0, 0.9, 0.22); break;
    case 'bow': ctx.beginPath(); ctx.arc(-0.35 * u, 0, 0.85 * u, -1.1, 1.1); ctx.lineWidth = Math.max(2, s * 0.1); ctx.stroke(); line(0.42, -0.78, 0.42, 0.78, 0.07); line(-0.6, 0, 0.85, 0, 0.08); poly([[0.85, 0], [0.55, -0.12], [0.55, 0.12]]); break;
    case 'target': circ(0, 0, 0.85); circ(0, 0, 0.55); circ(0, 0, 0.25); break;
    case 'trident': line(0, -0.2, 0, 0.9, 0.16); line(-0.55, -0.85, -0.55, -0.1, 0.12); line(0, -0.95, 0, -0.2, 0.12); line(0.55, -0.85, 0.55, -0.1, 0.12); line(-0.7, -0.1, 0.7, -0.1, 0.12); break;
    case 'storm': ctx.beginPath(); ctx.arc(-0.4 * u, -0.1 * u, 0.35 * u, 0, Math.PI * 2); ctx.arc(0.05 * u, -0.3 * u, 0.42 * u, 0, Math.PI * 2); ctx.arc(0.45 * u, -0.05 * u, 0.32 * u, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); poly([[0.15, 0.25], [-0.2, 0.75], [0.02, 0.75], [-0.05, 1.0], [0.4, 0.4], [0.15, 0.4]]); break;
    case 'ghost': ctx.beginPath(); ctx.moveTo(-0.7 * u, 0.85 * u); ctx.lineTo(-0.7 * u, -0.2 * u); ctx.arc(0, -0.2 * u, 0.7 * u, Math.PI, 0); ctx.lineTo(0.7 * u, 0.85 * u); ctx.lineTo(0.35 * u, 0.55 * u); ctx.lineTo(0, 0.85 * u); ctx.lineTo(-0.35 * u, 0.55 * u); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#2b1d0e'; circ(-0.25, -0.25, 0.1); circ(0.25, -0.25, 0.1); break;
    case 'mask': ctx.beginPath(); ctx.ellipse(0, 0, 0.75 * u, 0.85 * u, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#2b1d0e'; ctx.beginPath(); ctx.ellipse(-0.28 * u, -0.2 * u, 0.16 * u, 0.22 * u, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(0.28 * u, -0.2 * u, 0.16 * u, 0.22 * u, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(0, 0.3 * u, 0.3 * u, 0.15 * Math.PI, 0.85 * Math.PI); ctx.strokeStyle = '#2b1d0e'; ctx.lineWidth = Math.max(1.5, s * 0.07); ctx.stroke(); break;
    case 'flag': line(-0.6, -0.9, -0.6, 0.9, 0.12); poly([[-0.6, -0.9], [0.75, -0.65], [-0.6, -0.25]]); break;
    case 'temple': poly([[-0.85, -0.2], [0, -0.9], [0.85, -0.2]]); line(-0.65, -0.05, -0.65, 0.85, 0.14); line(0, -0.05, 0, 0.85, 0.14); line(0.65, -0.05, 0.65, 0.85, 0.14); line(-0.85, 0.85, 0.85, 0.85, 0.14); break;
    case 'book': poly([[-0.8, -0.6], [0, -0.35], [0, 0.7], [-0.8, 0.45]]); poly([[0.8, -0.6], [0, -0.35], [0, 0.7], [0.8, 0.45]]); break;
    case 'ring': circ(0, 0.15, 0.6); poly([[0, -0.95], [0.25, -0.5], [0, -0.25], [-0.25, -0.5]]); break;
    case 'bottle': poly([[-0.18, -0.9], [0.18, -0.9], [0.18, -0.3], [0.42, 0.1], [0.42, 0.85], [-0.42, 0.85], [-0.42, 0.1], [-0.18, -0.3]]); break;
    case 'candle': poly([[-0.3, -0.1], [0.3, -0.1], [0.3, 0.9], [-0.3, 0.9]]); poly([[0, -0.9], [0.18, -0.4], [0, -0.25], [-0.18, -0.4]]); break;
    case 'map': poly([[-0.8, -0.6], [-0.25, -0.75], [0.25, -0.6], [0.8, -0.75], [0.8, 0.6], [0.25, 0.75], [-0.25, 0.6], [-0.8, 0.75]]); line(-0.25, -0.75, -0.25, 0.6, 0.06); line(0.25, -0.6, 0.25, 0.75, 0.06); line(-0.45, -0.1, -0.05, 0.25, 0.1); line(-0.05, 0.25, -0.45, 0.25, 0.1); break;
    case 'moon': ctx.beginPath(); ctx.arc(0, 0, 0.8 * u, 0.3, Math.PI * 1.7); ctx.quadraticCurveTo(0.35 * u, 0.1 * u, 0.15 * u, -0.55 * u); ctx.closePath(); ctx.fill(); ctx.stroke(); break;
    case 'wind': for (let k = 0; k < 3; k++) { const yy = -0.55 + k * 0.55; ctx.beginPath(); ctx.moveTo(-0.85 * u, yy * u); ctx.quadraticCurveTo(-0.2 * u, (yy - 0.3) * u, 0.35 * u, yy * u); ctx.quadraticCurveTo(0.6 * u, (yy + 0.25) * u, 0.85 * u, (yy - 0.1) * u); ctx.lineWidth = Math.max(2, s * 0.1); ctx.strokeStyle = color || '#fff'; ctx.stroke(); } break;
    case 'lotus': for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.ellipse(k * 0.32 * u, -0.1 * u, 0.22 * u, 0.55 * u, k * 0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); } ctx.beginPath(); ctx.ellipse(0, 0.55 * u, 0.8 * u, 0.3 * u, 0, 0, Math.PI); ctx.fill(); ctx.stroke(); break;
    case 'kraken': circ(0, -0.35, 0.5); for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(k * 0.22 * u, 0.05 * u); ctx.quadraticCurveTo((k * 0.3) * u, 0.6 * u, (k * 0.38) * u, 0.9 * u); ctx.lineWidth = Math.max(2, s * 0.1); ctx.strokeStyle = color || '#fff'; ctx.stroke(); } ctx.fillStyle = '#2b1d0e'; circ(-0.18, -0.4, 0.09); circ(0.18, -0.4, 0.09); break;
    case 'dragon': ctx.beginPath(); ctx.moveTo(-0.7 * u, 0.7 * u); ctx.quadraticCurveTo(-0.5 * u, -0.5 * u, 0.2 * u, -0.6 * u); ctx.quadraticCurveTo(0.8 * u, -0.65 * u, 0.75 * u, -0.1 * u); ctx.quadraticCurveTo(0.7 * u, 0.3 * u, 0.3 * u, 0.35 * u); ctx.quadraticCurveTo(0.1 * u, 0.5 * u, -0.2 * u, 0.85 * u); ctx.closePath(); ctx.fill(); ctx.stroke(); poly([[0.55, -0.75], [0.85, -1.0], [0.7, -0.5]]); ctx.fillStyle = '#2b1d0e'; circ(0.45, -0.35, 0.09); break;
    case 'rock': poly([[-0.7, 0.6], [-0.75, -0.2], [-0.3, -0.8], [0.4, -0.7], [0.8, -0.1], [0.6, 0.7]]); break;
    case 'hat': ctx.beginPath(); ctx.ellipse(0, 0.45 * u, 0.85 * u, 0.28 * u, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0.3 * u, 0.5 * u, Math.PI, 0); ctx.fill(); ctx.stroke(); break;
    case 'boot':
      // a proper boot: shaft + foot with rounded toe, sole line, heel, cuff + toe cap
      ctx.beginPath();
      ctx.moveTo(-0.45 * u, -0.9 * u); ctx.lineTo(0.15 * u, -0.9 * u); ctx.lineTo(0.15 * u, 0.05 * u);
      ctx.quadraticCurveTo(0.5 * u, 0.15 * u, 0.72 * u, 0.45 * u);
      ctx.quadraticCurveTo(0.82 * u, 0.62 * u, 0.6 * u, 0.78 * u);
      ctx.lineTo(-0.45 * u, 0.78 * u); ctx.closePath();
      ctx.fillStyle = color || '#fff'; ctx.fill(); ctx.strokeStyle = '#2b1d0e'; ctx.lineWidth = Math.max(2, s * 0.07); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-0.45 * u, 0.78 * u); ctx.lineTo(0.6 * u, 0.78 * u);
      ctx.lineWidth = Math.max(2, s * 0.09); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-0.45 * u, 0.78 * u); ctx.lineTo(-0.45 * u, 0.92 * u); ctx.lineTo(-0.18 * u, 0.92 * u); ctx.lineTo(-0.18 * u, 0.78 * u); ctx.closePath();
      ctx.fillStyle = '#2b1d0e'; ctx.fill();
      // cuff band at the top of the shaft + toe-cap curve so it reads as a boot, not an L
      ctx.beginPath(); ctx.moveTo(-0.45 * u, -0.62 * u); ctx.lineTo(0.15 * u, -0.62 * u);
      ctx.lineWidth = Math.max(2, s * 0.08); ctx.strokeStyle = '#d9a441'; ctx.stroke();
      // motion slashes + sea-foam spray behind the boot (Storm Kick in motion)
      ctx.strokeStyle = '#7fb3d5'; ctx.lineWidth = Math.max(2, s * 0.06); ctx.lineCap = 'round';
      for (const [x1, y1, x2, y2] of [[-0.85, -0.3, -0.6, -0.1], [-0.85, 0.1, -0.55, 0.3], [-0.8, 0.55, -0.5, 0.7]]) {
        ctx.beginPath(); ctx.moveTo(x1 * u, y1 * u); ctx.lineTo(x2 * u, y2 * u); ctx.stroke();
      }
      ctx.fillStyle = '#b9d9e8';
      for (const [dx, dy, dr] of [[-0.7, 0.85, 0.08], [-0.45, 0.95, 0.06], [0.75, 0.9, 0.07]]) {
        ctx.beginPath(); ctx.arc(dx * u, dy * u, dr * u, 0, Math.PI * 2); ctx.fill();
      }
      break;
    case 'cup': poly([[-0.55, -0.5], [0.55, -0.5], [0.4, 0.85], [-0.4, 0.85]]); ctx.beginPath(); ctx.arc(0.55 * u, 0.1 * u, 0.3 * u, -1.2, 1.2); ctx.lineWidth = Math.max(2, s * 0.09); ctx.stroke(); break;
    case 'cycle': ctx.beginPath(); ctx.arc(0, 0, 0.65 * u, 0.3, Math.PI * 1.4); ctx.lineWidth = Math.max(2, s * 0.12); ctx.strokeStyle = color || '#fff'; ctx.stroke(); poly([[0.55, -0.75], [0.85, -0.35], [0.3, -0.35]]); ctx.beginPath(); ctx.arc(0, 0, 0.65 * u, Math.PI * 1.3, Math.PI * 0.4); ctx.stroke(); poly([[-0.55, 0.75], [-0.85, 0.35], [-0.3, 0.35]]); break;
    case 'burst': for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; const x2 = Math.cos(a) * 0.85, y2 = Math.sin(a) * 0.85; const x1 = Math.cos(a + 0.35) * 0.25, y1 = Math.sin(a + 0.35) * 0.25; poly([[0, 0], [x1, y1], [x2, y2]]); } break;
    case 'idol': poly([[-0.55, -0.7], [0.55, -0.7], [0.5, 0.7], [-0.5, 0.7]]); ctx.fillStyle = '#2b1d0e'; circ(-0.22, -0.15, 0.09); circ(0.22, -0.15, 0.09); line(-0.25, 0.35, 0.25, 0.35, 0.08); break;
    case 'wizard': poly([[-0.55, 0.5], [0, -0.95], [0.55, 0.5]]); line(-0.7, 0.5, 0.7, 0.5, 0.14); poly([[0.15, -0.35], [0.35, -0.35], [0.25, -0.1], [0.05, -0.1]]); break;
    case 'anchor2': line(0, -0.85, 0, 0.7, 0.16); line(-0.5, -0.55, 0.5, -0.55, 0.14); circ(0, -0.85, 0.14); ctx.beginPath(); ctx.arc(0, 0.45 * u, 0.45 * u, 0.15 * Math.PI, 0.85 * Math.PI); ctx.lineWidth = Math.max(2, s * 0.12); ctx.stroke(); break;
    default: poly([[0, -0.85], [0.8, 0.6], [-0.8, 0.6]]); circ(0, 0, 0.28); break;
  }
  ctx.restore();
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
  // items: [{icon, val, color}] — icon is a vector icon key
  let cx = x;
  for (const it of items) {
    if (!it.val) continue;
    const iw = 16;
    drawIcon(ctx, it.icon, cx + iw / 2, y, iw, it.color || '#fff');
    const v = String(it.val);
    text(ctx, v, cx + iw + 4, y, 15, it.color || '#fff', 'left', 'bold');
    cx += iw + 4 + ctx.measureText(v).width + 14;
  }
}

function bgSea(ctx, run) {
  // Dusk/twilight ocean: deep indigo sky -> amber horizon glow -> dark teal sea.
  // Map screen gets a warm aged-parchment cartography ground instead.
  if (run.screen === 'map') {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#e8d5a8'); g.addColorStop(0.55, '#dfc795'); g.addColorStop(1, '#c9ad72');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // faint cartography grid + compass rose watermark
    ctx.strokeStyle = 'rgba(120,85,30,0.10)'; ctx.lineWidth = 1;
    for (let x = 0; x <= W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y <= H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(120,85,30,0.13)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(1120, 130, 62, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(1120, 58); ctx.lineTo(1120, 202); ctx.moveTo(1048, 130); ctx.lineTo(1192, 130); ctx.stroke();
    return;
  }
  // Shop gets a warm, distinct background (lantern-lit wooden dock /
  // merchant's ledger) so it does not blend with the dark-teal combat,
  // reward and map screens as a thumbnail.
  if (run.screen === 'shop') {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#3a2410'); g.addColorStop(0.35, '#5a3a18'); g.addColorStop(0.6, '#7a5a28'); g.addColorStop(1, '#2a1a0c');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // warm lantern glow (top corners) + wooden plank lines
    const glow = ctx.createRadialGradient(140, 90, 10, 140, 90, 320);
    glow.addColorStop(0, 'rgba(255,190,90,0.28)'); glow.addColorStop(1, 'rgba(255,190,90,0)');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
    const glow2 = ctx.createRadialGradient(1140, 90, 10, 1140, 90, 320);
    glow2.addColorStop(0, 'rgba(255,190,90,0.28)'); glow2.addColorStop(1, 'rgba(255,190,90,0)');
    ctx.fillStyle = glow2; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(43,29,14,0.25)'; ctx.lineWidth = 2;
    for (let y = 120; y < H; y += 90) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    // illustrated dock: wooden posts + hanging warm lanterns + spice crates/barrels
    ctx.fillStyle = '#2b1d0e';
    ctx.fillRect(28, 110, 16, H - 110); ctx.fillRect(1236, 110, 16, H - 110); // dock posts
    ctx.fillRect(28, 110, 16, 18); ctx.fillRect(1236, 110, 16, 18);
    for (const [lx, ly] of [[330, 120], [1140, 120]]) { // left lantern moved inward (x=330) so the Captain's Log no longer occludes it
      ctx.strokeStyle = '#2b1d0e'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(lx, 96); ctx.lineTo(lx, ly - 14); ctx.stroke();
      const lg = ctx.createRadialGradient(lx, ly, 4, lx, ly, 40);
      lg.addColorStop(0, 'rgba(255,200,100,0.5)'); lg.addColorStop(1, 'rgba(255,200,100,0)');
      ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(lx, ly, 40, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#d9a441'; ctx.beginPath(); ctx.arc(lx, ly, 13, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#2b1d0e'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#ffd54f'; ctx.beginPath(); ctx.arc(lx, ly, 6, 0, Math.PI * 2); ctx.fill();
    }
    // spice crates + barrels along the bottom — diagonal bracing + stencil marks
    for (const [bx, by, bw, bh, col] of [[60, 700, 70, 60, '#6b4423'], [140, 715, 60, 45, '#8a5a2a'], [1120, 705, 65, 55, '#6b4423'], [1190, 720, 55, 40, '#8a5a2a']]) {
      ctx.fillStyle = col; ctx.fillRect(bx, by, bw, bh);
      ctx.strokeStyle = '#2b1d0e'; ctx.lineWidth = 2; ctx.strokeRect(bx, by, bw, bh);
      ctx.beginPath(); ctx.moveTo(bx, by + bh / 2); ctx.lineTo(bx + bw, by + bh / 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(bx + bw / 2, by); ctx.lineTo(bx + bw / 2, by + bh); ctx.stroke();
      // diagonal plank bracing + gold diamond stencil mark
      ctx.beginPath(); ctx.moveTo(bx + 4, by + 4); ctx.lineTo(bx + bw - 4, by + bh - 4); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(43,29,14,0.6)'; ctx.stroke();
      ctx.fillStyle = '#d9a441';
      ctx.beginPath(); ctx.moveTo(bx + bw / 2, by + bh / 2 - 6); ctx.lineTo(bx + bw / 2 + 6, by + bh / 2); ctx.lineTo(bx + bw / 2, by + bh / 2 + 6); ctx.lineTo(bx + bw / 2 - 6, by + bh / 2); ctx.closePath(); ctx.fill();
    }
    // vignette
    const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 0.95);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.35)');
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
    return;
  }
  const g = ctx.createLinearGradient(0, 0, 0, H);
  const actPal = run.act === 3 ? ['#070a24', '#141038', '#5a1a1a', '#1a1030', '#050818'] : run.act === 2 ? ['#2a1408', '#5a2a10', '#b87333', '#143a3a', '#082a30'] : ['#0a2a44', '#17617a', '#d9a441', '#2e6b5e', '#0a3a44'];
  g.addColorStop(0, actPal[0]); g.addColorStop(0.28, actPal[1]); g.addColorStop(0.36, actPal[2]);
  g.addColorStop(0.44, actPal[3]); g.addColorStop(1, actPal[4]);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // low sun glow on the horizon (behind the masts, ~32% down)
  const sun = ctx.createRadialGradient(W * 0.72, H * 0.32, 10, W * 0.72, H * 0.32, 260);
  sun.addColorStop(0, 'rgba(255,190,90,0.35)'); sun.addColorStop(1, 'rgba(255,190,90,0)');
  ctx.fillStyle = sun; ctx.fillRect(0, 0, W, H);
  // layered distant silhouettes: islands + a far ship, ON the horizon (~y 250-300)
  ctx.fillStyle = 'rgba(6,20,30,0.55)';
  ctx.beginPath(); ctx.moveTo(0, 268);
  ctx.quadraticCurveTo(140, 238, 300, 262); ctx.quadraticCurveTo(420, 282, 560, 258);
  ctx.quadraticCurveTo(700, 236, 860, 264); ctx.quadraticCurveTo(1020, 284, 1280, 252);
  ctx.lineTo(1280, 310); ctx.lineTo(0, 310); ctx.closePath(); ctx.fill();
  // a far ship silhouette on the horizon (hull + triangular sail)
  // — hidden on shop/reward screens, where it poked out behind the cards
  if (run.screen !== 'shop' && run.screen !== 'reward') {
    ctx.fillStyle = 'rgba(6,20,30,0.8)';
    ctx.beginPath();
    ctx.moveTo(960, 268); ctx.lineTo(1080, 268); ctx.lineTo(1052, 292); ctx.lineTo(988, 292); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(1012, 268); ctx.lineTo(1012, 192); ctx.lineTo(1088, 268); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(1004, 268); ctx.lineTo(1004, 212); ctx.lineTo(948, 268); ctx.closePath(); ctx.fill();
  }
  if (run.act === 3) { ctx.fillStyle = 'rgba(10,6,24,0.9)'; ctx.beginPath(); ctx.moveTo(820, 300); ctx.lineTo(980, 120); ctx.lineTo(1140, 300); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,90,40,0.9)'; ctx.beginPath(); ctx.arc(980, 128, 16, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = 'rgba(255,120,60,0.7)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(980, 140); ctx.lineTo(950, 230); ctx.stroke(); }
  // stars in the upper sky
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  const starPts = [[60, 90], [180, 60], [320, 110], [520, 70], [700, 100], [900, 60], [1080, 90], [1210, 70], [240, 150], [640, 140], [980, 150]];
  for (const [sx, sy] of starPts) { ctx.beginPath(); ctx.arc(sx, sy, 1.6, 0, Math.PI * 2); ctx.fill(); }
  // wave lines (sea below the horizon)
  ctx.strokeStyle = 'rgba(255,220,150,0.08)'; ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    for (let x = 0; x <= W; x += 20) ctx.lineTo(x, 330 + i * 72 + Math.sin(x / 90 + i * 2) * 10);
    ctx.stroke();
  }
  // faint cartography overlay over the ocean (compass rose + rhumb lines, 6-8%)
  // — breaks up the empty water so the sea is not a flat gradient
  ctx.strokeStyle = 'rgba(217,164,65,0.07)'; ctx.lineWidth = 1.5;
  const rcx = 1080, rcy = 620, rr = 70;
  ctx.beginPath(); ctx.arc(rcx, rcy, rr, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(rcx, rcy, rr * 0.55, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath(); ctx.moveTo(rcx, rcy); ctx.lineTo(rcx + Math.cos(a) * rr, rcy + Math.sin(a) * rr); ctx.stroke();
  }
  for (const [x1, y1, x2, y2] of [[0, 420, 1280, 560], [0, 560, 1280, 420], [0, 700, 1280, 640], [640, 320, 640, 800]]) {
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  }
  // vignette
  const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 0.95);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.35)');
  ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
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
  // ornate inner frame + corner diamonds (tarot/woodblock)
  ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(166,124,34,0.75)';
  rr(ctx, x + 6, y + 6, w - 12, h - 12, 9); ctx.stroke();
  ctx.fillStyle = 'rgba(166,124,34,0.9)';
  for (const [dx, dy] of [[9, 9], [w - 9, 9], [9, h - 9], [w - 9, h - 9]]) {
    ctx.beginPath(); ctx.moveTo(x + dx, y + dy - 4); ctx.lineTo(x + dx + 4, y + dy); ctx.lineTo(x + dx, y + dy + 4); ctx.lineTo(x + dx - 4, y + dy); ctx.closePath(); ctx.fill();
  }
  // ornate compass-rose motif (a real engraved tarot/woodblock element, NOT a
  // duplicate of the foreground icon — the offset duplicate read as a drop-shadow)
  ctx.save();
  ctx.beginPath(); ctx.rect(x + 6, y + 32, w - 12, h - 38); ctx.clip();
  ctx.globalAlpha = 0.14;
  const rcx = x + w / 2, rcy = y + h * 0.42, rr2 = h * 0.26;
  ctx.strokeStyle = base.type === 'attack' ? '#a83c22' : base.type === 'skill' ? '#1f6f8b' : '#6b3fa0';
  ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const len = i % 2 === 0 ? rr2 : rr2 * 0.55;
    ctx.beginPath(); ctx.moveTo(rcx, rcy); ctx.lineTo(rcx + Math.cos(a) * len, rcy + Math.sin(a) * len); ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(rcx, rcy, rr2 * 0.55, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(rcx, rcy, rr2 * 0.2, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
  // pita tipe
  ctx.fillStyle = TYPE_COLOR[base.type];
  ctx.fillRect(x + 3, y + 3, w - 6, 26);
  text(ctx, base.type === 'attack' ? 'ATTACK' : base.type === 'skill' ? 'SKILL' : 'POWER', x + w / 2, y + 17, 12, '#fff', 'center', 'bold');
  // biaya
  ctx.beginPath(); ctx.arc(x + 22, y + 22, 15, 0, Math.PI * 2);
  ctx.fillStyle = '#1b4f72'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#fff'; ctx.stroke();
  text(ctx, String(base.cost), x + 22, y + 23, 16, '#fff', 'center', 'bold');
  if (card.up) text(ctx, '+', x + w - 16, y + 22, 18, C.goldD, 'center', 'bold');
  // art: vector emblem (woodblock), colour-coded by type
  // card art (icon, large, centred in the art box) — enclosed in a bold
  // woodcut medallion ring so the art box reads as deliberately filled;
  // the icon is scaled up ~40% to fill the ring, over a tinted woodblock
  // background disc with radial hatching
  const iconR = h * 0.30;
  ctx.beginPath(); ctx.arc(x + w / 2, y + h * 0.42, iconR + 10, 0, Math.PI * 2);
  const tint = ctx.createRadialGradient(x + w / 2, y + h * 0.42, 4, x + w / 2, y + h * 0.42, iconR + 10);
  tint.addColorStop(0, base.cargo ? 'rgba(217,164,65,0.55)' : base.type === 'attack' ? 'rgba(168,60,34,0.45)' : base.type === 'skill' ? 'rgba(31,111,139,0.45)' : 'rgba(107,63,160,0.45)');
  tint.addColorStop(1, 'rgba(43,29,14,0.06)');
  ctx.fillStyle = tint; ctx.fill();
  ctx.strokeStyle = '#d9a441'; ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); ctx.arc(x + w / 2, y + h * 0.42, iconR + 4, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(43,29,14,0.5)'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.strokeStyle = 'rgba(22,17,13,0.14)'; ctx.lineWidth = 1; for (let i = -4; i < 5; i++) { ctx.beginPath(); ctx.moveTo(x + 14, y + h * 0.42 + i * 9); ctx.lineTo(x + w - 14, y + h * 0.42 + i * 9 - 18); ctx.stroke(); }
  drawIcon(ctx, base.icon, x + w / 2, y + h * 0.42, Math.floor(h * 0.52), base.type === 'attack' ? '#a83c22' : base.type === 'skill' ? '#1f6f8b' : '#6b3fa0');
  text(ctx, base.name, x + w / 2, y + h * 0.68, 15, C.ink, 'center', 'bold');
  ctx.font = '13px sans-serif';
  const lines = wrapCardText(ctx, base.text, w - 18);
  let ty = y + h * 0.76;
  ctx.fillStyle = '#4a3520'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (const ln of lines) { ctx.fillText(ln, x + w / 2, ty); ty += 16; }
  if (base.cargo) { panel(ctx, x + 8, y + h - 30, w - 16, 22, '#7a3b12', '#ffd54f'); text(ctx, 'CARGO · HOLD: +12d EXPORT', x + w / 2, y + h - 18, 10, '#ffe9a8', 'center', 'bold'); }
  if (opts.price !== undefined) {
    panel(ctx, x + w / 2 - 42, y + h - 6, 84, 26, '#3a2a12', C.gold);
    drawIcon(ctx, 'coin', x + w / 2 - 24, y + h + 7, 14, C.gold);
    text(ctx, String(opts.price), x + w / 2 + 6, y + h + 7, 14, C.gold, 'center', 'bold');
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

function drawShip(ctx, cx, top, s, hull, sail, emblem, emblemColor, galleon, pinisi) {
  // A small wooden sailing ship, centered at (cx, top), bounding box ~s wide.
  // hull: wood colour, sail: sail colour, emblem: vector icon key drawn on the mainsail.
  // galleon: a distinct elite 3-mast warship (darker hull, extra fore + mizzen masts
  // and sails) so an elite captain does not read as a clone of the basic boat.
  // pinisi: the player's ship — a raised curved prow, a stern cabin and a
  // bowsprit jib sail so it never reads as the same trapezoid as the enemies.
  const u = s / 2;
  ctx.save();
  ctx.translate(cx, top);
  ctx.lineJoin = 'round';
  // hull
  ctx.beginPath();
  ctx.moveTo(-0.85 * u, 0.15 * u); ctx.lineTo(0.85 * u, 0.15 * u);
  ctx.lineTo(0.6 * u, 0.75 * u); ctx.lineTo(-0.6 * u, 0.75 * u); ctx.closePath();
  ctx.fillStyle = hull; ctx.fill(); ctx.lineWidth = Math.max(2, s * 0.03); ctx.strokeStyle = '#2b1d0e'; ctx.stroke();
  // hull trim
  ctx.beginPath(); ctx.moveTo(-0.85 * u, 0.15 * u); ctx.lineTo(0.85 * u, 0.15 * u);
  ctx.lineWidth = Math.max(2, s * 0.04); ctx.strokeStyle = '#d9a441'; ctx.stroke();
  // mast
  ctx.beginPath(); ctx.moveTo(0, 0.15 * u); ctx.lineTo(0, -0.95 * u);
  ctx.lineWidth = Math.max(2, s * 0.035); ctx.strokeStyle = '#2b1d0e'; ctx.stroke();
  // mainsail (right) + foresail (left)
  ctx.beginPath(); ctx.moveTo(0.06 * u, -0.9 * u); ctx.lineTo(0.06 * u, 0.05 * u); ctx.lineTo(0.78 * u, 0.05 * u); ctx.closePath();
  ctx.fillStyle = sail; ctx.fill(); ctx.lineWidth = Math.max(1.5, s * 0.025); ctx.strokeStyle = '#2b1d0e'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-0.06 * u, -0.75 * u); ctx.lineTo(-0.06 * u, 0.05 * u); ctx.lineTo(-0.62 * u, 0.05 * u); ctx.closePath();
  ctx.fillStyle = sail; ctx.fill(); ctx.stroke();
  if (galleon) {
    // crimson/black striped sails (the elite's signature) — diagonal bands
    // over the mainsail + foresail so the galleon never reads as a tan-sailed boat
    ctx.save(); ctx.beginPath(); ctx.moveTo(0.06 * u, -0.9 * u); ctx.lineTo(0.06 * u, 0.05 * u); ctx.lineTo(0.78 * u, 0.05 * u); ctx.closePath(); ctx.clip();
    ctx.fillStyle = '#a83c22';
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo((0.06 + i * 0.18) * u, -0.9 * u); ctx.lineTo((0.24 + i * 0.18) * u, -0.9 * u);
      ctx.lineTo((0.24 + i * 0.18 - 0.35) * u, 0.05 * u); ctx.lineTo((0.06 + i * 0.18 - 0.35) * u, 0.05 * u);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.moveTo(-0.06 * u, -0.75 * u); ctx.lineTo(-0.06 * u, 0.05 * u); ctx.lineTo(-0.62 * u, 0.05 * u); ctx.closePath(); ctx.clip();
    ctx.fillStyle = '#a83c22';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo((-0.06 - i * 0.15) * u, -0.75 * u); ctx.lineTo((-0.21 - i * 0.15) * u, -0.75 * u);
      ctx.lineTo((-0.21 - i * 0.15 + 0.3) * u, 0.05 * u); ctx.lineTo((-0.06 - i * 0.15 + 0.3) * u, 0.05 * u);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    // fore mast (left, shorter) + its sail, and a mizzen sail (right, behind main)
    ctx.beginPath(); ctx.moveTo(-0.55 * u, 0.15 * u); ctx.lineTo(-0.55 * u, -0.7 * u);
    ctx.lineWidth = Math.max(2, s * 0.03); ctx.strokeStyle = '#2b1d0e'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-0.5 * u, -0.65 * u); ctx.lineTo(-0.5 * u, 0.05 * u); ctx.lineTo(-0.85 * u, 0.05 * u); ctx.closePath();
    ctx.fillStyle = sail; ctx.fill(); ctx.lineWidth = Math.max(1.5, s * 0.025); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0.45 * u, -0.6 * u); ctx.lineTo(0.45 * u, 0.05 * u); ctx.lineTo(0.82 * u, 0.05 * u); ctx.closePath();
    ctx.fillStyle = sail; ctx.fill(); ctx.stroke();
    // tattered pennant on the fore mast
    ctx.beginPath(); ctx.moveTo(-0.55 * u, -0.7 * u); ctx.lineTo(-0.2 * u, -0.6 * u); ctx.lineTo(-0.55 * u, -0.5 * u); ctx.closePath();
    ctx.fillStyle = '#2b1d0e'; ctx.fill();
  }
  // woodblock linework: hull planking, rigging shrouds, sail battens
  ctx.strokeStyle = 'rgba(43,29,14,0.55)'; ctx.lineWidth = Math.max(1, s * 0.015);
  ctx.beginPath(); ctx.moveTo(-0.7 * u, 0.35 * u); ctx.lineTo(0.7 * u, 0.35 * u); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-0.65 * u, 0.55 * u); ctx.lineTo(0.65 * u, 0.55 * u); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -0.9 * u); ctx.lineTo(0.7 * u, 0.15 * u); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -0.9 * u); ctx.lineTo(-0.55 * u, 0.15 * u); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0.06 * u, -0.55 * u); ctx.lineTo(0.55 * u, -0.55 * u); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0.06 * u, -0.2 * u); ctx.lineTo(0.7 * u, -0.2 * u); ctx.stroke();
  // emblem on the mainsail
  // sail emblem — sized to sit INSIDE the mainsail polygon (never overhanging
  // the sail edge or the mast line)
  if (emblem) drawIcon(ctx, emblem, 0.3 * u, -0.4 * u, s * 0.22, emblemColor || '#a83c22');
  if (pinisi) {
    // raised curved prow (front, right) + stern cabin (back, left) + bowsprit jib
    ctx.beginPath(); ctx.moveTo(0.85 * u, 0.15 * u);
    ctx.quadraticCurveTo(1.05 * u, -0.15 * u, 0.95 * u, -0.45 * u);
    ctx.quadraticCurveTo(0.85 * u, -0.2 * u, 0.78 * u, 0.05 * u);
    ctx.closePath(); ctx.fillStyle = hull; ctx.fill(); ctx.lineWidth = Math.max(2, s * 0.03); ctx.strokeStyle = '#2b1d0e'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-0.85 * u, 0.15 * u); ctx.lineTo(-0.85 * u, -0.35 * u); ctx.lineTo(-0.45 * u, -0.35 * u); ctx.lineTo(-0.45 * u, 0.15 * u); ctx.closePath();
    ctx.fillStyle = '#4a2c14'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0.85 * u, 0.05 * u); ctx.lineTo(1.15 * u, -0.35 * u);
    ctx.lineWidth = Math.max(2, s * 0.03); ctx.strokeStyle = '#2b1d0e'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(1.1 * u, -0.32 * u); ctx.lineTo(1.1 * u, 0.05 * u); ctx.lineTo(0.85 * u, 0.05 * u); ctx.closePath();
    ctx.fillStyle = sail; ctx.fill(); ctx.lineWidth = Math.max(1.5, s * 0.025); ctx.stroke();
  }
  // flag
  ctx.beginPath(); ctx.moveTo(0, -0.95 * u); ctx.lineTo(0.42 * u, -0.82 * u); ctx.lineTo(0, -0.68 * u); ctx.closePath();
  ctx.fillStyle = '#b83b2a'; ctx.fill(); ctx.stroke();
  ctx.restore();
}

function drawCreature(ctx, cx, top, s, icon, color) {
  // A distinct non-ship silhouette for sea monsters, storms and ghosts.
  const u = s / 2;
  ctx.save();
  ctx.translate(cx, top);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.strokeStyle = '#2b1d0e'; ctx.lineWidth = Math.max(2, s * 0.03);
  if (icon === 'fang') {
    // coiled sea serpent: a TAPERED body (thin tail → thick mid → jawed head)
    // drawn as overlapping circles along an S-curve, so it reads as a creature,
    // not a uniform squiggle; dorsal fins touch the body, belly scales follow it.
    const spine = [
      [-0.62, 0.72, 0.10], [-0.55, 0.5, 0.13], [-0.35, 0.32, 0.16],
      [-0.05, 0.18, 0.18], [0.25, 0.02, 0.17], [0.35, -0.22, 0.15],
      [0.22, -0.45, 0.13], [0.0, -0.6, 0.12], [-0.05, -0.78, 0.11],
    ];
    ctx.fillStyle = color;
    for (const [sx, sy, sr] of spine) {
      ctx.beginPath(); ctx.arc(sx * u, sy * u, sr * u, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = '#2b1d0e'; ctx.lineWidth = Math.max(2, s * 0.03);
    ctx.beginPath();
    ctx.moveTo(-0.62 * u, 0.72 * u);
    ctx.bezierCurveTo(-0.7 * u, 0.2 * u, 0.5 * u, 0.3 * u, 0.35 * u, -0.2 * u);
    ctx.bezierCurveTo(0.25 * u, -0.55 * u, -0.1 * u, -0.5 * u, -0.05 * u, -0.78 * u);
    ctx.stroke();
    // dorsal fin (triangles ON the back, touching the body)
    ctx.beginPath();
    ctx.moveTo(-0.42 * u, 0.28 * u); ctx.lineTo(-0.3 * u, 0.08 * u); ctx.lineTo(-0.18 * u, 0.28 * u); ctx.closePath();
    ctx.moveTo(0.05 * u, -0.02 * u); ctx.lineTo(0.18 * u, -0.22 * u); ctx.lineTo(0.3 * u, -0.02 * u); ctx.closePath();
    ctx.moveTo(0.28 * u, -0.32 * u); ctx.lineTo(0.38 * u, -0.5 * u); ctx.lineTo(0.45 * u, -0.3 * u); ctx.closePath();
    ctx.fillStyle = '#1f5a4a'; ctx.fill(); ctx.strokeStyle = '#2b1d0e'; ctx.lineWidth = Math.max(1.5, s * 0.025); ctx.stroke();
    // belly scales (arcs along the underside, following the curve)
    ctx.strokeStyle = 'rgba(43,29,14,0.6)'; ctx.lineWidth = Math.max(1.5, s * 0.03);
    for (const [sx, sy] of [[-0.5, 0.58], [-0.25, 0.38], [0.08, 0.22], [0.3, -0.05]]) {
      ctx.beginPath(); ctx.arc(sx * u, sy * u, s * 0.05, 0, Math.PI); ctx.stroke();
    }
    // head: jawed skull with eye + fang at the top of the S
    ctx.beginPath(); ctx.ellipse(-0.05 * u, -0.85 * u, 0.2 * u, 0.14 * u, -0.4, 0, Math.PI * 2);
    ctx.fillStyle = color; ctx.fill(); ctx.strokeStyle = '#2b1d0e'; ctx.lineWidth = Math.max(2, s * 0.03); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0.08 * u, -0.78 * u); ctx.lineTo(0.28 * u, -0.72 * u); ctx.lineTo(0.08 * u, -0.68 * u); ctx.closePath();
    ctx.fillStyle = '#2b1d0e'; ctx.fill(); // open jaw
    ctx.beginPath(); ctx.arc(-0.08 * u, -0.9 * u, s * 0.035, 0, Math.PI * 2); ctx.fillStyle = '#ffd54f'; ctx.fill(); // eye
    ctx.beginPath(); ctx.moveTo(0.18 * u, -0.7 * u); ctx.lineTo(0.24 * u, -0.58 * u); ctx.lineTo(0.12 * u, -0.66 * u); ctx.closePath();
    ctx.fillStyle = '#fff'; ctx.fill(); // fang
    // forked tongue
    ctx.strokeStyle = '#b83b2a'; ctx.lineWidth = Math.max(2, s * 0.03);
    ctx.beginPath(); ctx.moveTo(0.28 * u, -0.72 * u); ctx.lineTo(0.45 * u, -0.68 * u); ctx.moveTo(0.45 * u, -0.68 * u); ctx.lineTo(0.55 * u, -0.75 * u); ctx.moveTo(0.45 * u, -0.68 * u); ctx.lineTo(0.55 * u, -0.62 * u); ctx.stroke();
    // coil loop (a second loop at the base)
    ctx.beginPath(); ctx.ellipse(-0.3 * u, 0.55 * u, 0.32 * u, 0.14 * u, 0.3, 0, Math.PI * 2);
    ctx.lineWidth = Math.max(5, s * 0.09); ctx.strokeStyle = color; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-0.05 * u, -0.75 * u); ctx.lineTo(0.28 * u, -0.85 * u); ctx.lineTo(0.05 * u, -0.58 * u); ctx.closePath();
    ctx.fillStyle = color; ctx.fill(); ctx.strokeStyle = '#2b1d0e'; ctx.lineWidth = Math.max(2, s * 0.03); ctx.stroke();
    ctx.beginPath(); ctx.arc(0.1 * u, -0.78 * u, s * 0.03, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(0.28 * u, -0.85 * u); ctx.lineTo(0.48 * u, -0.92 * u); ctx.moveTo(0.28 * u, -0.85 * u); ctx.lineTo(0.45 * u, -0.76 * u);
    ctx.strokeStyle = '#b83b2a'; ctx.lineWidth = Math.max(2, s * 0.03); ctx.stroke();
  } else if (icon === 'kraken') {
    // tentacles rising from the water + head dome
    ctx.strokeStyle = color; ctx.lineWidth = Math.max(6, s * 0.1);
    const tent = [[-0.5, 0.7, -0.6, 0.1, -0.45, -0.5], [0, 0.7, -0.05, 0.1, 0.1, -0.65], [0.5, 0.7, 0.55, 0.15, 0.4, -0.4]];
    for (const [x0, y0, x1, y1, x2, y2] of tent) {
      ctx.beginPath(); ctx.moveTo(x0 * u, y0 * u); ctx.quadraticCurveTo(x1 * u, y1 * u, x2 * u, y2 * u); ctx.stroke();
    }
    ctx.fillStyle = '#f3e2c0';
    for (const [sx, sy] of [[-0.5, -0.2], [0.05, -0.35], [0.45, -0.1]]) {
      ctx.beginPath(); ctx.arc(sx * u, sy * u, s * 0.035, 0, Math.PI * 2); ctx.fill();
    }
    ctx.beginPath(); ctx.arc(0, 0.55 * u, 0.3 * u, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = color; ctx.fill(); ctx.strokeStyle = '#2b1d0e'; ctx.lineWidth = Math.max(2, s * 0.03); ctx.stroke();
    ctx.beginPath(); ctx.arc(-0.12 * u, 0.5 * u, s * 0.03, 0, Math.PI * 2); ctx.arc(0.12 * u, 0.5 * u, s * 0.03, 0, Math.PI * 2);
    ctx.fillStyle = '#fff'; ctx.fill();
  } else if (icon === 'storm') {
    // storm cloud + lightning
    ctx.fillStyle = color;
    const puffs = [[-0.4, 0.1, 0.28], [0, -0.15, 0.36], [0.4, 0.1, 0.28], [-0.15, 0.25, 0.3], [0.2, 0.25, 0.3]];
    for (const [px, py, pr] of puffs) { ctx.beginPath(); ctx.arc(px * u, py * u, pr * u, 0, Math.PI * 2); ctx.fill(); }
    ctx.strokeStyle = '#2b1d0e'; ctx.lineWidth = Math.max(2, s * 0.03);
    ctx.beginPath(); ctx.moveTo(0.1 * u, 0.45 * u); ctx.lineTo(-0.05 * u, 0.75 * u); ctx.lineTo(0.08 * u, 0.75 * u); ctx.lineTo(-0.08 * u, 1.0 * u);
    ctx.strokeStyle = '#ffd54f'; ctx.lineWidth = Math.max(3, s * 0.04); ctx.stroke();
  } else if (icon === 'ghost') {
    // sheet ghost
    ctx.beginPath();
    ctx.moveTo(-0.4 * u, 0.7 * u);
    ctx.lineTo(-0.4 * u, -0.2 * u);
    ctx.quadraticCurveTo(-0.4 * u, -0.7 * u, 0, -0.7 * u);
    ctx.quadraticCurveTo(0.4 * u, -0.7 * u, 0.4 * u, -0.2 * u);
    ctx.lineTo(0.4 * u, 0.7 * u);
    ctx.quadraticCurveTo(0.2 * u, 0.5 * u, 0, 0.7 * u);
    ctx.quadraticCurveTo(-0.2 * u, 0.5 * u, -0.4 * u, 0.7 * u);
    ctx.closePath();
    ctx.fillStyle = color; ctx.fill(); ctx.strokeStyle = '#2b1d0e'; ctx.lineWidth = Math.max(2, s * 0.03); ctx.stroke();
    ctx.beginPath(); ctx.arc(-0.15 * u, -0.25 * u, s * 0.04, 0, Math.PI * 2); ctx.arc(0.15 * u, -0.25 * u, s * 0.04, 0, Math.PI * 2);
    ctx.fillStyle = '#2b1d0e'; ctx.fill();
  } else {
    // dragon: winged serpent with horns
    ctx.beginPath();
    ctx.moveTo(-0.6 * u, 0.7 * u);
    ctx.bezierCurveTo(-0.7 * u, 0.2 * u, 0.5 * u, 0.3 * u, 0.35 * u, -0.2 * u);
    ctx.bezierCurveTo(0.25 * u, -0.55 * u, -0.1 * u, -0.5 * u, -0.05 * u, -0.75 * u);
    ctx.lineWidth = Math.max(6, s * 0.12); ctx.strokeStyle = color; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -0.3 * u); ctx.lineTo(-0.7 * u, -0.6 * u); ctx.lineTo(-0.3 * u, -0.15 * u); ctx.closePath();
    ctx.fillStyle = color; ctx.fill(); ctx.strokeStyle = '#2b1d0e'; ctx.lineWidth = Math.max(2, s * 0.03); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0.1 * u, -0.35 * u); ctx.lineTo(0.75 * u, -0.65 * u); ctx.lineTo(0.35 * u, -0.15 * u); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-0.05 * u, -0.75 * u); ctx.lineTo(0.28 * u, -0.85 * u); ctx.lineTo(0.05 * u, -0.58 * u); ctx.closePath();
    ctx.fillStyle = color; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-0.02 * u, -0.8 * u); ctx.lineTo(-0.15 * u, -1.0 * u); ctx.moveTo(0.08 * u, -0.82 * u); ctx.lineTo(0.15 * u, -1.0 * u);
    ctx.strokeStyle = '#d9a441'; ctx.lineWidth = Math.max(2, s * 0.03); ctx.stroke();
    ctx.beginPath(); ctx.arc(0.1 * u, -0.78 * u, s * 0.03, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
  }
  ctx.restore();
}

function drawWake(ctx, cx, y, w) {
  // horizontal curved foam ripples trailing behind a hull (no rigid straight lines)
  ctx.strokeStyle = 'rgba(220,245,240,0.4)'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.5, y + i * 6);
    ctx.quadraticCurveTo(cx - w * 0.2, y + i * 6 + 4, cx + w * 0.15, y + i * 6);
    ctx.quadraticCurveTo(cx + w * 0.35, y + i * 6 - 3, cx + w * 0.55, y + i * 6);
    ctx.stroke();
  }
  ctx.beginPath(); ctx.ellipse(cx, y, w * 0.45, 5, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(180,230,220,0.15)'; ctx.fill();
}

function drawEnemy(ctx, e, x, y, size, run) {
  const s = size;
  // the wake sits directly under the hull/body bottom (no floating gap):
  // ship hull bottom = y + 0.08s + 0.75*(0.9s/2) ≈ y + 0.42s; creature base ≈ y + 0.38s
  const isCreature = ['fang', 'kraken', 'storm', 'ghost', 'dragon'].includes(e.icon);
  const waterY = y + s * (isCreature ? 0.38 : 0.42);
  drawWake(ctx, x + s / 2, waterY + 4, s);
  const bodyColor = e.alive ? (isCreature ? ({ fang: '#2e7d6b', kraken: '#6b5a8a', storm: '#5a6b7a', ghost: '#d9c9a8', dragon: '#a83c22' }[e.icon] || '#2e7d6b') : '#5a3a1a') : '#555';
  if (isCreature) {
    drawCreature(ctx, x + s / 2, y + s * 0.08, s * 0.85, e.icon, bodyColor);
  } else {
    // elite captains sail a distinct 3-mast galleon with dark tattered sails,
    // so the cover never shows two cloned basic boats
    const isGalleon = e.id === 'kapten-perompak' || e.id === 'kapten-hitam';
    drawShip(ctx, x + s / 2, y + s * 0.08, s * 0.9, isGalleon ? '#3a2415' : bodyColor, e.alive ? (isGalleon ? '#8a6a4a' : '#f3e2c0') : '#999', isGalleon ? 'venomSkull' : e.icon, e.alive ? '#a83c22' : '#888', isGalleon); // galleon flies a skull emblem (not the generic icon) so it reads as a pirate elite at a glance
  }
  text(ctx, e.name, x + s / 2, y + s * 0.48, 15, e.alive ? '#fff' : '#888', 'center', 'bold');
  hpBar(ctx, x, y + s * 0.48 + 22, s, 16, e.hp, e.maxHp);
  statusLine(ctx, x, y + s * 0.48 + 52, [
    { icon: 'shield', val: e.block, color: '#7fb3d5' }, { icon: 'burst', val: e.str, color: '#ffd54f' },
    { icon: 'heart', val: e.vuln, color: '#e05252' }, { icon: 'wind', val: e.weak, color: '#b9c9c4' }, { icon: 'skull', val: e.poison, color: '#7ee787' },
  ]);
  // intent bubble
  if (e.alive && e.intent) {
    const m = e.intent;
    let label = '?', icon = 'star', sub = null;
    if (m.k === 'atk') { label = `${m.d + e.str}${m.hits ? '×' + m.hits : ''}`; icon = 'sword'; }
    if (m.k === 'block') { label = `+${m.b}`; icon = 'shield'; }
    if (m.k === 'vuln') { label = `${m.d}`; sub = `+${m.v} Vuln`; icon = 'heart'; }
    if (m.k === 'weak') { label = `${m.d}`; sub = `+${m.w} Weak`; icon = 'wind'; }
    if (m.k === 'poison') { label = `${m.d}`; sub = `+${m.p} Psn`; icon = 'skull'; }
    if (m.k === 'str') { label = `+${m.s} Str`; icon = 'burst'; }
    if (m.k === 'heal') { label = `+${m.h} Heal`; icon = 'heart'; }
    ctx.beginPath(); ctx.arc(x + s - 8, y - 6, 30, 0, Math.PI * 2);
    ctx.fillStyle = '#f3e2c0'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = C.gold; ctx.stroke();
    drawIcon(ctx, icon, x + s - 8, y - 16, 16, '#a83c22');
    if (sub) {
      // two clean lines: damage number, then the status
      text(ctx, label, x + s - 8, y + 2, 13, C.ink, 'center', 'bold');
      text(ctx, sub, x + s - 8, y + 17, 10, C.ink, 'center', 'bold');
    } else {
      text(ctx, label, x + s - 8, y + 8, label.length > 4 ? 11 : 13, C.ink, 'center', 'bold');
    }
    text(ctx, 'INTENT', x + s - 8, y - 44, 10, C.gold, 'center', 'bold');
  }
}

function drawRelicRow(ctx, run, x, y, maxN = 24) {
  const shown = run.relics.slice(0, maxN);
  shown.forEach((id, i) => {
    const r = relicById(id);
    const cx = x + i * 30 + 15, cy = y + 15;
    // tarnished-brass bezel: thick brass ring + dark inner disc + rarity dot
    ctx.beginPath(); ctx.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx.fillStyle = '#8a6d2f'; ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy, 11, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(20,30,25,0.9)'; ctx.fill();
    ctx.lineWidth = 1.5; ctx.strokeStyle = '#d9a441'; ctx.stroke();
    drawIcon(ctx, r.icon, cx, cy + 1, 15, '#d9a441');
    ctx.beginPath(); ctx.arc(cx + 9, cy - 9, 3, 0, Math.PI * 2);
    ctx.fillStyle = RARITY_COLOR[r.rarity]; ctx.fill();
  });
  if (run.relics.length > maxN) text(ctx, `+${run.relics.length - maxN}`, x + maxN * 30 + 10, y + 16, 13, C.gold, 'left', 'bold');
}

function drawHUD(ctx, run, zones) {
  panel(ctx, 0, 0, W, 64, 'rgba(4,26,36,0.95)', C.gold);
  drawIcon(ctx, 'chili', 30, 32, 22, C.gold);
  text(ctx, 'JALUR REMPAH', 46, 32, 22, C.gold, 'left', 'bold');
  text(ctx, `Act ${run.act} · ${ACTS[run.act - 1].name}`, 250, 32, 15, C.white, 'left');
  hpBar(ctx, 430, 22, 220, 20, run.hp, run.maxHp);
  drawIcon(ctx, 'heart', 412, 32, 16, '#e05252');
  drawIcon(ctx, 'coin', 680, 32, 18, C.gold);
  text(ctx, `${run.gold}`, 694, 28, 18, C.gold, 'left', 'bold');
  text(ctx, 'DUCATS', 694, 46, 9, C.gold, 'left', 'bold');
  drawRelicRow(ctx, run, 800, 17);
  zones.push({ x: 1130, y: 12, w: 132, h: 40, action: 'deck', label: `Deck ${run.deck.length}` });
  panel(ctx, 1130, 12, 132, 40, '#1b4f72', '#fff');
  text(ctx, `Deck ${run.deck.length}`, 1196, 33, 14, '#fff', 'center', 'bold');
}

const LOG_FLAVOUR = [
  'The Pinisi cuts through the Banda Sea.',
  'Spice winds favour the bold.',
  'Ducats jingle in the Captain\'s chest.',
  'Gulls circle the mast at dawn.',
  'The compass spins toward Banda.',
  'Salt spray on the deck, gold in the hold.',
];
const LOG_SCREEN_LINE = {
  map: 'The route ahead is uncharted.',
  reward: 'Elite down! The spoils are yours.',
  shop: 'Dropped anchor at a trading port.',
  rest: 'The crew rests at a quiet harbor.',
  event: 'Something stirs on the island...',
  title: 'The spice route awaits, Captain.',
  end: 'The voyage ends here.',
};
function drawLog(ctx, run) {
  if (run.screen !== 'combat') return;
  panel(ctx, 16, 66, 300, 88, 'rgba(4,26,36,0.85)', 'rgba(217,164,65,0.5)');
  text(ctx, "CAPTAIN'S LOG", 28, 84, 11, C.gold, 'left', 'bold');
  ctx.font = '12px sans-serif'; ctx.fillStyle = C.muted; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  // first line is what just happened on this screen; second line is live game
  // state (floor, act, Ducats, deck, relics) so no two screens repeat the same
  // boilerplate; third line is voyage flavour
  const lines = [];
  if (run.screen !== 'combat' && LOG_SCREEN_LINE[run.screen]) lines.push(LOG_SCREEN_LINE[run.screen]);
  for (const l of run.log.slice(0, 3)) if (lines.length < 3) lines.push(l);
  if (lines.length < 2 && run.screen !== 'combat') {
    lines.push(`Floor ${run.floor + 1} · ${ACTS[run.act - 1].name} · ${run.gold} Ducats · Deck ${run.deck.length}`);
  }
  if (lines.length < 3 && run.screen !== 'combat') {
    const rn = run.relics.map((id) => relicById(id).name).join(', ');
    lines.push(rn ? `Relics: ${rn}` : LOG_FLAVOUR[(run.floor + 1) % LOG_FLAVOUR.length]);
  }
  while (lines.length < 3) lines.push(LOG_FLAVOUR[(run.floor + lines.length) % LOG_FLAVOUR.length]);
  lines.slice(0, 3).forEach((l, i) => ctx.fillText('• ' + l, 28, 104 + i * 18));
}

function button(ctx, zones, x, y, w, h, label, action, data, opts = {}) {
  panel(ctx, x, y, w, h, opts.fill || '#1b4f72', opts.edge || C.gold);
  text(ctx, label, x + w / 2, y + h / 2 + 1, opts.size || 16, opts.color || '#fff', 'center', 'bold');
  zones.push({ x, y, w, h, action, data });
}

// ---------------- LAYAR ----------------
function drawTitle(ctx, run, zones) {
  drawIcon(ctx, 'boat', W / 2, 150, 90, '#f3e2c0');
  text(ctx, 'JALUR REMPAH', W / 2, 260, 64, C.gold, 'center', 'bold');
  text(ctx, 'Roguelike Deckbuilder on the Nusantara Spice Route', W / 2, 312, 22, C.white, 'center');
  panel(ctx, W / 2 - 330, 350, 660, 96, C.panel, C.gold);
  text(ctx, `${CARDS.length} cards  ·  24 relics  ·  27 enemies (6 elite, 3 bosses)`, W / 2, 380, 18, '#fff', 'center', 'bold');
  text(ctx, '3 acts · 39 floors · 108 islands  ·  3 Wind per turn', W / 2, 412, 18, '#fff', 'center', 'bold');
  text(ctx, 'CODEX · Wind · Poison · Cargo/Ducat · Hull/Defense', W / 2, 438, 13, '#ffe9a8', 'center', 'bold');
  button(ctx, zones, W / 2 - 140, 480, 280, 58, 'SET SAIL', 'start', null, { fill: C.red, size: 20 });
  text(ctx, 'CODEX 64 Cards • 24 Relics • 27 Enemies • 108 Islands • 3 Acts', W / 2, 570, 14, C.muted, 'center');
  text(ctx, 'Defeat the boss of each act. Lose if your HP runs out. Win when the Cursed Spice King falls.', W / 2, 596, 14, C.muted, 'center');
}

function drawMap(ctx, run, zones, mouse) {
  // Parchment cartography ground: dark ink text (bgSea draws parchment for map).
  const INK = '#2b1d0e', INKSOFT = '#6b5a3a', GOLD = '#8a6a1a';
  text(ctx, `MAP — Act ${run.act} · ${ACTS[run.act - 1].name}`, W / 2, 92, 24, GOLD, 'center', 'bold');
  const legend = [['sword', 'Battle', '#8a3a2a'], ['skull', 'Elite', '#a83c22'], ['coin', 'Market', '#d99b26'], ['temple', 'Rest', '#2e7d6b'], ['star', 'Event', '#6b5a8a'], ['gem', 'Treasure', '#b8860b'], ['crown', 'Boss', '#5a1a1a']];
  legend.forEach(([ic, lb, col], i) => {
    ctx.beginPath(); ctx.arc(340 + i * 105 + 8, 122, 8, 0, Math.PI * 2);
    ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = 'rgba(43,29,14,0.6)'; ctx.lineWidth = 1.5; ctx.stroke();
    drawIcon(ctx, ic, 340 + i * 105 + 8, 122, 12, '#fff');
    text(ctx, lb, 340 + i * 105 + 18, 122, 13, INK, 'left');
  });
  text(ctx, 'Click a connected island with a gold ring to sail there.', W / 2, 778, 13, INKSOFT, 'center');
  const mapTop = 150, mapBottom = 740, mapLeft = 90, mapRight = 1190;
  const fy = (f) => mapBottom - (f / FLOORS_PER_ACT) * (mapBottom - mapTop);
  // deterministic per-node X jitter (±22px) so routes zig-zag naturally, not a rigid grid
  const jx = (n) => { const h = (n.floor * 31 + Math.round(n.x * 100) * 17) % 5; return (h - 2) * 0.035; }; // ±35px horizontal stagger per floor so routes zig-zag, not rigid columns
  // columns compressed into the center 50% of the map width (clear upward route angles)
  const fx = (n) => mapLeft + (0.15 + (n.x + jx(n)) * 0.7) * (mapRight - mapLeft); // wider spread (70%) so the 3 columns use the parchment instead of a tight central strip
  const icons = { battle: 'sword', elite: 'skull', rest: 'temple', shop: 'coin', event: 'star', treasure: 'gem', boss: 'crown' };
  // landmasses — 5 jagged islands with coastal outlines; labels sit in the outside
  // landmasses — ELONGATED irregular islands (wider than tall, blunt peninsulas,
  // multi-frequency coastline — NOT a radial starburst); names sit INSIDE the
  // island in a parchment pill (no leader lines crossing the node column)
  const jag = (cx, cy, rx, ry, seed, n = 24) => {
    const pts = [];
    let s = seed;
    const p1 = ((seed * 7) % 100) / 100 * Math.PI * 2, p2 = ((seed * 13) % 100) / 100 * Math.PI * 2;
    for (let i = 0; i < n; i++) {
      s = (s * 1103515245 + 12345) % 2147483648;
      const a = (i / n) * Math.PI * 2;
      // multi-frequency: 2 broad lobes + 3 gentle bumps + tiny noise — an
      // elongated, lumpy coastline, not uniform spikes
      const r = 0.82 + 0.14 * Math.sin(2 * a + p1) + 0.08 * Math.sin(3 * a + p2) + ((s % 100) / 100 - 0.5) * 0.1;
      pts.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]);
    }
    return pts;
  };
  const lands = [
    { name: 'SUMATRA', cx: 560, cy: 240, pts: jag(560, 240, 130, 70, 11) },
    { name: 'BANDA', cx: 850, cy: 270, pts: jag(850, 270, 150, 60, 23) }, // shifted right so the right-hand node lane anchors onto the island
    { name: 'MALACCA', cx: 620, cy: 440, pts: jag(620, 440, 140, 65, 37) },
    { name: 'TERNATE', cx: 850, cy: 560, pts: jag(850, 560, 150, 60, 51) }, // shifted right so the right-hand node lane anchors onto the island
    { name: 'JAVA', cx: 580, cy: 660, pts: jag(580, 660, 150, 60, 67) },
  ];
  ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (const L of lands) {
    // smooth organic coastline: quadratic curves through the edge midpoints
    ctx.beginPath();
    const P = L.pts, n = P.length;
    ctx.moveTo((P[0][0] + P[n - 1][0]) / 2, (P[0][1] + P[n - 1][1]) / 2);
    for (let i = 0; i < n; i++) {
      const mx = (P[i][0] + P[(i + 1) % n][0]) / 2, my = (P[i][1] + P[(i + 1) % n][1]) / 2;
      ctx.quadraticCurveTo(P[i][0], P[i][1], mx, my);
    }
    ctx.closePath();
    ctx.fillStyle = 'rgba(196,158,90,0.45)'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(120,85,30,0.7)'; ctx.stroke();
    // inner coastal ring (a contour line inside the island, scaled toward centroid)
    const cx0 = P.reduce((a, p) => a + p[0], 0) / n, cy0 = P.reduce((a, p) => a + p[1], 0) / n;
    ctx.beginPath();
    ctx.moveTo(cx0 + (P[0][0] - cx0) * 0.72, cy0 + (P[0][1] - cy0) * 0.72);
    for (let i = 1; i < n; i++) ctx.lineTo(cx0 + (P[i][0] - cx0) * 0.72, cy0 + (P[i][1] - cy0) * 0.72);
    ctx.closePath();
    ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(120,85,30,0.35)'; ctx.stroke();
    // 2 satellite islets off the coast
    for (const [ox, oy, orr] of [[-0.95, -0.85, 12], [0.9, 0.8, 10]]) {
      ctx.beginPath(); ctx.ellipse(L.cx + ox * 130, L.cy + oy * 70, orr, orr * 0.6, 0.4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(196,158,90,0.4)'; ctx.fill();
      ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(120,85,30,0.6)'; ctx.stroke();
    }
    // (region names are drawn AFTER the nodes, below, so a pill never sits
    // under a node — the pill covers any node beneath it and stays readable)
  }
  // edges — dotted nautical route lines (parchment: dark ink for locked, strong gold for open)
  ctx.lineWidth = 2;
  ctx.setLineDash([2, 7]); ctx.lineCap = 'round';
  for (const floor of run.map.floors) {
    for (const n of floor) {
      for (const nid of n.next) {
        const m = run.map.floors.flat().find((q) => q.id === nid);
        if (!m) continue;
        const avail = run.map.available.includes(n.id) || run.map.current === n.id;
        ctx.strokeStyle = avail ? 'rgba(160,110,20,0.95)' : 'rgba(90,60,20,0.45)';
        ctx.beginPath(); ctx.moveTo(fx(n), fy(n.floor)); ctx.lineTo(fx(m), fy(m.floor)); ctx.stroke();
      }
    }
  }
  ctx.setLineDash([]); ctx.lineCap = 'butt';
  // nodes
  for (const floor of run.map.floors) {
    for (const n of floor) {
      const x = fx(n), y = fy(n.floor);
      const isCurrent = run.map.current === n.id;
      const isAvail = run.map.available.includes(n.id);
      const r = n.type === 'boss' ? 22 : 17; // smaller badges so adjacent floors do not touch
      // node fill colour-coded by TYPE (red sword Battle, gold coin Market,
      // crimson-ring skull Elite, green camp Rest, purple star Event) so the
      // map reads as a route, not identical dark-brown circles
      const typeFill = { battle: '#8a3a2a', elite: '#a83c22', market: '#d99b26', rest: '#2e7d6b', event: '#6b5a8a', treasure: '#b8860b', boss: '#5a1a1a' }[n.type] || 'rgba(60,40,20,0.85)';
      // nautical stamp: outer thin ring + filled disc
      ctx.beginPath(); ctx.arc(x, y, r + 4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(60,40,20,0.25)'; ctx.fill();
      ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(90,60,20,0.6)'; ctx.stroke();
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = isCurrent ? C.gold : typeFill;
      ctx.fill();
      ctx.lineWidth = isCurrent || isAvail ? 4 : 2; ctx.strokeStyle = isCurrent ? '#ffffff' : isAvail ? '#d9a441' : 'rgba(255,255,255,0.5)'; ctx.stroke();
      drawIcon(ctx, icons[n.type], x, y + 1, n.type === 'boss' ? 26 : 20, '#fff');
      if (isCurrent) { drawIcon(ctx, 'boat', x - r - 22, y + 1, 22, '#fff'); }
      if (isAvail) {
        zones.push({ x: x - r, y: y - r, w: r * 2, h: r * 2, action: 'node', data: n.id });
        if (mouse && mouse.x > x - r && mouse.x < x + r && mouse.y > y - r && mouse.y < y + r) {
          ctx.beginPath(); ctx.arc(x, y, r + 6, 0, Math.PI * 2);
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
        }
      }
    }
  }
  // region names LAST, on top of the nodes — a parchment pill at the island
  // centre, so no node ever covers a letter (the pill covers any node beneath
  // it; the node is still clickable via its zone)
  ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (const L of lands) {
    const label = L.name.split('').join(' ');
    const tw = ctx.measureText(label).width;
    ctx.fillStyle = 'rgba(228,204,160,0.92)';
    ctx.beginPath(); ctx.roundRect(L.cx - tw / 2 - 10, L.cy - 13, tw + 20, 26, 8); ctx.fill();
    ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(120,85,30,0.6)'; ctx.stroke();
    ctx.fillStyle = 'rgba(90,60,20,0.9)';
    ctx.fillText(label, L.cx, L.cy);
  }
  drawLog(ctx, run);
}

function drawCombat(ctx, run, zones, mouse) {
  const c = run.combat;
  // musuh
  const alive = c.enemies.filter((e) => e.alive);
  const ew = 250, gap = 60; // scaled up ~20% and lowered ~50px to close the dead ocean band
  // the elite galleon is NOTICEABLY LARGER (1.35x) than the basic boat, so the
  // cover proves enemy variety at a glance instead of two same-size hulls
  const sizes = c.enemies.map((e) => e.id === 'raja-rempah' ? Math.round(ew * 1.45) : (e.id === 'kapten-perompak' || e.id === 'kapten-hitam') ? Math.round(ew * 1.35) : ew);
  const totalW = alive.reduce((a, e) => a + sizes[c.enemies.indexOf(e)], 0) + (alive.length - 1) * gap;
  let ex = (W - totalW) / 2;
  c.enemies.forEach((e, i) => {
    if (!e.alive) return;
    const es = sizes[i];
    // keep every hull bottom on the same water line (hull bottom ≈ y + 0.42*size);
    // waterline lowered 40px so the tall galleon flag clears the top HUD
    const ey = 240 + (ew - es) * 0.42;
    drawEnemy(ctx, e, ex, ey, es, run);
    zones.push({ x: ex, y: 150, w: es, h: es + 100, action: 'target', data: i });
    if (c.target === i) {
      ctx.beginPath(); ctx.arc(ex + es / 2, ey - 14, 10, 0, Math.PI * 2);
      ctx.fillStyle = C.red; ctx.fill();
      text(ctx, '▼', ex + es / 2, ey - 14, 12, '#fff', 'center');
    }
    ex += es + gap;
  });
  text(ctx, `Turn ${c.turn} · ${c.kind === 'boss' ? 'BOSS' : c.kind === 'elite' ? 'ELITE' : 'BATTLE'} · Floor ${run.floor + 1}/13`, W - 40, 92, 18, C.gold, 'right', 'bold');
  panel(ctx, W - 390, 108, 350, 34, 'rgba(4,26,36,0.9)', C.gold);
  drawIcon(ctx, 'wind', W - 366, 125, 18, '#7fd4c1');
  text(ctx, c.monsoon === 'headwind' ? 'MONSOON HEADWIND +4 BLK · NEXT TAILWIND' : 'MONSOON TAILWIND DRAW+1 · NEXT HEADWIND', W - 350, 126, 13, '#ffe9a8', 'left', 'bold');
  ctx.strokeStyle = c.monsoon === 'headwind' ? 'rgba(127,212,255,0.55)' : 'rgba(255,213,79,0.28)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = 0; i < 7; i++) { const wy = 150 + i * 38; ctx.beginPath(); ctx.moveTo(330 + (i % 3) * 90, wy); ctx.quadraticCurveTo(620, wy - 18, 900 - (i % 2) * 120, wy + 4); ctx.stroke(); }
  // floating combat popups (damage / plunder numbers over the target)
  if (run.floaters) {
    for (const f of run.floaters) {
      // impact burst — a high-contrast starburst at the hit point so the
      // combat VFX pops at thumbnail size (not a thin arc lost on the sail)
      ctx.strokeStyle = 'rgba(255,213,79,0.95)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        ctx.beginPath();
        ctx.moveTo(f.x + Math.cos(a) * 18, f.y + 30 + Math.sin(a) * 18);
        ctx.lineTo(f.x + Math.cos(a) * 34, f.y + 30 + Math.sin(a) * 34);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.beginPath(); ctx.arc(f.x, f.y + 30, 10, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#2b1d0e'; ctx.lineWidth = 2; ctx.stroke();
      // slash arc — a curved gold slash over the target
      ctx.strokeStyle = 'rgba(255,213,79,0.9)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(f.x, f.y + 30, 46, Math.PI * 1.15, Math.PI * 1.65); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(f.x, f.y + 30, 38, Math.PI * 1.2, Math.PI * 1.6); ctx.stroke();
      ctx.font = 'bold 17px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const fw = ctx.measureText(f.text).width + 24;
      ctx.fillStyle = 'rgba(4,26,36,0.88)'; ctx.beginPath(); ctx.roundRect(f.x - fw / 2, f.y - 15, fw, 30, 15); ctx.fill();
      ctx.strokeStyle = 'rgba(217,164,65,0.9)'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,0.8)';
      ctx.strokeText(f.text, f.x, f.y);
      ctx.fillStyle = f.color || '#ffd54f';
      ctx.fillText(f.text, f.x, f.y);
    }
  }
  // kapal pemain (Pinisi) — avatar pemain di kiri, menghadap musuh
  drawWake(ctx, 170, 418, 180);
  drawShip(ctx, 170, 348, 170, '#6b4423', '#ffe9a8', 'compass', '#1f6f8b', false, true); // Pinisi: distinct silhouette (prow + stern cabin + bowsprit)
  text(ctx, 'PINISI', 170, 438, 13, C.gold, 'center', 'bold');
  hpBar(ctx, 90, 452, 160, 18, run.hp, run.maxHp);
  // status pemain (tanpa HP bar duplikat — HP sudah di HUD atas + di bawah kapal)
  // panel kapten — centred directly under the Pinisi's HP bar (ship centre x=170)
  panel(ctx, 30, 470, 280, 44, C.panel, C.gold);
  text(ctx, 'CAPTAIN', 44, 492, 11, C.gold, 'left', 'bold');
  statusLine(ctx, 118, 492, [
    { icon: 'shield', val: c.block, color: '#7fb3d5' }, { icon: 'burst', val: c.str, color: '#ffd54f' },
    { icon: 'heart', val: c.vuln, color: '#e05252' }, { icon: 'wind', val: c.weak, color: '#b9c9c4' }, { icon: 'skull', val: c.poison, color: '#7ee787' },
  ]);
  text(ctx, `Draw ${c.drawPile.length} · Discard ${c.discardPile.length}`, 296, 492, 12, C.muted, 'right');
  // CARGO bar — active relic + provisions slots beneath the CAPTAIN panel, so
  // the area around the Pinisi shows live buffs/consumables, not bare ocean
  panel(ctx, 30, 522, 280, 30, 'rgba(4,26,36,0.7)', 'rgba(217,164,65,0.4)');
  text(ctx, 'CARGO', 44, 537, 10, C.gold, 'left', 'bold');
  run.relics.slice(0, 3).forEach((id, i) => {
    const r = relicById(id);
    ctx.beginPath(); ctx.arc(118 + i * 32, 537, 11, 0, Math.PI * 2);
    ctx.fillStyle = '#8a6d2f'; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = '#d9a441'; ctx.stroke();
    drawIcon(ctx, r.icon, 118 + i * 32, 537, 13, '#d9a441');
  });
  text(ctx, `Provisions ×${run.provisions || 0}`, 222, 537, 11, (run.provisions || 0) > 0 ? '#ffe9a8' : C.muted, 'left');
  if ((run.provisions || 0) > 0) zones.push({ x: 206, y: 522, w: 104, h: 30, action: 'provision', data: null });
  // Plunder badge — Ducats looted in this combat (visible proof of the mechanic)
  if ((run.combatGold || 0) > 0) {
    panel(ctx, 16, 165, 230, 34, 'rgba(4,26,36,0.9)', C.gold);
    drawIcon(ctx, 'coin', 36, 182, 16, C.gold);
    text(ctx, `PLUNDERED +${run.combatGold} DUCATS`, 50, 182, 13, C.gold, 'left', 'bold');
  }
  // energi
  ctx.beginPath(); ctx.arc(1080, 505, 40, 0, Math.PI * 2);
  ctx.fillStyle = '#1b4f72'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = C.gold; ctx.stroke();
  drawIcon(ctx, 'wind', 1080, 490, 22, '#fff');
  text(ctx, `${c.energy}/${c.maxEnergy}`, 1080, 520, 18, '#fff', 'center', 'bold');
  text(ctx, 'WIND', 1080, 552, 11, C.gold, 'center', 'bold');
  button(ctx, zones, 1140, 480, 120, 54, 'End Turn', 'endturn', null, { fill: C.red, size: 15 });
  // tangan (fanned: slight tilt + arc, hovered card lifted)
  const cw = 150, ch = 205, cy = 566;
  const n = c.hand.length;
  const total = n * cw + (n - 1) * 12;
  let cx = (W - total) / 2;
  const mid = (n - 1) / 2;
  c.hand.forEach((card, i) => {
    const hover = mouse && mouse.x > cx && mouse.x < cx + cw && mouse.y > cy - 14 && mouse.y < cy + ch;
    const afford = cardById(card.id).cost <= c.energy;
    const ang = (i - mid) * 0.05; // ~2.9 deg per step
    const arcY = Math.abs(i - mid) * 3;
    if (!afford) { ctx.globalAlpha = 0.55; }
    ctx.save();
    ctx.translate(cx + cw / 2, cy + ch + arcY);
    ctx.rotate(ang);
    drawCard(ctx, card, -cw / 2, -ch, cw, ch, { hover });
    ctx.restore();
    ctx.globalAlpha = 1;
    zones.push({ x: cx, y: cy - 14, w: cw, h: ch + 14, action: 'card', data: i });
    cx += cw + 12;
  });
  if (c.hand.length === 0) text(ctx, 'Empty hand — end your turn.', W / 2, 660, 16, C.muted, 'center');
  // visual Draw/Discard piles as angled card-back stacks (bottom corners)
  const drawN = c.drawPile.length, discN = c.discardPile.length;
  for (let i = 0; i < Math.min(3, Math.max(1, drawN)); i++) {
    ctx.save(); ctx.translate(52 + i * 3, 756 + i * 2); ctx.rotate(-0.1);
    ctx.fillStyle = '#2b1d0e'; ctx.fillRect(-11, -16, 22, 32);
    ctx.strokeStyle = '#d9a441'; ctx.lineWidth = 2; ctx.strokeRect(-11, -16, 22, 32);
    ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.strokeStyle = '#d9a441'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.restore();
  }
  text(ctx, `DRAW ${drawN}`, 52, 782, 11, C.gold, 'center', 'bold');
  for (let i = 0; i < Math.min(3, Math.max(1, discN)); i++) {
    ctx.save(); ctx.translate(1228 + i * 3, 756 + i * 2); ctx.rotate(0.1);
    ctx.fillStyle = '#5a3a1a'; ctx.fillRect(-11, -16, 22, 32);
    ctx.strokeStyle = '#8a6a35'; ctx.lineWidth = 2; ctx.strokeRect(-11, -16, 22, 32);
    ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.strokeStyle = '#8a6a35'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.restore();
  }
  text(ctx, `DISCARD ${discN}`, 1228, 782, 11, C.gold, 'center', 'bold');
  drawLog(ctx, run);
}

function drawReward(ctx, run, zones, mouse) {
  const r = run.reward;
  // a sinking enemy hull + treasure chest in the background, so the victory
  // screen is a place, not three cards floating in empty ocean
  ctx.save(); ctx.globalAlpha = 0.5;
  ctx.translate(1050, 640); ctx.rotate(0.35);
  ctx.fillStyle = '#3a2415';
  ctx.beginPath(); ctx.moveTo(-90, 0); ctx.lineTo(90, 0); ctx.lineTo(60, 45); ctx.lineTo(-60, 45); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#2b1d0e'; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(-30, -70); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-28, -68); ctx.lineTo(-28, 0); ctx.lineTo(20, 0); ctx.closePath();
  ctx.fillStyle = '#8a6a4a'; ctx.fill(); ctx.stroke();
  ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.85;
  // treasure chest with wood banding, rivets and gold spillover (not a flat box)
  ctx.fillStyle = '#6b4423'; ctx.fillRect(150, 690, 90, 55);
  ctx.strokeStyle = '#2b1d0e'; ctx.lineWidth = 3; ctx.strokeRect(150, 690, 90, 55);
  ctx.fillStyle = '#4a2c14'; ctx.fillRect(150, 690, 90, 12); // lid band
  ctx.fillStyle = '#d9a441'; ctx.fillRect(150, 712, 90, 8); // brass strap
  ctx.beginPath(); ctx.arc(195, 712, 10, 0, Math.PI * 2); ctx.fillStyle = '#ffd54f'; ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ffd54f'; // rivets
  for (const [rx, ry] of [[158, 698], [232, 698], [158, 737], [232, 737]]) { ctx.beginPath(); ctx.arc(rx, ry, 3, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#ffd54f'; // gold spillover
  for (const [gx, gy, gr] of [[160, 748, 5], [175, 750, 4], [220, 748, 5], [232, 750, 4]]) { ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
  text(ctx, 'VICTORY!', W / 2, 100, 34, C.gold, 'center', 'bold');
  text(ctx, r.kind === 'boss' ? 'Boss down! Pick 1 card, then sail to the next act.' : r.kind === 'elite' ? 'Elite down! Pick 1 card + 1 relic.' : 'Pick 1 card for your deck.', W / 2, 138, 16, C.white, 'center');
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
    // tarnished-brass bezel around the claimed relic icon (matches the shop relics)
    ctx.beginPath(); ctx.arc(W / 2 - 200, 500, 24, 0, Math.PI * 2);
    ctx.fillStyle = '#3a2a12'; ctx.fill();
    ctx.strokeStyle = '#d9a441'; ctx.lineWidth = 3; ctx.stroke();
    ctx.beginPath(); ctx.arc(W / 2 - 200, 500, 18, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(217,164,65,0.5)'; ctx.lineWidth = 1.5; ctx.stroke();
    drawIcon(ctx, r.relic.icon, W / 2 - 200, 500, 18, C.gold);
    text(ctx, `RELIC CLAIMED ✓ ${r.relic.name}`, W / 2, 500, 18, C.gold, 'center', 'bold');
    text(ctx, r.relic.text, W / 2, 530, 14, C.white, 'center');
  }
  button(ctx, zones, W / 2 - 90, 600, 180, 48, 'Skip', 'skipreward', null, { size: 16 });
  drawLog(ctx, run);
}

function drawShop(ctx, run, zones, mouse) {
  const s = run.shop;
  text(ctx, 'SPICE MARKET — Trading Port', W / 2, 96, 26, C.gold, 'center', 'bold');
  drawIcon(ctx, 'coin', W / 2 - 70, 128, 16, C.gold);
  text(ctx, `Your Ducats: ${run.gold}`, W / 2, 128, 16, C.white, 'center');
  const cw = 150, ch = 205;
  let cx = (W - (5 * cw + 4 * 16)) / 2;
  s.cards.forEach((card, i) => {
    const sold = s.bought.has(`c${i}`);
    const hover = mouse && mouse.x > cx && mouse.x < cx + cw && mouse.y > 160 && mouse.y < 160 + ch;
    if (sold) ctx.globalAlpha = 0.35;
    drawCard(ctx, { id: card.id, up: false }, cx, 160, cw, ch, { hover, price: card.price });
    ctx.globalAlpha = 1;
    if (!sold) zones.push({ x: cx, y: 160, w: cw, h: ch + 26, action: 'buycard', data: i });
    else text(ctx, 'SOLD', cx + cw / 2, 270, 16, C.red, 'center', 'bold');
    cx += cw + 16;
  });
  text(ctx, 'RELICS', 60, 440, 18, C.gold, 'left', 'bold');
  s.relics.forEach((r, i) => {
    const sold = s.bought.has(`r${i}`);
    const x = 60 + i * 560;
    panel(ctx, x, 462, 540, 84, C.panel, sold ? '#555' : C.gold);
    // tarnished-brass bezel around the relic icon (same as the top-bar relic row)
    ctx.beginPath(); ctx.arc(x + 40, 504, 26, 0, Math.PI * 2);
    ctx.fillStyle = '#8a6d2f'; ctx.fill();
    ctx.beginPath(); ctx.arc(x + 40, 504, 21, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(20,30,25,0.9)'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = '#d9a441'; ctx.stroke();
    drawIcon(ctx, r.icon, x + 40, 505, 28, sold ? '#888' : '#d9a441');
    text(ctx, r.name, x + 80, 490, 17, sold ? '#888' : '#fff', 'left', 'bold');
    text(ctx, r.text, x + 80, 516, 13, C.muted, 'left');
    if (!sold) {
      button(ctx, zones, x + 420, 486, 110, 36, `${r.price} Ducats`, 'buyrelic', i, { size: 14 });
    } else text(ctx, 'SOLD', x + 470, 504, 14, C.red, 'center', 'bold');
  });
  panel(ctx, 60, 570, 540, 84, C.panel, C.gold);
  text(ctx, 'Remove 1 card from your deck', 80, 596, 17, '#fff', 'left', 'bold');
  text(ctx, 'Pick a card in the deck view (Deck button above).', 80, 622, 13, C.muted, 'left');
  button(ctx, zones, 480, 594, 110, 36, `${s.removePrice} Ducats`, 'removecard', null, { size: 14 });
  button(ctx, zones, W - 220, 690, 160, 48, 'Continue', 'leaveshop', null, { fill: C.red, size: 16 });
  drawLog(ctx, run);
}

function drawRest(ctx, run, zones) {
  text(ctx, 'HARBOR — Rest a While', W / 2, 100, 28, C.gold, 'center', 'bold');
  text(ctx, `HP: ${run.hp} / ${run.maxHp}`, W / 2, 136, 16, C.white, 'center');
  const used = run.rest.used;
  panel(ctx, 180, 180, 400, 220, C.panel, used ? '#555' : C.gold);
  drawIcon(ctx, 'moon', 380, 250, 56, '#f3e2c0');
  text(ctx, 'Sound Sleep', 380, 310, 20, '#fff', 'center', 'bold');
  text(ctx, `Restore ${Math.floor(run.maxHp * 0.3)} HP.`, 380, 340, 14, C.muted, 'center');
  if (!used) button(ctx, zones, 280, 360, 200, 44, 'Rest', 'restheal', null);
  panel(ctx, 700, 180, 400, 220, C.panel, used ? '#555' : C.gold);
  drawIcon(ctx, 'hammer', 900, 250, 56, '#f3e2c0');
  text(ctx, 'Forge Card', 900, 310, 20, '#fff', 'center', 'bold');
  text(ctx, 'Upgrade 1 card (click a card in your deck).', 900, 340, 14, C.muted, 'center');
  if (!used) button(ctx, zones, 800, 360, 200, 44, 'Choose Card', 'restupgrade', null);
  if (used) text(ctx, 'You have used your rest.', W / 2, 440, 15, C.muted, 'center');
  button(ctx, zones, W / 2 - 90, 500, 180, 48, 'Continue', 'leaverest', null, { fill: C.red, size: 16 });
  drawLog(ctx, run);
}

function drawEvent(ctx, run, zones) {
  const ev = run.event.def;
  // moonlit island vignette behind the choice panel: palms, shrine rocks, surf
  ctx.fillStyle = 'rgba(6,20,30,0.72)';
  ctx.beginPath(); ctx.ellipse(180, 650, 230, 58, 0, Math.PI, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(1100, 660, 250, 64, 0, Math.PI, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,220,150,0.22)'; ctx.lineWidth = 2;
  for (const y of [668, 694, 720]) { ctx.beginPath(); ctx.moveTo(40, y); ctx.quadraticCurveTo(360, y - 18, 700, y); ctx.quadraticCurveTo(980, y + 16, 1240, y - 8); ctx.stroke(); }
  for (const [px, flip] of [[130, 1], [1150, -1]]) {
    ctx.strokeStyle = '#1d2b1e'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(px, 650); ctx.quadraticCurveTo(px + 22 * flip, 540, px + 48 * flip, 455); ctx.stroke();
    ctx.lineWidth = 5;
    for (const a of [-0.9, -0.45, 0, 0.45, 0.9]) {
      ctx.beginPath(); ctx.moveTo(px + 48 * flip, 455);
      ctx.quadraticCurveTo(px + (48 + 70 * Math.cos(a)) * flip, 420 + 38 * Math.sin(a), px + (48 + 118 * Math.cos(a)) * flip, 462 + 58 * Math.sin(a)); ctx.stroke();
    }
  }
  ctx.beginPath(); ctx.arc(1080, 128, 34, 0, Math.PI * 2); ctx.fillStyle = 'rgba(243,226,192,0.9)'; ctx.fill();
  ctx.beginPath(); ctx.arc(1064, 118, 30, 0, Math.PI * 2); ctx.fillStyle = '#123a52'; ctx.fill();
  panel(ctx, W / 2 - 360, 150, 720, 300, C.panel, C.gold);
  drawIcon(ctx, ev.icon, W / 2 - 200, 200, 26, C.gold);
  text(ctx, ev.title, W / 2, 200, 26, C.gold, 'center', 'bold');
  wrapText(ctx, ev.text, W / 2 - 300, 250, 600, 17, C.white, 26);
  ctx.save(); ctx.globalAlpha = 0.16; drawIcon(ctx, ev.icon, W / 2, 292, 54, C.gold); ctx.restore();
  ev.options.forEach((opt, i) => {
    const disabled = opt.need && opt.need.gold && run.gold < opt.need.gold;
    button(ctx, zones, W / 2 - 300, 320 + i * 56, 600, 44, opt.label + (disabled ? ' (not enough Ducats)' : ''), 'event', i, { fill: disabled ? '#444' : '#1b4f72', size: 15 });
  });
  drawLog(ctx, run);
}

function drawDeckOverlay(ctx, run, zones, mouse, mode) {
  ctx.fillStyle = 'rgba(2,12,18,0.88)'; ctx.fillRect(0, 0, W, H);
  text(ctx, mode === 'upgrade' ? 'Choose a card to upgrade' : mode === 'remove' ? 'Choose a card to remove' : `DECK — ${run.deck.length} cards`, W / 2, 50, 26, C.gold, 'center', 'bold');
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
  button(ctx, zones, W / 2 - 80, 730, 160, 44, 'Close', 'closedeck', null, { fill: C.red, size: 15 });
}

function drawEnd(ctx, run, zones, win) {
  panel(ctx, W / 2 - 340, 170, 680, 400, C.panel, C.gold);
  text(ctx, win ? 'VICTORY!' : 'RUN OVER', W / 2, 230, 40, win ? C.gold : C.hp, 'center', 'bold');
  text(ctx, win ? 'The Cursed Spice King has fallen. The spice route is yours!' : 'Your ship sank in the middle of the ocean. Try again, captain.', W / 2, 280, 16, C.white, 'center');
  const s = run.stats;
  const rows = [
    ['Act reached', `${run.act} / 3`], ['Rooms cleared', `${s.rooms}`],
    ['Combat turns', `${s.turns}`], ['Cards played', `${s.cardsPlayed}`],
    ['Damage dealt', `${s.damageDealt}`], ['Enemies defeated', `${s.kills}`],
    ['Ducats earned', `${s.goldEarned}`], ['Cards in deck', `${run.deck.length}`],
    ['Relics collected', `${run.relics.length}`],
  ];
  rows.forEach(([k, v], i) => {
    text(ctx, k, W / 2 - 260, 320 + i * 26, 15, C.muted, 'left');
    text(ctx, v, W / 2 + 260, 320 + i * 26, 15, '#fff', 'right', 'bold');
  });
  button(ctx, zones, W / 2 - 130, 500, 260, 52, 'NEW RUN', 'restart', null, { fill: C.red, size: 17 });
}

// Ornamental 16th-century cartographic border frame: a double-line brass
// border with degree ticks and corner compass brackets, drawn on every
// screen so the composition fills the frame like a tabletop board game.
function drawBorder(ctx) {
  const m = 10, m2 = 16;
  ctx.strokeStyle = 'rgba(217,164,65,0.55)'; ctx.lineWidth = 2;
  ctx.strokeRect(m, m, W - 2 * m, H - 2 * m);
  ctx.strokeStyle = 'rgba(217,164,65,0.3)'; ctx.lineWidth = 1;
  ctx.strokeRect(m2, m2, W - 2 * m2, H - 2 * m2);
  // degree ticks along the outer border
  ctx.strokeStyle = 'rgba(217,164,65,0.45)'; ctx.lineWidth = 1.5;
  for (let x = m + 30; x < W - m; x += 30) {
    ctx.beginPath(); ctx.moveTo(x, m); ctx.lineTo(x, m + 5); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, H - m); ctx.lineTo(x, H - m - 5); ctx.stroke();
  }
  for (let y = m + 30; y < H - m; y += 30) {
    ctx.beginPath(); ctx.moveTo(m, y); ctx.lineTo(m + 5, y); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W - m, y); ctx.lineTo(W - m - 5, y); ctx.stroke();
  }
  // corner compass brackets (small 4-point stars)
  const corners = [[m, m], [W - m, m], [m, H - m], [W - m, H - m]];
  for (const [cx, cy] of corners) {
    ctx.strokeStyle = 'rgba(217,164,65,0.7)'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 12); ctx.lineTo(cx, cy + 12);
    ctx.moveTo(cx - 12, cy); ctx.lineTo(cx + 12, cy);
    ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2); ctx.stroke();
  }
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
  // woodblock grain + vignette: flat vector becomes printed maritime chart
  ctx.fillStyle = 'rgba(255,240,200,0.05)';
  for (let i = 0; i < 900; i++) { const gx = (i * 613) % W, gy = (i * 389) % H; ctx.fillRect(gx, gy, 2, 1); }
  const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.85);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.28)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  drawBorder(ctx);
}
