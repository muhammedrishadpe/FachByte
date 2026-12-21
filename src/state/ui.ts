// Zustand der Oberfläche, der nicht gespeichert wird: offene Dialoge.
import { create } from 'zustand';

export type DialogName = 'language' | 'settings' | null;

interface UiStore {
  dialog: DialogName;
  openDialog(d: DialogName): void;
}

export const useUi = create<UiStore>()((set) => ({
  dialog: null,
  openDialog: (dialog) => set({ dialog }),
}));
