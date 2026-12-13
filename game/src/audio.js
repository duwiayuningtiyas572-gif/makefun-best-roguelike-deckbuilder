// Synthesised sound: no audio files, everything is WebAudio oscillators.
// Small, punchy cues for play, hit, kindle, echo, coin, victory and defeat.
let ctx = null;
let muted = false;
export function setMuted(m) { muted = m; }
export function isMuted() { return muted; }
function ac() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, dur, type, vol, when = 0, slideTo = 0) {
  if (muted) return;
  const c = ac(); if (!c) return;
  const t0 = c.currentTime + when;
  const o = c.createOscillator(); const g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(vol, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(c.destination);
  o.start(t0); o.stop(t0 + dur + 0.02);
}
export const sfx = {
  play() { tone(520, 0.09, 'triangle', 0.16); tone(780, 0.07, 'sine', 0.1, 0.03); },
  hit() { tone(180, 0.14, 'sawtooth', 0.2, 0, 70); tone(90, 0.1, 'square', 0.12); },
  block() { tone(300, 0.08, 'sine', 0.14); },
  kindle() { tone(660, 0.08, 'sine', 0.12); tone(990, 0.1, 'sine', 0.1, 0.05); },
  echo() { tone(880, 0.12, 'triangle', 0.18); tone(1320, 0.16, 'triangle', 0.14, 0.07); tone(1760, 0.2, 'sine', 0.1, 0.14); },
  coin() { tone(1250, 0.07, 'square', 0.08); tone(1560, 0.12, 'square', 0.08, 0.06); },
  draw() { tone(440, 0.06, 'sine', 0.09); },
  heal() { tone(523, 0.12, 'sine', 0.12); tone(659, 0.12, 'sine', 0.12, 0.09); tone(784, 0.2, 'sine', 0.12, 0.18); },
  victory() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.22, 'triangle', 0.16, i * 0.13)); },
  defeat() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.3, 'sawtooth', 0.1, i * 0.16)); },
  boss() { tone(65, 0.5, 'sawtooth', 0.2, 0, 40); tone(98, 0.5, 'sawtooth', 0.14, 0.1, 55); },
};
