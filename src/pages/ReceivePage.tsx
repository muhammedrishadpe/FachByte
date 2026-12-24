// Ziel der Links in den QR-Codes: Die Handy-Kamera öffnet FachByte mit dem ersten Teil des Lernstands.
// Sind weitere Teile nötig, läuft die Kamera hier direkt weiter. Übernommen wird erst nach Bestätigung.
import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { Receiver } from '@/components/TransferPanel';
import { FrameCollector, unpack } from '@/lib/transfer';
import { useStore } from '@/state/store';
import { sanitize, type LearnState } from '@/state/types';

// bleibt erhalten, wenn der Link aus der Adresszeile entfernt wird
const collector = new FrameCollector();

export function ReceivePage() {
  const { frame } = useParams();
  const navigate = useNavigate();
  const [, refresh] = useState(0);
  const [incoming, setIncoming] = useState<LearnState | null>(null);
  const [error, setError] = useState('');

  const complete = useCallback(async (payload: string) => {
    try {
      setIncoming(sanitize(await unpack(payload)));
    } catch {
      setError('Die Daten waren beschädigt. Bitte den QR-Code noch einmal scannen.');
    }
  }, []);

  useEffect(() => {
    if (!frame) return;
    collector.add(frame);
    // Daten sofort aus Adresszeile und Verlauf entfernen
    navigate('/empfangen', { replace: true });
    refresh((n) => n + 1);
    if (collector.done) void complete(collector.payload());
  }, [frame, navigate, complete]);

  const accept = () => {
    if (!incoming) return;
    const { mergeIn, toast } = useStore.getState();
    mergeIn(incoming);
    toast('Lernstand übernommen.');
    navigate('/', { replace: true });
  };

  if (error) {
    return (
      <div className="band receive">
        <h1>Lernstand empfangen</h1>
        <p className="warn">{error}</p>
        <Link className="btn sec" to="/profil#geraete">
          Zur Übertragung
        </Link>
      </div>
    );
  }

  if (incoming) {
    const lessons = Object.values(incoming.lessons).filter((l) => l.done).length;
    return (
      <div className="band receive">
        <h1>Lernstand übernehmen?</h1>
        <p>
          Vom anderen Gerät: <b>{lessons}</b> erledigte Lektionen, <b>{incoming.xp}</b> XP,{' '}
          <b>{incoming.days.length}</b> Lerntage.
        </p>
        <p className="muted">
          Beide Stände werden zusammengeführt. Von jedem Eintrag bleibt der neuere, auf diesem Gerät geht nichts
          verloren.
        </p>
        <div className="row">
          <button type="button" className="btn" onClick={accept}>
            Übernehmen
          </button>
          <Link className="btn sec" to="/" replace>
            Abbrechen
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="band receive">
      <h1>Lernstand empfangen</h1>
      <p>
        {collector.total > 1
          ? `Teil ${collector.got} von ${collector.total} gelesen. Halte die Kamera jetzt auf den QR-Code am anderen Gerät, bis alle Teile da sind.`
          : 'Halte die Kamera auf den QR-Code am anderen Gerät.'}
      </p>
      <Receiver collector={collector} onComplete={complete} />
    </div>
  );
}
