// Türsteher der Klassen-Seite: Ohne gültige Anmeldung liefert er nur Anmeldeseite und Datenschutzhinweise aus.
// Es gibt ein gemeinsames Passwort und keine Konten. Fehlt das Passwort in den Einstellungen, bleibt alles gesperrt.
import { loginPage, messagePage, PAGE_CSP, privacyPage } from './pages';

export interface Env {
  /** Fertige App */
  ASSETS: { fetch(request: Request): Promise<Response> };
  /** Klassenpasswort, nur bei Cloudflare als Secret hinterlegt */
  PASSWORD?: string;
  LOGIN_LIMIT: { limit(options: { key: string }): Promise<{ success: boolean }> };
}

const MIN_PASSWORD_LENGTH = 16;
const COOKIE = '__Host-fachbyte';
const SESSION_DAYS = 90;
const MAX_FORM_BYTES = 2000;

const encoder = new TextEncoder();
const importKey = (secret: string) =>
  crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);

const toHex = (bytes: ArrayBuffer) =>
  Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, '0')).join('');
const fromHex = (hex: string) => Uint8Array.from(hex.match(/../g) ?? [], (pair) => parseInt(pair, 16));

/** Anmelde-Cookie: Ablaufzeit und Signatur. Ein neues Klassenpasswort macht alle alten Cookies ungültig. */
async function createSession(password: string, now: number) {
  const expires = String(now + SESSION_DAYS * 86_400_000);
  const signature = await crypto.subtle.sign('HMAC', await importKey(password), encoder.encode(`session:${expires}`));
  return `${expires}.${toHex(signature)}`;
}

async function hasSession(request: Request, password: string, now: number) {
  const cookies = (request.headers.get('Cookie') ?? '').split(/;\s*/);
  const value = cookies.find((c) => c.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1);
  const match = /^(\d{1,15})\.([0-9a-f]{64})$/.exec(value ?? '');
  if (!match || Number(match[1]) <= now) return false;
  return crypto.subtle.verify(
    'HMAC',
    await importKey(password),
    fromHex(match[2]),
    encoder.encode(`session:${match[1]}`),
  );
}

/** Vergleicht über Signaturen, damit die Antwortzeit nichts über das Passwort verrät */
async function isPassword(input: string, password: string) {
  if (!input) return false;
  const message = encoder.encode('login');
  const expected = await crypto.subtle.sign('HMAC', await importKey(password), message);
  return crypto.subtle.verify('HMAC', await importKey(input), expected, message);
}

function secure(response: Response, headers: Record<string, string>) {
  const result = new Response(response.body, response);
  const all = {
    'Strict-Transport-Security': 'max-age=31536000',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'X-Robots-Tag': 'noindex, nofollow',
    'Referrer-Policy': 'no-referrer',
    ...headers,
  };
  for (const [name, value] of Object.entries(all)) result.headers.set(name, value);
  return result;
}

const page = (html: string, status: number) =>
  secure(new Response(html, { status }), {
    'Content-Type': 'text/html; charset=utf-8',
    'Content-Security-Policy': PAGE_CSP,
    'Cache-Control': 'no-store',
  });

async function login(request: Request, env: Env, password: string) {
  // Vor der Prüfung zählen, sonst könnte man trotz Sperre weiter raten
  const { success } = await env.LOGIN_LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') ?? 'unbekannt' });
  if (!success) return page(loginPage('Zu viele Versuche. Warte eine Minute und versuche es dann noch einmal.'), 429);

  const length = Number(request.headers.get('Content-Length') ?? NaN);
  if (!(length <= MAX_FORM_BYTES)) return page(loginPage('Die Eingabe ist zu lang.'), 413);
  const form = await request.formData().catch(() => null);
  const input = form?.get('password');
  if (typeof input !== 'string' || !(await isPassword(input.trim(), password))) {
    return page(loginPage('Das Passwort stimmt nicht. Achte auf Groß- und Kleinschreibung.'), 401);
  }
  const session = await createSession(password, Date.now());
  return secure(new Response(null, { status: 303 }), {
    Location: '/',
    'Set-Cookie': `${COOKIE}=${session}; Path=/; Max-Age=${SESSION_DAYS * 86_400}; Secure; HttpOnly; SameSite=Lax`,
    'Cache-Control': 'no-store',
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === '/datenschutz') return page(privacyPage(), 200);

    const password = env.PASSWORD?.trim() ?? '';
    if (password.length < MIN_PASSWORD_LENGTH) {
      return page(
        messagePage(
          'Noch nicht eingerichtet',
          `FachByte bleibt gesperrt, bis bei Cloudflare ein Passwort (PASSWORD) mit mindestens ${MIN_PASSWORD_LENGTH} Zeichen eingetragen ist.`,
        ),
        503,
      );
    }

    if (pathname === '/anmelden' && request.method === 'POST') return login(request, env, password);
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405 });
    if (!(await hasSession(request, password, Date.now()))) return page(loginPage(), 401);
    if (pathname === '/anmelden') return Response.redirect(new URL('/', request.url).href, 303);

    // "private": Nur der eigene Browser darf die Dateien aufheben, kein Zwischenspeicher im Netz
    return secure(await env.ASSETS.fetch(request), { 'Cache-Control': 'private, no-cache' });
  },
};
