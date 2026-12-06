import { settingsStore } from '../hooks/useSettings';
// Efek suara disintesis dengan WebAudio, jadi tidak butuh file audio.
let ctx, musicTimer;
const ac = () => { try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); return ctx; } catch { return null; } };
function tone(f, t0, dur, type = 'sine', vol = 0.08) {
  const c = ac(); if (!c) return;
  const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + t0;
  o.type = type; o.frequency.setValueAtTime(f, t);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
}
const SFX = {
  click: () => tone(660, 0, 0.08, 'triangle'),
  door: () => { tone(110, 0, 0.5, 'sawtooth', 0.05); tone(165, 0.1, 0.5, 'triangle', 0.05); },
  coin: () => { tone(988, 0, 0.1, 'square', 0.04); tone(1319, 0.09, 0.25, 'square', 0.04); },
  gem: () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, i * 0.09, 0.3, 'sine', 0.07)),
  empty: () => { tone(220, 0, 0.3, 'sine'); tone(147, 0.2, 0.4, 'sine'); },
  win: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.12, 0.4, 'triangle', 0.08))
};
export const play = (name) => { if (settingsStore.get().sfx && SFX[name]) SFX[name](); };
const NOTES = [220, 261.6, 329.6, 392, 440, 392, 329.6, 261.6];
export function setMusic(on) {
  clearInterval(musicTimer); musicTimer = null;
  if (!on) return;
  let i = 0;
  musicTimer = setInterval(() => { tone(NOTES[i % NOTES.length], 0, 1.1, 'triangle', 0.035); if (i % 4 === 0) tone(NOTES[i % NOTES.length] / 2, 0, 2, 'sine', 0.03); i++; }, 650);
}
