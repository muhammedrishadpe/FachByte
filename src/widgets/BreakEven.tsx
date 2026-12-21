// Rechner: kritische Menge zweier Angebote (Fixkosten + Stückkosten), mit Diagramm
import { useState } from 'react';
import { formatNumber as de } from '@/lib/numbers';
import { NumberField } from './Field';
import { useWidth } from './useWidth';

export function BreakEven() {
  const [vals, setVals] = useState({ fa: '300', va: '0.02', fb: '120', vb: '0.035' });
  const set = (k: keyof typeof vals) => (v: string) => setVals((o) => ({ ...o, [k]: v }));
  const [svgRef, w] = useWidth<SVGSVGElement>();
  const fa = Number(vals.fa),
    va = Number(vals.va),
    fb = Number(vals.fb),
    vb = Number(vals.vb);
  const valid = [fa, va, fb, vb].every((x) => Number.isFinite(x) && x >= 0) && va !== vb;

  const h = 220,
    pl = 56,
    pr = 16,
    pt = 16,
    pb = 36;
  const x0 = (fa - fb) / (vb - va);
  const cost = fa + va * x0;
  const xmax = x0 > 0 ? x0 * 2 : 10000;
  const ymax = Math.max(fa + va * xmax, fb + vb * xmax) * 1.05 || 1;
  const X = (x: number) => pl + (x / xmax) * (w - pl - pr);
  const Y = (y: number) => h - pb - (y / ymax) * (h - pt - pb);
  const cheaperBelow = fa < fb ? 'A' : 'B';

  return (
    <div className="calc">
      <h4>Rechner: kritische Menge</h4>
      <div className="fields">
        <NumberField label="A fix (€)" value={vals.fa} onChange={set('fa')} />
        <NumberField label="A pro Stück (€)" value={vals.va} onChange={set('va')} />
        <NumberField label="B fix (€)" value={vals.fb} onChange={set('fb')} />
        <NumberField label="B pro Stück (€)" value={vals.vb} onChange={set('vb')} />
      </div>
      <svg
        ref={svgRef}
        className="be-chart"
        role="img"
        aria-label="Kostenverlauf der Angebote A und B"
        viewBox={`0 0 ${w} ${h}`}
        height={h}
      >
        {valid && (
          <g fontSize="12" fill="var(--ink2)">
            <line x1={pl} y1={h - pb} x2={w - pr} y2={h - pb} stroke="var(--ink2)" strokeOpacity=".4" />
            <line x1={pl} y1={pt} x2={pl} y2={h - pb} stroke="var(--ink2)" strokeOpacity=".4" />
            <text x={w - pr} y={h - 8} textAnchor="end">
              Menge
            </text>
            <text x={8} y={pt + 4}>
              €
            </text>
            <text x={pl - 6} y={Y(ymax / 1.05) + 4} textAnchor="end">
              {de(ymax / 1.05, 0)}
            </text>
            <line x1={X(0)} y1={Y(fa)} x2={X(xmax)} y2={Y(fa + va * xmax)} stroke="var(--a)" strokeWidth="2.5" />
            <line x1={X(0)} y1={Y(fb)} x2={X(xmax)} y2={Y(fb + vb * xmax)} stroke="var(--b)" strokeWidth="2.5" />
            <text
              x={X(xmax) - 4}
              y={Y(fa + va * xmax) - 8}
              textAnchor="end"
              fontSize="13"
              fontWeight="600"
              fill="var(--a)"
            >
              A
            </text>
            <text
              x={X(xmax) - 4}
              y={Y(fb + vb * xmax) - 8}
              textAnchor="end"
              fontSize="13"
              fontWeight="600"
              fill="var(--b)"
            >
              B
            </text>
            {x0 > 0 && (
              <>
                <line x1={X(x0)} y1={Y(cost)} x2={X(x0)} y2={h - pb} stroke="var(--ink2)" strokeDasharray="4 4" />
                <circle cx={X(x0)} cy={Y(cost)} r="5" fill="var(--ink2)" />
                <text x={X(x0)} y={h - pb + 18} textAnchor="middle">
                  {de(x0, 0)}
                </text>
              </>
            )}
          </g>
        )}
      </svg>
      <ol className="steps">
        {!valid ? (
          <li>Die variablen Kosten müssen sich unterscheiden, sonst gibt es keinen Schnittpunkt.</li>
        ) : x0 > 0 ? (
          <>
            <li>
              ({de(fa)} − {de(fb)}) ÷ ({de(vb, 4)} − {de(va, 4)}) = <b>{de(x0)} Stück</b>
            </li>
            <li>
              Probe: A = {de(fa)} + {de(x0)} × {de(va, 4)} = {de(cost)} €, B = {de(fb)} + {de(x0)} × {de(vb, 4)} ={' '}
              {de(fb + vb * x0)} €
            </li>
            <li>
              Unter {de(x0, 0)} Stück ist <b>{cheaperBelow}</b> günstiger, darüber{' '}
              <b>{cheaperBelow === 'A' ? 'B' : 'A'}</b>.
            </li>
          </>
        ) : (
          <li>
            Ein Angebot ist bei jeder Menge günstiger: <b>{fa + va <= fb + vb ? 'A' : 'B'}</b>.
          </li>
        )}
      </ol>
    </div>
  );
}
