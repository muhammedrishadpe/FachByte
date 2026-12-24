// Ziel des QR-Codes zum Verbinden eines weiteren Geräts. Verbunden wird erst nach Bestätigung.
import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router';
import { CodeForm } from '@/components/SyncPanel';
import { useStore } from '@/state/store';
import { parseCode } from '@/sync/crypto';
import { syncAvailable } from '@/sync/remote';
import { joinSync, useSync } from '@/sync/sync';

export function ConnectPage() {
  const { code: param } = useParams();
  const navigate = useNavigate();
  const ready = useStore((s) => s.ready);
  const current = useSync((s) => s.code);
  const [code, setCode] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!param) return;
    setCode(parseCode(param));
    setError('');
    // Code sofort aus Adresszeile und Verlauf entfernen
    navigate('/verbinden', { replace: true });
  }, [param, navigate]);

  if (!syncAvailable) return <Navigate to="/profil" replace />;

  const join = async () => {
    if (!code) return;
    setBusy(true);
    setError('');
    try {
      if (await joinSync(code)) {
        useStore.getState().toast('Verbunden. Dein Lernstand ist jetzt auf beiden Geräten gleich.');
        navigate('/', { replace: true });
        return;
      }
      setError(
        'Zu diesem Code gibt es keine Daten. Prüfe den Code oder schalte den Abgleich auf dem anderen Gerät ein.',
      );
    } catch {
      setError('Keine Verbindung zur Datenbank. Bitte prüfe dein Internet und versuche es noch einmal.');
    }
    setBusy(false);
  };

  if (!code) {
    return (
      <div className="band receive">
        <h1>Gerät verbinden</h1>
        <p>Gib den Geräte-Code ein. Du findest ihn auf dem anderen Gerät unter Profil → Weiteres Gerät verbinden.</p>
        <CodeForm />
      </div>
    );
  }

  return (
    <div className="band receive">
      <h1>Dieses Gerät verbinden?</h1>
      <p>
        Ab jetzt haben deine Geräte immer denselben Lernstand. Was hier schon erledigt ist, wird mit dem anderen Gerät
        zusammengeführt.
      </p>
      {current && current !== code && (
        <p className="warn">Dieses Gerät ist schon mit einem anderen Code verbunden. Diese Verbindung wird ersetzt.</p>
      )}
      <p className="warn">
        Verbinde nur deine eigenen Geräte. Hat dir jemand diesen Link geschickt? Dann brich ab, sonst kann diese Person
        deinen Lernstand lesen und ändern.
      </p>
      <p className="muted">
        Der Lernstand wird verschlüsselt bei Google (Belgien) gespeichert.{' '}
        <Link className="inline-link" to="/datenschutz">
          Mehr zum Datenschutz
        </Link>
      </p>
      {error && <p className="warn">{error}</p>}
      <div className="row">
        <button type="button" className="btn" disabled={busy || !ready} onClick={join}>
          {busy ? 'Wird verbunden …' : 'Verbinden'}
        </button>
        <Link className="btn sec" to="/" replace>
          Abbrechen
        </Link>
      </div>
    </div>
  );
}
