// Startfenster: Prüfungsdatum und Lernzeit. Beim ersten Öffnen Pflicht, später über „ändern“.
import { useState } from 'react';
import { saveSettings } from '@/state/actions';
import { settingsError, settingsOf } from '@/state/selectors';
import { useData } from '@/state/store';
import { useUi } from '@/state/ui';
import { Dialog } from './Dialog';
import { LegalLinks } from './LegalLinks';
import { PlanSummary, SettingsFields } from './SettingsForm';

export function SettingsDialog() {
  const data = useData();
  const close = () => useUi.getState().openDialog(null);
  const [value, setValue] = useState(() => settingsOf(data));
  const first = !settingsOf(data).date;
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (settingsError(value)) return;
    saveSettings(value);
    close();
  };
  return (
    <Dialog label="Prüfung und Lernzeit" onCancel={first ? undefined : close}>
      <form onSubmit={submit} noValidate>
        <h2>{first ? 'Willkommen! Wann ist deine AP1?' : 'Prüfung und Lernzeit'}</h2>
        <p className="muted">
          Das Datum steht in deiner Einladung der IHK. Die App berechnet daraus, wie viel du pro Tag lernen musst, und
          plant alle Themen für dich.
        </p>
        <SettingsFields value={value} onChange={setValue} />
        <div aria-live="polite">
          <PlanSummary settings={value} />
        </div>
        <div className="row">
          <button className="btn" type="submit">
            Speichern und loslegen
          </button>
          {!first && (
            <button className="btn sec" type="button" onClick={close}>
              Abbrechen
            </button>
          )}
        </div>
      </form>
      <LegalLinks />
    </Dialog>
  );
}
