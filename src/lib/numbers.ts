// Zahlen im deutschen Format anzeigen und eingeben.

export const formatNumber = (n: number, maxDecimals = 2) =>
  n.toLocaleString('de-DE', { maximumFractionDigits: maxDecimals });

/** Minuten als Stunden, kurz: "3,5" oder "12". */
export const formatHours = (minutes: number) => {
  const h = minutes / 60;
  return h < 10 ? formatNumber(h, 1) : String(Math.round(h));
};

/**
 * Liest eine Zahl so, wie Menschen sie eintippen:
 * "1.500" (Tausenderpunkt), "1,5" (Dezimalkomma), "1.5" (Dezimalpunkt), "7,5 %" oder "1.040 €".
 * Gibt null zurück, wenn keine Zahl erkennbar ist.
 */
export function parseNumber(input: string): number | null {
  let s = input.replace(/[\s€%]/g, '');
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  else if (/^-?[1-9]\d{0,2}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
  // genau eine Zahl: parseFloat würde aus "1.2.3" sonst still 1,2 machen
  if (!/^-?(\d+(\.\d*)?|\.\d+)$/.test(s)) return null;
  const value = Number.parseFloat(s);
  return Number.isFinite(value) ? value : null;
}
