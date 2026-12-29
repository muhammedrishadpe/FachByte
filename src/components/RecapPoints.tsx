import { Html } from './Html';

/** Stichpunkte eines Themas im Schnelldurchgang */
export function RecapPoints({ points }: { points: string[] }) {
  return (
    <ul className="points">
      {points.map((x, i) => (
        <Html key={i} as="li" html={x} />
      ))}
    </ul>
  );
}
