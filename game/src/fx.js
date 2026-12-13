// Juice layer: floating damage numbers, ember sparks, screen shake.
// Drawn on a transparent canvas above the stage; purely cosmetic.
const parts = [];
let shakeT = 0; let shakeMag = 0;
let canvas = null; let g = null;
export function initFx(cv) { canvas = cv; g = cv.getContext('2d'); }
export function shake(mag, ms) { shakeMag = Math.max(shakeMag, mag); shakeT = Math.max(shakeT, ms); }
export function burst(x, y, color, n = 14, speed = 3) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2; const v = (0.5 + Math.random()) * speed;
    parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1, life: 500 + Math.random() * 400,
      t: 0, size: 2 + Math.random() * 3.5, color });
  }
}
export function floatText(x, y, text, color = '#ffd24d', size = 30) {
  parts.push({ x, y, vx: 0, vy: -0.9, life: 950, t: 0, size, color, text });
}
export function emberDrift() {
  parts.push({ x: Math.random() * 1280, y: 730, vx: (Math.random() - 0.5) * 0.4, vy: -0.5 - Math.random() * 0.7,
    life: 2600 + Math.random() * 2000, t: 0, size: 1.5 + Math.random() * 2.5,
    color: Math.random() < 0.5 ? '#ff8a2a' : '#ffd24d' });
}
let last = 0;
export function tickFx(now) {
  if (!g || !canvas) return;
  const dt = Math.min(50, now - (last || now)); last = now;
  g.clearRect(0, 0, 1280, 720);
  if (shakeT > 0) {
    shakeT -= dt;
    const dx = (Math.random() - 0.5) * shakeMag; const dy = (Math.random() - 0.5) * shakeMag;
    canvas.style.transform = `translate(${dx}px, ${dy}px)`;
    if (shakeT <= 0) { canvas.style.transform = ''; shakeMag = 0; }
  }
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i]; p.t += dt;
    if (p.t >= p.life) { parts.splice(i, 1); continue; }
    p.x += p.vx * (dt / 16); p.y += p.vy * (dt / 16);
    const a = 1 - p.t / p.life;
    if (p.text) {
      g.globalAlpha = a; g.font = `900 ${p.size}px "Segoe UI", sans-serif`;
      g.textAlign = 'center'; g.lineWidth = 4; g.strokeStyle = 'rgba(0,0,0,.85)';
      g.strokeText(p.text, p.x, p.y); g.fillStyle = p.color; g.fillText(p.text, p.x, p.y);
      g.globalAlpha = 1;
    } else {
      g.globalAlpha = a * 0.9; g.fillStyle = p.color;
      g.beginPath(); g.arc(p.x, p.y, p.size, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1;
    }
  }
}
