// Seiten, die auch ohne Passwort sichtbar sind. Kein JavaScript, keine Schriften und keine Bilder von außen.
const STYLE = `
:root{color-scheme:light dark;--bg:#f4f1fb;--panel:#fff;--line:#8d83a8;--ink:#1d1830;--ink2:#5e5776;--acc:#6a3bd4;--onacc:#fff;--no:#b03a0a}
@media (prefers-color-scheme:dark){:root{--bg:#110e1a;--panel:#1b1729;--line:#7d739b;--ink:#efebf9;--ink2:#aca5c4;--acc:#b89dff;--onacc:#150f24;--no:#ff8a5c}}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px 16px;background:var(--bg);color:var(--ink);font:1.0625rem/1.6 system-ui,-apple-system,'Segoe UI',sans-serif}
main{width:100%;max-width:26rem;background:var(--panel);border-radius:18px;padding:32px 28px}
main.text{max-width:42rem}
h1{margin:0 0 8px;font-size:1.9rem;line-height:1.2}
h2{margin:28px 0 4px;font-size:1.2rem}
p{margin:0 0 16px}
a{color:var(--acc)}
label{display:block;font-weight:600;margin-bottom:6px}
input{width:100%;font:inherit;padding:12px 14px;border:1.5px solid var(--line);border-radius:12px;background:var(--bg);color:var(--ink)}
button{width:100%;margin:16px 0 20px;padding:13px;font:inherit;font-weight:700;border:0;border-radius:999px;background:var(--acc);color:var(--onacc);cursor:pointer}
:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
.error{margin:8px 0 0;color:var(--no);font-weight:600}
.small{margin:0;font-size:.9375rem;color:var(--ink2)}`;

export const PAGE_CSP = [
  "default-src 'none'",
  "style-src 'unsafe-inline'",
  "form-action 'self'",
  "base-uri 'none'",
  "frame-ancestors 'none'",
].join('; ');

const layout = (title: string, body: string) => `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${title} – FachByte</title>
<style>${STYLE}</style>
</head>
<body>${body}</body>
</html>`;

const PRIVACY_LINK = '<p class="small"><a href="/datenschutz">Datenschutz</a></p>';

export const loginPage = (error?: string) =>
  layout(
    'Anmelden',
    `<main>
<h1>FachByte</h1>
<p>Diese Lernseite ist nur für unsere Klasse. Gib das Klassenpasswort ein.</p>
<form method="post" action="/anmelden">
<label for="password">Klassenpasswort</label>
<input id="password" name="password" type="password" autocomplete="current-password" required maxlength="200"${error ? ' aria-describedby="error" aria-invalid="true"' : ''}>
${error ? `<p class="error" id="error" role="alert">${error}</p>` : ''}
<button type="submit">Öffnen</button>
</form>
${PRIVACY_LINK}
</main>`,
  );

export const messagePage = (title: string, text: string) =>
  layout(title, `<main><h1>${title}</h1><p>${text}</p>${PRIVACY_LINK}</main>`);

/** Kurzfassung für Anmeldung und Hosting. Die vollständige Erklärung steht in der App (src/pages/PrivacyPage.tsx). */
export const privacyPage = () =>
  layout(
    'Datenschutz',
    `<main class="text">
<h1>Datenschutz</h1>
<p>FachByte ist eine private, nicht kommerzielle Lernseite für eine Klasse. Es gibt keine Konten, kein Tracking und keine Werbung.</p>
<h2>Verantwortlich</h2>
<p>Muhammed Rishad PE, E-Mail: <a href="mailto:m.rishad.pe@gmail.com">m.rishad.pe@gmail.com</a></p>
<h2>Hosting bei Cloudflare</h2>
<p>Die Seite liegt bei Cloudflare, Inc. (USA). Beim Aufruf verarbeitet Cloudflare technisch notwendige Daten, insbesondere deine <b>IP-Adresse</b>, um die Seite auszuliefern und vor Angriffen zu schützen. Rechtsgrundlage ist das berechtigte Interesse an einer sicheren Bereitstellung (Art. 6 Abs. 1 lit. f DSGVO). Grundlage ist der Vertrag zur Auftragsverarbeitung von Cloudflare. Dabei können Daten in die USA übermittelt werden. Dafür nutzt Cloudflare das EU-US Data Privacy Framework und Standardvertragsklauseln. Der Betreiber sieht nur zusammengefasste Zahlen, zum Beispiel die Anzahl der Aufrufe.</p>
<h2>Klassenpasswort und Cookie</h2>
<p>Alle nutzen dasselbe Passwort. Die Anmeldung verrät deshalb nicht, wer du bist. Nach der Anmeldung speichert dein Browser <b>ein technisch notwendiges Cookie</b> (__Host-fachbyte) für 90 Tage, damit du das Passwort nicht jedes Mal eingeben musst. Es enthält nur ein Ablaufdatum und eine Prüfsumme (§ 25 Abs. 2 Nr. 2 TDDDG). Du kannst es über die Browserdaten löschen.</p>
<p>Gegen das Erraten des Passworts zählt Cloudflare die Anmeldeversuche je IP-Adresse für eine Minute (Art. 6 Abs. 1 lit. f DSGVO).</p>
<h2>Dein Lernstand</h2>
<p>Er bleibt im Speicher deines Browsers und wird nirgendwohin gesendet. Einzelheiten stehen nach der Anmeldung in der App unter „Datenschutz“.</p>
<h2>Deine Rechte</h2>
<p>Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Widerspruch (Art. 15 bis 21 DSGVO) sowie das Recht, dich bei einer Datenschutz-Aufsichtsbehörde zu beschweren.</p>
<p><a href="/">Zurück zur Anmeldung</a></p>
</main>`,
  );
