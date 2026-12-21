import { useStore } from '@/state/store';

/** Kurze Hinweise unten am Bildschirm, z. B. „Erfolg freigeschaltet“ */
export function Toasts() {
  const toasts = useStore((s) => s.toasts);
  return (
    <div aria-live="polite">
      {toasts.slice(-1).map((t) => (
        <div key={t.id} className="toast">
          {t.text}
        </div>
      ))}
    </div>
  );
}
