// Alle interaktiven Elemente, die in Lektionen mit <div class="widget" data-w="name"></div> eingebunden werden
import type { ComponentType } from 'react';
import { BreakEven } from './BreakEven';
import { Gantt } from './Gantt';
import { Netzplan } from './Netzplan';
import { Osi } from './Osi';
import { Power } from './Power';
import { Transfer } from './Transfer';

export const WIDGETS: Record<string, ComponentType> = {
  osi: Osi,
  transfer: Transfer,
  power: Power,
  breakeven: BreakEven,
  gantt: Gantt,
  netzplan: Netzplan,
};
