// Rechner: Übertragungszeit = Datenmenge in Bit ÷ Datenrate in Bit/s
import { useState } from 'react';
import { formatNumber as de } from '@/lib/numbers';
import { NumberField } from './Field';

const SIZE = [
  { label: 'MB', f: 1e6 },
  { label: 'GB', f: 1e9 },
  { label: 'MiB', f: 1048576 },
  { label: 'GiB', f: 1073741824 },
];
const RATE = [
  { label: 'Mbit/s', f: 1e6 },
  { label: 'Gbit/s', f: 1e9 },
];

export function Transfer() {
  const [v, setV] = useState('2');
  const [u, setU] = useState(1);
  const [r, setR] = useState('100');
  const [ru, setRu] = useState(0);
  const amount = Number(v);
  const rateIn = Number(r);
  const bytes = amount * SIZE[u].f;
  const bits = bytes * 8;
  const rate = rateIn * RATE[ru].f;
  const t = bits / rate;
  const mm = Math.floor(t / 60);
  return (
    <div className="calc">
      <h4>Rechner: Übertragungszeit</h4>
      <div className="fields">
        <NumberField label="Datenmenge" value={v} onChange={setV} />
        <label>
          Einheit
          <select value={u} onChange={(e) => setU(Number(e.target.value))}>
            {SIZE.map((s, i) => (
              <option key={s.label} value={i}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
        <NumberField label="Datenrate" value={r} onChange={setR} />
        <label>
          Einheit
          <select value={ru} onChange={(e) => setRu(Number(e.target.value))}>
            {RATE.map((s, i) => (
              <option key={s.label} value={i}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <ol className="steps">
        {amount > 0 && rateIn > 0 ? (
          <>
            <li>
              {de(amount)} {SIZE[u].label} = {de(bytes, 0)} Byte × 8 = <b>{de(bits, 0)} Bit</b>
            </li>
            <li>
              {de(rateIn)} {RATE[ru].label} = <b>{de(rate, 0)} Bit/s</b>
            </li>
            <li>
              t = {de(bits, 0)} ÷ {de(rate, 0)} = <b>{de(t)} s</b>
              {t >= 60 && ` = ${mm} min ${de(t - mm * 60, 1)} s`}
            </li>
          </>
        ) : (
          <li>Bitte positive Werte eingeben.</li>
        )}
      </ol>
    </div>
  );
}
