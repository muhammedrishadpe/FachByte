// Sicherungskopie des Lernstands als Datei speichern und wieder laden.
import { useRef } from 'react';
import { today } from '@/lib/dates';
import { useData, useStore } from '@/state/store';
import { sanitize } from '@/state/types';

export function BackupPanel() {
  const fileRef = useRef<HTMLInputElement>(null);
  const data = useData();

  const saveFile = () => {
    const blob = new Blob([JSON.stringify({ app: 'FachByte', v: 1, s: data })], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `fachbyte-lernstand-${today()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  const loadFile = async (file: File | undefined) => {
    if (!file) return;
    const { toast, mergeIn } = useStore.getState();
    try {
      if (file.size > 5_000_000) throw new Error('zu groß');
      const raw: unknown = JSON.parse(await file.text());
      const inner = raw && typeof raw === 'object' && 's' in raw ? (raw as { s: unknown }).s : raw;
      // beliebige JSON-Dateien ablehnen, statt eine Übernahme zu melden
      if (!inner || typeof inner !== 'object' || (inner as { v?: unknown }).v !== 1) throw new Error('kein Lernstand');
      mergeIn(sanitize(inner));
      toast('Lernstand aus der Datei übernommen.');
    } catch {
      toast('Die Datei konnte nicht gelesen werden.');
    }
    if (fileRef.current) fileRef.current.value = '';
  };

  return (
    <>
      <p>
        Speichere deinen Lernstand ab und zu als Datei. So geht er nicht verloren, wenn du deine Browserdaten löschst.
        Beim Laden wird die Datei mit deinem aktuellen Stand zusammengeführt.
      </p>
      <div className="row">
        <button type="button" className="btn sec" onClick={saveFile}>
          Als Datei speichern
        </button>
        <button type="button" className="btn sec" onClick={() => fileRef.current?.click()}>
          Datei laden
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          hidden
          aria-label="Lernstand-Datei laden"
          onChange={(e) => loadFile(e.target.files?.[0])}
        />
      </div>
    </>
  );
}
