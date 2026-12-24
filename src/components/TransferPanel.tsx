// Lernstand auf ein anderes eigenes Gerät übertragen: per QR-Code (Kamera) oder als Datei.
// Alles läuft direkt zwischen den Geräten, kein Server, kein Konto. Beide Stände werden zusammengeführt.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { encode } from 'uqr';
import { FrameCollector, pack, toFrames, unpack } from '@/lib/transfer';
import { today } from '@/lib/dates';
import { useData, useStore } from '@/state/store';
import { sanitize } from '@/state/types';
import { Bar } from './Bar';

type Mode = null | 'send' | 'receive';

export function TransferPanel() {
  const [mode, setMode] = useState<Mode>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const data = useData();
  const close = useCallback(() => setMode(null), []);

  const saveFile = () => {
    const blob = new Blob([JSON.stringify({ app: 'FachByte', v: 1, s: data })], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `fachbyte-lernstand-${today()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  const loadFile = async (file: File | undefined) => {
    if (!file) return;
    const { toast, mergeIn } = useStore.getState();
    try {
      if (file.size > 5_000_000) throw new Error('zu groß');
      const raw: unknown = JSON.parse(await file.text());
      const inner = raw && typeof raw === 'object' && 's' in raw ? (raw as { s: unknown }).s : raw;
      mergeIn(sanitize(inner));
      toast('Lernstand aus der Datei übernommen.');
    } catch {
      toast('Die Datei konnte nicht gelesen werden.');
    }
    if (fileRef.current) fileRef.current.value = '';
  };

  return (
    <div className="transfer">
      <p>
        Lerne am Laptop und am Handy mit demselben Stand. Die Übertragung läuft direkt von Gerät zu Gerät, ohne Server
        und ohne Konto. Beide Stände werden zusammengeführt, es geht nichts verloren.
      </p>
      <div className="row">
        <button type="button" className="btn" onClick={() => setMode(mode === 'send' ? null : 'send')}>
          {mode === 'send' ? 'QR-Code schließen' : 'Senden: QR-Code zeigen'}
        </button>
        <button type="button" className="btn sec" onClick={() => setMode(mode === 'receive' ? null : 'receive')}>
          {mode === 'receive' ? 'Kamera schließen' : 'Empfangen: mit Kamera scannen'}
        </button>
      </div>
      {mode === 'send' && <Sender />}
      {mode === 'receive' && <Receiver onDone={close} />}
      <p className="muted">
        Ohne Kamera: als Datei speichern, an dich selbst schicken und auf dem anderen Gerät laden.
      </p>
      <div className="row">
        <button type="button" className="btn sec sm" onClick={saveFile}>
          Als Datei speichern
        </button>
        <button type="button" className="btn sec sm" onClick={() => fileRef.current?.click()}>
          Datei laden
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          hidden
          aria-label="Lernstand-Datei laden"
          onChange={(e) => loadFile(e.target.files?.[0])}
        />
      </div>
    </div>
  );
}

/** Zeigt die Teile des Lernstands nacheinander als QR-Codes (Endlosschleife). */
function Sender() {
  const data = useData();
  const [frames, setFrames] = useState<string[]>([]);
  const [i, setI] = useState(0);
  // Stand beim Öffnen festhalten, damit die Schleife nicht mitten im Senden wechselt
  const snapshot = useRef(data);

  useEffect(() => {
    let alive = true;
    pack(snapshot.current).then((p) => alive && setFrames(toFrames(p)));
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (frames.length < 2) return;
    const t = setInterval(() => setI((x) => (x + 1) % frames.length), 350);
    return () => clearInterval(t);
  }, [frames]);

  if (!frames.length) return <p className="muted">QR-Code wird erstellt …</p>;
  return (
    <div className="qrbox">
      <QrCode text={frames[i % frames.length]} />
      <div>
        <ol className="steps">
          <li>Scanne den Code mit der normalen Kamera des anderen Geräts. FachByte öffnet sich von selbst.</li>
          {frames.length > 1 && <li>Halte die Kamera danach ruhig auf diesen Code, bis alle Teile gelesen sind.</li>}
          <li>Tippe auf „Übernehmen“.</li>
        </ol>
        <p className="muted" translate="no">
          {frames.length > 1 ? `Teil ${(i % frames.length) + 1} von ${frames.length}` : 'Ein Teil'}
        </p>
      </div>
    </div>
  );
}

/** QR-Code als SVG. Jedes dunkle Feld ist ein kleines Quadrat im Pfad. */
export function QrCode({ text, label = 'QR-Code mit deinem Lernstand' }: { text: string; label?: string }) {
  const { size, path } = useMemo(() => {
    const qr = encode(text, { ecc: 'L', border: 2 });
    let d = '';
    qr.data.forEach((row, y) =>
      row.forEach((dark, x) => {
        if (dark) d += `M${x} ${y}h1v1h-1z`;
      }),
    );
    return { size: qr.size, path: d };
  }, [text]);
  return (
    <svg className="qr" viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label}>
      <rect width={size} height={size} fill="#fff" />
      <path d={path} fill="#000" shapeRendering="crispEdges" />
    </svg>
  );
}

/**
 * Liest QR-Codes mit der Kamera, bis alle Teile da sind.
 * Ohne onComplete wird der Stand direkt übernommen, mit onComplete entscheidet die aufrufende Seite.
 */
export function Receiver({
  onDone,
  collector: given,
  onComplete,
}: {
  onDone?(): void;
  collector?: FrameCollector;
  onComplete?(payload: string): void;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<{ got: number; total: number }>({
    got: given?.got ?? 0,
    total: given?.total ?? 0,
  });
  const [error, setError] = useState('');

  useEffect(() => {
    let stream: MediaStream | null = null;
    let raf = 0;
    let stopped = false;
    const collector = given ?? new FrameCollector();
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { willReadFrequently: true });

    const finish = async () => {
      stopped = true;
      if (onComplete) return onComplete(collector.payload());
      const { toast, mergeIn } = useStore.getState();
      try {
        mergeIn(sanitize(await unpack(collector.payload())));
        toast('Lernstand übernommen.');
        onDone?.();
      } catch {
        setError('Die Daten waren beschädigt. Bitte noch einmal scannen.');
      }
    };

    (async () => {
      if (!navigator.mediaDevices?.getUserMedia) {
        setError('Dieser Browser kann die Kamera nicht nutzen. Nimm stattdessen „Als Datei speichern“.');
        return;
      }
      try {
        const [{ default: jsQR }, media] = await Promise.all([
          import('jsqr'),
          navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false }),
        ]);
        stream = media;
        if (stopped || !video.current) return media.getTracks().forEach((t) => t.stop());
        video.current.srcObject = media;
        await video.current.play();
        let last = 0;
        const tick = (now: number) => {
          if (stopped) return;
          raf = requestAnimationFrame(tick);
          const v = video.current;
          if (!v || !ctx || now - last < 90 || !v.videoWidth) return;
          last = now;
          const scale = Math.min(1, 720 / Math.max(v.videoWidth, v.videoHeight));
          canvas.width = Math.round(v.videoWidth * scale);
          canvas.height = Math.round(v.videoHeight * scale);
          ctx.drawImage(v, 0, 0, canvas.width, canvas.height);
          const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const code = jsQR(img.data, img.width, img.height, { inversionAttempts: 'dontInvert' });
          if (code && collector.add(code.data)) {
            setStatus({ got: collector.got, total: collector.total });
            if (collector.done) void finish();
          }
        };
        raf = requestAnimationFrame(tick);
      } catch {
        setError('Kein Zugriff auf die Kamera. Erlaube die Kamera im Browser oder nimm die Datei-Übertragung.');
      }
    })();

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, [onDone, given, onComplete]);

  return (
    <div className="scan">
      {error ? (
        <p className="warn">{error}</p>
      ) : (
        <>
          <video ref={video} muted playsInline aria-label="Kamerabild" />
          <p className="muted">
            {status.total
              ? `${status.got} von ${status.total} Teilen gelesen`
              : 'Halte die Kamera auf den QR-Code am anderen Gerät.'}
          </p>
          <Bar value={status.total ? status.got / status.total : 0} label="Teile gelesen" />
          <p className="muted">Das Kamerabild bleibt auf deinem Gerät und wird nirgends gespeichert.</p>
        </>
      )}
    </div>
  );
}
