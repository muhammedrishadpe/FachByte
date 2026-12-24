// Zentraler Zustand der App (Zustand-Bibliothek „zustand“).
// Änderungen laufen immer über `update`, damit jede Änderung gespeichert und geprüft wird.
import { create } from 'zustand';
import { today } from '@/lib/dates';
import { BADGES } from './badges';
import { mergeStates } from './merge';
import { deleteAll, loadState, saveState, type StorageWhere } from './persistence';
import { blankState, type LearnState } from './types';

interface Toast {
  id: number;
  text: string;
}

interface AppStore {
  data: LearnState;
  where: StorageWhere;
  ready: boolean;
  toasts: Toast[];
  /** Ändert den Lernstand. Das Rezept bekommt eine Kopie und darf sie direkt verändern. */
  update(recipe: (draft: LearnState) => void): void;
  toast(text: string): void;
  init(): Promise<void>;
  resetAll(): Promise<void>;
  /** Ersetzt den Lernstand durch einen bereits zusammengeführten Stand (Geräte-Abgleich) */
  replace(next: LearnState): void;
  /** Lernstand eines anderen Geräts übernehmen (zusammenführen) */
  mergeIn(other: LearnState): void;
}

let toastId = 0;

export const useStore = create<AppStore>()((set, get) => ({
  data: blankState(),
  where: 'loading',
  ready: false,
  toasts: [],

  update(recipe) {
    const draft = structuredClone(get().data);
    recipe(draft);
    // neue Erfolge freischalten
    for (const badge of BADGES) {
      if (!draft.badges[badge.id] && badge.test(draft)) {
        draft.badges[badge.id] = today();
        get().toast(`Erfolg freigeschaltet: ${badge.name}`);
      }
    }
    set({ data: draft });
    saveState(draft);
  },

  toast(text) {
    const id = ++toastId;
    set((s) => ({ toasts: [...s.toasts, { id, text }] }));
    setTimeout(() => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })), 3200);
  },

  async init() {
    const { state, where, needsUpload } = await loadState();
    set({ data: state, where, ready: true });
    if (needsUpload) saveState(state);
  },

  mergeIn(other) {
    get().update((draft) => Object.assign(draft, mergeStates(draft, other)));
  },

  replace(next) {
    set({ data: next });
    saveState(next);
  },

  async resetAll() {
    await deleteAll();
    const fresh = blankState();
    set({ data: fresh });
    saveState(fresh);
  },
}));

/** Kurzform für Komponenten: aktueller Lernstand */
export const useData = () => useStore((s) => s.data);
