// Live-Abgleich ein- und ausschalten, weitere Geräte verbinden
import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import { appBase } from '@/lib/transfer';
import { useStore } from '@/state/store';
import { formatCode, parseCode } from '@/sync/crypto';
import { deleteOnlineCopy, disconnectSync, enableSync, useSync } from '@/sync/sync';
import { QrCode } from './TransferPanel';

const STATUS = {
  busy: 'Wird abgeglichen …',
  live: 'Eingeschaltet. Alle verbundenen Geräte sind aktuell.',
  offline: 'Keine Verbindung. Du kannst weiterlernen, der Abgleich wird automatisch nachgeholt.',
  full: 'Für heute ist die Höchstzahl neuer Verbindungen erreicht. Dein Lernstand ist auf diesem Gerät sicher. Solange FachByte geöffnet ist, versucht die App es weiter.',
  error: 'Der Abgleich ist gerade gestört. Dein Lernstand ist auf diesem Gerät sicher, die App versucht es weiter.',
};

export function SyncPanel() {
  const status = useSync((s) => s.status);
  return status === 'off' ? <SyncOff /> : <SyncOn status={status} />;
}

function SyncOff() {
  const [busy, setBusy] = useState(false);
  const enable = async () => {
    setBusy(true);
    await enableSync();
    if (useSync.getState().status === 'live') useStore.getState().toast('Live-Abgleich eingeschaltet.');
  };
  return (
    <div className="sync">
      <h3>Live-Abgleich</h3>
      <p>
        Was du auf einem Gerät erledigst, erscheint kurz danach auf deinen anderen Geräten. Du verbindest jedes Gerät
        nur einmal. Kein Konto nötig.
      </p>
      <p className="muted">
        Dafür wird eine Kopie deines Lernstands online bei Google (Belgien) gespeichert. Sie wird vorher auf deinem
        Gerät verschlüsselt, Google kann sie nicht lesen. Google sieht aber technische Daten wie deine IP-Adresse.{' '}
        <Link className="inline-link" to="/datenschutz">
          Mehr zum Datenschutz
        </Link>
      </p>
      <div className="row">
        <button type="button" className="btn" disabled={busy} onClick={enable}>
          Live-Abgleich einschalten
        </button>
      </div>
      <p>Schon auf einem anderen Gerät eingeschaltet? Scanne dort den QR-Code oder gib den Geräte-Code ein:</p>
      <CodeForm />
    </div>
  );
}

export function CodeForm() {
  const navigate = useNavigate();
  const [text, setText] = useState('');
  const [invalid, setInvalid] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const code = parseCode(text);
    if (code) navigate(`/verbinden/${code}`);
    else setInvalid(true);
  };
  return (
    <form className="row" onSubmit={submit}>
      <input
        className="codeinput"
        aria-label="Geräte-Code"
        aria-invalid={invalid}
        placeholder="ABCD-EFGH-…"
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setInvalid(false);
        }}
      />
      <button type="submit" className="btn sec">
        Verbinden
      </button>
      {invalid && <p className="warn">Der Code hat 26 Zeichen. Bitte prüfe deine Eingabe.</p>}
    </form>
  );
}

function SyncOn({ status }: { status: keyof typeof STATUS }) {
  const code = useSync((s) => s.code);
  const [showCode, setShowCode] = useState(false);
  const [confirm, setConfirm] = useState(false);

  const remove = async () => {
    const { toast } = useStore.getState();
    try {
      await deleteOnlineCopy();
      toast('Online-Kopie gelöscht. Dein Lernstand bleibt auf deinen Geräten.');
    } catch {
      toast('Löschen hat nicht geklappt. Bitte prüfe deine Internetverbindung.');
    }
  };

  return (
    <div className="sync">
      <h3>Live-Abgleich</h3>
      <p role="status" data-sync={status}>
        {STATUS[status]}
      </p>
      <div className="row">
        <button type="button" className="btn" aria-expanded={showCode} onClick={() => setShowCode(!showCode)}>
          {showCode ? 'Code verbergen' : 'Weiteres Gerät verbinden'}
        </button>
        <button type="button" className="btn sec" onClick={disconnectSync}>
          Gerät trennen
        </button>
        <button type="button" className="btn warnb" onClick={() => setConfirm(true)}>
          Online-Kopie löschen
        </button>
      </div>
      {confirm && (
        <div className="confirm" role="alertdialog" aria-label="Löschen bestätigen">
          <span>
            Online-Kopie löschen? Der Abgleich endet auf allen Geräten. Dein Lernstand bleibt auf jedem Gerät erhalten.
          </span>
          <button type="button" className="btn warnb sm" onClick={remove}>
            Ja, löschen
          </button>
          <button type="button" className="btn sec sm" onClick={() => setConfirm(false)}>
            Abbrechen
          </button>
        </div>
      )}
      {showCode && (
        <div className="qrbox">
          <QrCode text={`${appBase()}#/verbinden/${code}`} label="QR-Code zum Verbinden eines Geräts" />
          <div>
            <ol className="steps">
              <li>Scanne den QR-Code mit der Kamera des anderen Geräts.</li>
              <li>Tippe dort auf „Verbinden“. Fertig, das ist nur einmal nötig.</li>
            </ol>
            <p>Ohne Kamera: Gib diesen Geräte-Code auf dem anderen Gerät im Profil ein.</p>
            <p>
              <code className="synccode" translate="no">
                {formatCode(code)}
              </code>
            </p>
            <p className="muted">
              Behandle den Code wie ein Passwort: Wer ihn hat, kann deinen Lernstand lesen und ändern. Notiere ihn, wenn
              du deinen Lernstand auch nach dem Verlust aller Geräte zurückholen willst. Niemand kann ihn für dich
              wiederherstellen.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
