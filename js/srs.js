// Verteilte Wiederholung nach FSRS-4.5 (Free Spaced Repetition Scheduler, open source)
// Standardgewichte aus FSRS-4.5. Bewertung: 1 = nochmal, 2 = schwer, 3 = gut, 4 = leicht.
const W = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
const DECAY = -0.5, FACTOR = 19 / 81, RETENTION = 0.9, MAX_DAYS = 21;

const clampD = d => Math.min(10, Math.max(1, d));
const d0 = g => clampD(W[4] - (g - 3) * W[5]);
const retr = (t, s) => Math.pow(1 + FACTOR * t / s, DECAY);
const interval = s => Math.max(1, Math.min(MAX_DAYS, Math.round(s / FACTOR * (Math.pow(RETENTION, 1 / DECAY) - 1))));

export function today() {
  const n = new Date();
  return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
}
export function addDays(iso, n) {
  const [y, m, d] = iso.split('-').map(Number);
  const x = new Date(y, m - 1, d + n);
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
}
export function daysBetween(a, b) {
  const [y1, m1, d1] = a.split('-').map(Number), [y2, m2, d2] = b.split('-').map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 864e5);
}

// Gibt den neuen Zustand einer Karte zurück
export function review(card, g, now = today()) {
  if (!card || !card.reps) {
    const s = W[g - 1];
    return { s, d: d0(g), reps: 1, lapses: g === 1 ? 1 : 0, last: now, due: g === 1 ? now : addDays(now, interval(s)) };
  }
  const t = Math.max(0, daysBetween(card.last, now));
  const r = retr(t, card.s);
  const dNew = clampD(W[7] * d0(3) + (1 - W[7]) * (card.d - W[6] * (g - 3)));
  let s;
  if (g === 1) {
    s = W[11] * Math.pow(card.d, -W[12]) * (Math.pow(card.s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r));
  } else {
    const hard = g === 2 ? W[15] : 1, easy = g === 4 ? W[16] : 1;
    s = card.s * (Math.exp(W[8]) * (11 - card.d) * Math.pow(card.s, -W[9]) * (Math.exp(W[10] * (1 - r)) - 1) * hard * easy + 1);
  }
  s = Math.max(0.1, s);
  return { s, d: dNew, reps: card.reps + 1, lapses: card.lapses + (g === 1 ? 1 : 0), last: now, due: g === 1 ? now : addDays(now, interval(s)) };
}

export const isDue = (c, now = today()) => c && c.due <= now;
