import { defineConfig, type Plugin } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

// ARTIFACT=1: Variante für Claude-Artifacts. Dort setzt Claude eigene Sicherheitsregeln und speichert selbst.
const forArtifact = process.env.ARTIFACT === '1';
// CLASS=1: Variante für die Klassen-Seite mit Passwort bei Cloudflare. Nur der Datenschutztext ist anders.
const forClass = process.env.CLASS === '1';

// Sicherheitsregeln für die fertige App (Content-Security-Policy):
// nur eigene Dateien, keine fremden Server, kein Inline-Skript, keine Formulare nach außen.
// Nur im Build, weil der Entwicklungsserver Inline-Styles für schnelles Neuladen braucht.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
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
  define: { __ARTIFACT__: JSON.stringify(forArtifact), __CLASS_SITE__: JSON.stringify(forClass) },
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: { target: 'es2022', sourcemap: false, assetsInlineLimit: 0 },
  test: { environment: 'node', include: ['src/**/*.test.ts', 'worker/**/*.test.ts'] },
});
