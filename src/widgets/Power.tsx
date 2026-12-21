// Rechner: Stromkosten pro Jahr = Leistung in kW × Stunden × Preis pro kWh
import { useState } from 'react';
import { formatNumber as de } from '@/lib/numbers';
import { NumberField } from './Field';

export function Power() {
  const [p, setP] = useState('120');
  const [h, setH] = useState('8');
  const [d, setD] = useState('220');
  const [c, setC] = useState('0.30');
  const [watt, hours, days, price] = [p, h, d, c].map(Number);
  const valid = [watt, hours, days, price].every((x) => Number.isFinite(x) && x >= 0) && hours <= 24 && days <= 366;
  const total = hours * days;
  const kwh = (watt / 1000) * total;
  return (
    <div className="calc">
      <h4>Rechner: Stromkosten pro Jahr</h4>
      <div className="fields">
        <NumberField label="Leistung (W)" value={p} onChange={setP} />
        <NumberField label="Stunden pro Tag" value={h} onChange={setH} max={24} />
        <NumberField label="Tage pro Jahr" value={d} onChange={setD} max={366} step="1" />
        <NumberField label="Preis (€/kWh)" value={c} onChange={setC} />
      </div>
      <ol className="steps">
        {valid ? (
          <>
            <li>
              Betriebsstunden: {de(hours)} h × {de(days, 0)} = <b>{de(total)} h</b>
            </li>
            <li>
              Energie: {de(watt / 1000, 4)} kW × {de(total)} h = <b>{de(kwh)} kWh</b>
            </li>
            <li>
              Kosten: {de(kwh)} kWh × {de(price, 4)} €/kWh = <b>{de(kwh * price)} €</b>
            </li>
          </>
        ) : (
          <li>Bitte gültige Werte eingeben.</li>
        )}
      </ol>
    </div>
  );
}
