// Liste der Themenkreise mit Stärke (stark, mittel, schwach, offen)
import { strengthOf } from '@/lib/progress';
import type { TopicStats } from '@/state/selectors';

const pillClass = { offen: '', schwach: 'w', mittel: 'm', stark: 'g' } as const;

export function TopicRow({ t }: { t: TopicStats }) {
  const label = strengthOf(t.value);
  return (
    <li>
      <span className="nr">
        {t.nr}.{t.tk}
      </span>
      <span>{t.name}</span>
      <span className={`pill ${pillClass[label]}`}>
        {label}
        {t.value !== null && ` · ${Math.round(t.value * 100)} %`}
      </span>
    </li>
  );
}

export function TopicList({ topics }: { topics: TopicStats[] }) {
  return (
    <ul className="tkl">
      {topics.map((t) => (
        <TopicRow key={`${t.fk}-${t.tk}`} t={t} />
      ))}
    </ul>
  );
}
