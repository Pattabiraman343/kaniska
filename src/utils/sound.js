import musicUrl from '../assets/sounds/music.mp3?inline';
import shutterUrl from '../assets/sounds/shutter.wav?inline';

// Browsers only allow audio after a tap, so everything starts from a button press.
let enabled = true;
let started = false;
let music;
let ctx;

const audioContext = () => {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx ||= new AC();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
};

export function startAudio() {
  started = true;
  audioContext();
  if (!music) {
    music = new Audio(musicUrl);
    music.loop = true;
    music.volume = 0.35;
  }
  if (enabled && !document.hidden) music.play().catch(() => {});
}

export function setSoundEnabled(on) {
  enabled = on;
  if (!on) music?.pause();
  else startAudio();
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) music?.pause();
  else if (enabled && started) music?.play().catch(() => {});
});

function tone(freq, delay = 0, length = 0.25, volume = 0.12) {
  if (!enabled) return;
  const ac = audioContext();
  if (!ac) return;
  const t = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(volume, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + length);
  osc.connect(gain).connect(ac.destination);
  osc.start(t);
  osc.stop(t + length);
}

export const sfx = {
  tap: () => tone(660, 0, 0.12),
  grumpy: () => [330, 262, 196].forEach((f, i) => tone(f, i * 0.13, 0.22, 0.18)),
  chime: () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, i * 0.09, 0.5)),
  tick: () => tone(880, 0, 0.18, 0.18),
  shutter: () => {
    if (!enabled) return;
    const a = new Audio(shutterUrl);
    a.play().catch(() => {});
  },
};
