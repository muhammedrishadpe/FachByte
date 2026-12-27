import { defineConfig, type Plugin } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';
import { CHAT_URL } from './chat.config';
import { SYNC_URL } from './sync.config';

// ARTIFACT=1: Variante für Claude-Artifacts. Dort setzt Claude eigene Sicherheitsregeln und speichert selbst.
const forArtifact = process.env.ARTIFACT === '1';

// Geräte-Abgleich: Adresse aus sync.config.ts, für Tests über die Umgebungsvariable SYNC_URL
const syncUrl = forArtifact ? '' : (process.env.SYNC_URL ?? SYNC_URL).replace(/\/+$/, '');
// Firebase leitet Live-Verbindungen auf Nachbar-Server derselben Region um, daher *.<region>.firebasedatabase.app
const syncHost = syncUrl && new URL(syncUrl).origin.replace(/\/\/[^.]+(?=\.[a-z0-9-]+\.firebasedatabase\.app$)/, '//*');

// KI-Chat: Adresse aus chat.config.ts, für Tests über die Umgebungsvariable CHAT_URL
const chatUrl = forArtifact ? '' : (process.env.CHAT_URL ?? CHAT_URL);
const chatHost = chatUrl && new URL(chatUrl).origin;

// Sicherheitsregeln für die fertige App (Content-Security-Policy):
// nur eigene Dateien, keine fremden Server (außer der Datenbank für den Geräte-Abgleich und dem Chat-Server), kein Inline-Skript, keine Formulare nach außen.
// Nur im Build, weil der Entwicklungsserver Inline-Styles für schnelles Neuladen braucht.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  ['connect-src', "'self'", syncHost, chatHost].filter(Boolean).join(' '),
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ');

const securityHeaders = (): Plugin => ({
  name: 'security-meta',
  apply: 'build',
  transformIndexHtml: () => [
    { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP }, injectTo: 'head-prepend' },
    { tag: 'meta', attrs: { name: 'referrer', content: 'no-referrer' }, injectTo: 'head-prepend' },
  ],
});

// base: './' damit die App auf GitHub Pages, als Claude-Artifact und lokal aus einem Unterordner läuft
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), ...(forArtifact ? [] : [securityHeaders()])],
  define: {
    __SYNC_URL__: JSON.stringify(syncUrl),
    __CHAT_URL__: JSON.stringify(chatUrl),
    __ARTIFACT__: JSON.stringify(forArtifact),
  },
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: { target: 'es2022', sourcemap: false, assetsInlineLimit: 0 },
  test: { environment: 'node', include: ['src/**/*.test.ts', 'chat-server/*.test.ts'] },
});
