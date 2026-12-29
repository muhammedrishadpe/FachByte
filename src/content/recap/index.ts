import type { FkRecap } from '../types';
import { recap01 } from './fk01';
import { recap02 } from './fk02';
import { recap03 } from './fk03';
import { recap04 } from './fk04';
import { recap05 } from './fk05';
import { recap06 } from './fk06';
import { recap07 } from './fk07';

const RECAPS: Record<string, FkRecap> = {
  fk01: recap01,
  fk02: recap02,
  fk03: recap03,
  fk04: recap04,
  fk05: recap05,
  fk06: recap06,
  fk07: recap07,
};

/** Alle Themen einer Lektion in Stichpunkten, z. B. für "fk01:l3" */
export const recapOf = (lessonKey: string): string[][] => {
  const [fk, lesson] = lessonKey.split(':');
  return RECAPS[fk]?.[lesson] ?? [];
};
