// Knopf „Für später merken“: setzt ein Thema oder eine Aufgabe auf die Merkliste und nimmt sie wieder herunter
import { toggleLater } from '@/state/actions';
import { isLater } from '@/state/selectors';
import { useData } from '@/state/store';
import { Bookmark } from './Icons';

export function LaterButton({ id }: { id: string }) {
  const on = isLater(useData(), id);
  return (
    <button type="button" className="later-btn" aria-pressed={on} onClick={() => toggleLater(id)}>
      <Bookmark filled={on} />
      <span>{on ? 'Vorgemerkt' : 'Für später merken'}</span>
    </button>
  );
}
