// Gantt-Diagramm des Beispielprojekts: kritische Vorgänge orange, Puffer als dünner Balken
import { EXAMPLE, schedule } from './network';
import { useWidth } from './useWidth';

const { r, end } = schedule(EXAMPLE);

export function Gantt() {
  const [ref, w] = useWidth<SVGSVGElement>();
  const lw = Math.min(190, w * 0.38),
    rh = 30,
    top = 26,
    h = top + (EXAMPLE.length + 1) * rh;
  const X = (t: number) => lw + (t / (end + 1)) * (w - lw - 10);
  const my = top + EXAMPLE.length * rh + 14,
    mx = X(end);
  return (
    <div className="calc">
      <svg
        ref={ref}
        className="gantt"
        role="img"
        aria-label="Gantt-Diagramm des Beispielprojekts"
        viewBox={`0 0 ${w} ${h + 6}`}
        height={h + 6}
      >
        {Array.from({ length: end + 1 }, (_, t) => (
          <g key={t}>
            <line x1={X(t)} y1={top - 6} x2={X(t)} y2={h - 6} stroke="var(--ink2)" strokeOpacity={t % 5 ? 0.12 : 0.3} />
            {(w > 460 || t % 2 === 0) && (
              <text x={X(t)} y={14} textAnchor="middle" fontSize="11" fill="var(--ink2)">
                {t}
              </text>
            )}
          </g>
        ))}
        {EXAMPLE.map((v, i) => {
          const o = r[v.id],
            y = top + i * rh,
            crit = o.gp === 0;
          return (
            <g key={v.id}>
              <text x={4} y={y + 18} fontSize="12.5" fill="var(--ink2)">
                <tspan fontWeight="700">{v.id}</tspan> {w < 460 ? '' : v.t}
              </text>
              <rect
                x={X(o.faz)}
                y={y + 5}
                width={X(o.fez) - X(o.faz)}
                height={rh - 12}
                rx="4"
                fill={crit ? 'var(--crit)' : 'var(--acc)'}
                opacity={crit ? 0.9 : 0.55}
              >
                <title>
                  {v.id}: Tag {o.faz} bis {o.fez}
                </title>
              </rect>
              {o.gp > 0 && (
                <rect
                  x={X(o.fez)}
                  y={y + 12}
                  width={X(o.fez + o.gp) - X(o.fez)}
                  height="4"
                  fill="var(--ink2)"
                  opacity=".35"
                >
                  <title>Gesamtpuffer {o.gp}</title>
                </rect>
              )}
            </g>
          );
        })}
        <path d={`M${mx} ${my - 8} L${mx + 8} ${my} L${mx} ${my + 8} L${mx - 8} ${my} Z`} fill="var(--ink2)" />
        <text x={mx - 12} y={my + 4} textAnchor="end" fontSize="12" fill="var(--ink2)">
          Übergabe (Tag {end})
        </text>
      </svg>
      <p className="legend">
        <span className="lg crit" /> kritischer Vorgang &nbsp; <span className="lg" /> Vorgang mit Puffer &nbsp; ◆
        Meilenstein
      </p>
    </div>
  );
}
