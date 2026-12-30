// Übung zusammenstellen und zur Übungsseite wechseln
import { useNavigate } from 'react-router';
import { buildSession, useSession, type PracticeMode } from '@/state/session';
import { useStore } from '@/state/store';

export function useStartPractice() {
  const navigate = useNavigate();
  return (mode: PracticeMode, fk?: string, lesson?: string) => {
    const session = buildSession(mode, fk, lesson);
    if (!session)
      return useStore
        .getState()
        .toast(mode === 'due' ? 'Gerade ist nichts fällig.' : 'Schließe zuerst eine Lektion ab.');
    useSession.setState({ session });
    navigate('/ueben/sitzung');
  };
}
