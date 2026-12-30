import { afterEach, describe, expect, it, vi } from 'vitest';
import worker, { type Env } from './index';

const PASSWORD = 'nur-fuer-diesen-test-1234';
const URL_ = 'https://fachbyte.example';

function makeEnv(over: Partial<Env> = {}) {
  const served: string[] = [];
  const env: Env = {
    PASSWORD,
    LOGIN_LIMIT: { limit: async () => ({ success: true }) },
    ASSETS: {
      fetch: async (r) => {
        served.push(new URL(r.url).pathname);
        return new Response('GEHEIMER INHALT', { headers: { 'Cache-Control': 'public' } });
      },
    },
    ...over,
  };
  return { env, served };
}
const get = (path: string, cookie?: string) =>
  new Request(URL_ + path, { headers: cookie ? { Cookie: cookie } : undefined });
const post = (password: string) => {
  const body = new URLSearchParams({ password }).toString();
  return new Request(`${URL_}/anmelden`, {
    method: 'POST',
    body,
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'Content-Length': String(body.length) },
  });
};
async function signIn(env: Env, password = PASSWORD) {
  const res = await worker.fetch(post(password), env);
  return { res, cookie: (res.headers.get('Set-Cookie') ?? '').split(';')[0] };
}

afterEach(() => vi.useRealTimers());

describe('Klassen-Seite', () => {
  it('liefert ohne Anmeldung keine einzige Datei der App aus', async () => {
    const { env, served } = makeEnv();
    for (const path of ['/', '/index.html', '/assets/index.js', '/icon.svg', '/licenses/third-party.txt', '//', '/x']) {
      const res = await worker.fetch(get(path), env);
      expect(res.status).toBe(401);
      expect(await res.text()).not.toContain('GEHEIM');
    }
    expect(served).toEqual([]);
  });

  it('öffnet die App nach der Anmeldung', async () => {
    const { env } = makeEnv();
    const { res, cookie } = await signIn(env);
    expect(res.status).toBe(303);
    for (const part of ['Secure', 'HttpOnly', 'SameSite=Lax', 'Path=/']) {
      expect(res.headers.get('Set-Cookie')).toContain(part);
    }
    expect(res.headers.get('Set-Cookie')).not.toContain(PASSWORD);
    const app = await worker.fetch(get('/', cookie), env);
    expect(await app.text()).toBe('GEHEIMER INHALT');
    expect(app.headers.get('Cache-Control')).toBe('private, no-cache');
    expect(app.headers.get('X-Frame-Options')).toBe('DENY');
    expect(app.headers.get('X-Robots-Tag')).toContain('noindex');
  });

  it('lehnt falsche, leere und zu lange Eingaben ab', async () => {
    const { env } = makeEnv();
    for (const [input, status] of [
      ['falsch', 401],
      ['', 401],
      [PASSWORD.toUpperCase(), 401],
      ['x'.repeat(3000), 413],
    ] as const) {
      const { res } = await signIn(env, input);
      expect(res.status).toBe(status);
      expect(res.headers.get('Set-Cookie')).toBeNull();
    }
  });

  it('sperrt nach zu vielen Versuchen auch das richtige Passwort', async () => {
    const { env } = makeEnv({ LOGIN_LIMIT: { limit: async () => ({ success: false }) } });
    expect((await signIn(env)).res.status).toBe(429);
  });

  it('akzeptiert keine gefälschten, geänderten oder abgelaufenen Cookies', async () => {
    const { env, served } = makeEnv();
    const { cookie } = await signIn(env);
    const [name, value] = cookie.split('=');
    const [expires, signature] = value.split('.');
    const fakes = ['', '1', `${expires}.`, `${expires}.${'0'.repeat(64)}`, `${Number(expires) + 1}.${signature}`];
    for (const fake of fakes) expect((await worker.fetch(get('/', `${name}=${fake}`), env)).status).toBe(401);
    vi.useFakeTimers({ now: Date.now() + 91 * 86_400_000 });
    expect((await worker.fetch(get('/', cookie), env)).status).toBe(401);
    expect(served).toEqual([]);
  });

  it('meldet nach einem Passwortwechsel alle ab', async () => {
    const { cookie } = await signIn(makeEnv().env);
    const { env } = makeEnv({ PASSWORD: 'ein-ganz-neues-passwort' });
    expect((await worker.fetch(get('/', cookie), env)).status).toBe(401);
  });

  it('bleibt ohne oder mit zu kurzem Passwort gesperrt', async () => {
    for (const password of [undefined, '', '   ', 'kurz']) {
      const { env, served } = makeEnv({ PASSWORD: password });
      expect((await worker.fetch(get('/'), env)).status).toBe(503);
      expect((await signIn(env, password ?? '')).res.status).toBe(503);
      expect(served).toEqual([]);
    }
  });

  it('zeigt die Datenschutzhinweise ohne Passwort', async () => {
    const res = await worker.fetch(get('/datenschutz'), makeEnv().env);
    expect(res.status).toBe(200);
    expect(await res.text()).toContain('Cloudflare');
  });
});
