import { expect, it } from 'vitest';
import { EXAMPLE, schedule } from './network';

it('Netzplan: Projektende, Puffer und kritischer Weg stimmen', () => {
  const { r, end } = schedule(EXAMPLE);
  expect(end).toBe(13);
  expect(EXAMPLE.filter((v) => r[v.id].gp === 0).map((v) => v.id)).toEqual(['A', 'B', 'E', 'G']);
  expect(r.C).toMatchObject({ faz: 2, fez: 5, saz: 4, sez: 7, gp: 2, fp: 2 });
  expect(r.D).toMatchObject({ gp: 4, fp: 0 });
  expect(r.F).toMatchObject({ faz: 4, fez: 7, gp: 4, fp: 4 });
});
