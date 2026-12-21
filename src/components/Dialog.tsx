// Modales Fenster mit dem nativen <dialog>: Fokus, Escape und Hintergrund regelt der Browser.
import { useEffect, useRef, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  /** Escape schließt nur, wenn onCancel gesetzt ist */
  onCancel?: () => void;
  noTranslate?: boolean;
  label: string;
}

export function Dialog({ children, onCancel, noTranslate, label }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const mounted = useRef(false);
  useEffect(() => {
    const d = ref.current;
    mounted.current = true;
    if (d && !d.open) d.showModal();
    return () => {
      mounted.current = false;
      d?.close();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className="dlg"
      aria-label={label}
      translate={noTranslate ? 'no' : undefined}
      onCancel={(e) => {
        e.preventDefault();
        onCancel?.();
      }}
      // Manche Browser schließen trotz preventDefault (zweimal Escape). Pflichtfenster dann wieder öffnen.
      onClose={() => {
        if (mounted.current && !onCancel) ref.current?.showModal();
      }}
    >
      {children}
    </dialog>
  );
}
