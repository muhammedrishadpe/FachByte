// Einstellungen für den Lernplan: Prüfungsdatum, Lernstart, Lerntage, Lernzeit.
// Darunter rechnet die Zusammenfassung live aus, ob die Zeit reicht.
import { addDays, daysBetween, formatDate, formatShort, isIsoDate, today } from '@/lib/dates';
import { formatHours } from '@/lib/numbers';
import { DAYS_PER_WEEK_OPTIONS } from '@/lib/plan';
import { planFor, settingsError, type Settings } from '@/state/selectors';
import { useData } from '@/state/store';

const MINUTES = [0, 15, 20, 30, 45, 60, 75, 90, 120, 150, 180];

export function SettingsFields({ value, onChange }: { value: Settings; onChange(s: Settings): void }) {
  const set = (patch: Partial<Settings>) => onChange({ ...value, ...patch });
  return (
    <div className="fields set">
      <label>
        Prüfungsdatum
        <input
          type="date"
          name="date"
          required
          min={addDays(today(), 1)}
          max={addDays(today(), 1100)}
          value={value.date ?? ''}
          onChange={(e) => set({ date: isIsoDate(e.target.value) ? e.target.value : null })}
        />
      </label>
      <label>
        Lernstart
        <input
          type="date"
          name="start"
          required
          value={value.start}
          onChange={(e) => set({ start: isIsoDate(e.target.value) ? e.target.value : today() })}
        />
      </label>
      <label>
        Lerntage pro Woche
        <select name="days" value={value.days} onChange={(e) => set({ days: Number(e.target.value) })}>
          {DAYS_PER_WEEK_OPTIONS.map((n) => (
            <option key={n} value={n}>
              {n} Tage
            </option>
          ))}
        </select>
      </label>
      <label>
        Lernzeit pro Lerntag
        <select name="mins" value={value.mins} onChange={(e) => set({ mins: Number(e.target.value) })}>
          {MINUTES.map((n) => (
            <option key={n} value={n}>
              {n ? `${n} Minuten` : 'automatisch berechnen'}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

export function PlanSummary({ settings }: { settings: Settings }) {
  const data = useData();
  const error = settingsError(settings);
  if (error) return <p className="err">{error}</p>;
  const p = planFor(data, settings);
  const rest = daysBetween(p.finish, settings.date!) - 1;
  const tone = { ok: 'ok', done: 'ok', tight: 'warn', late: 'bad' }[p.status];
  return (
    <div className={`psum ${tone}`}>
      <div className="nums">
        <div>
          <b>{formatHours(p.totalMinutes)} Std.</b>
          <span>Lernzeit für alles, was offen ist</span>
        </div>
        <div>
          <b>{p.minutesPerDay} Min.</b>
          <span>pro Lerntag{p.auto ? ' (berechnet)' : ''}</span>
        </div>
        <div>
          <b>{p.learnDays}</b>
          <span>Lerntage bis zum Lernziel {formatShort(p.target)}</span>
        </div>
      </div>
      <p>
        {p.status === 'done' && 'Du hast alle Themen gelernt. Jetzt heißt es wiederholen und Prüfungen simulieren.'}
        {p.status === 'ok' && (
          <>
            Du bist am <b>{formatDate(p.finish)}</b> mit allen Themen fertig. Danach bleiben <b>{rest} Tage</b> für
            Wiederholung und Prüfungssimulationen.
          </>
        )}
        {p.status === 'tight' && (
          <>
            Du wirst erst am <b>{formatDate(p.finish)}</b> fertig. Dann bleiben nur {rest} Tage zum Wiederholen.
            Empfohlen: <b>{p.neededMinutes} Minuten</b> pro Lerntag.
          </>
        )}
        {p.status === 'late' && (
          <>
            So reicht die Zeit nicht: Du wärst erst am {formatDate(p.finish)} fertig, nach der Prüfung. Empfohlen:{' '}
            <b>{p.neededMinutes} Minuten</b> pro Lerntag oder mehr Lerntage pro Woche.
          </>
        )}
      </p>
    </div>
  );
}
