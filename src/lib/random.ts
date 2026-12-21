// Zufall: Mischen und gewichtete Auswahl.

export function shuffle<T>(list: readonly T[], random = Math.random): T[] {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Wählt n Elemente ohne Wiederholung. Höheres Gewicht = wird öfter gewählt. */
export function pickWeighted<T>(list: readonly T[], n: number, weight: (item: T) => number, random = Math.random): T[] {
  const pool = list.map((item) => ({ item, w: Math.max(0.0001, weight(item)) }));
  const out: T[] = [];
  while (out.length < n && pool.length) {
    let r = random() * pool.reduce((sum, p) => sum + p.w, 0);
    let i = 0;
    for (; i < pool.length - 1; i++) {
      r -= pool[i].w;
      if (r <= 0) break;
    }
    out.push(pool.splice(i, 1)[0].item);
  }
  return out;
}
