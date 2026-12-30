// Sicherungskopie als Datei
import { writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { EXAM, clickText, go, sleep, text, PHONE } from '../helpers.mjs';

export const title = 'Sicherungskopie als Datei';

export default async function ({ newPage, check }) {
  const BACKUP = {
    v: 1,
    xp: 120,
    xpDay: { '2027-01-04': 120 },
    days: ['2027-01-04'],
    lessons: { 'fk01:l1': { sec: 4, done: '2027-01-04' }, 'fk01:l2': { sec: 2 } },
    answers: { 'q:fk01:q1': { h: [0, 1], t: '2027-01-04' } },
    srs: { 'q:fk01:q1': { s: 4, d: 5, reps: 2, lapses: 1, last: '2027-01-04', due: '2027-01-08' } },
    later: { 'l:fk01:l2': '2027-01-04' },
    exams: [],
    badges: {},
    exam: { date: EXAM },
    lang: 'de',
    stats: { calcOk: 0, reviews: 2, correct: 1, wrong: 1 },
  };

  {
    const p = await newPage({ state: PHONE });
    await go(p, '/profil');
    check(
      !/QR|Live-Abgleich|Geräte-Code/.test(await text(p, '.main')),
      'Profil: kein QR-Code und kein Geräte-Abgleich',
    );
    // Speichern: Inhalt der Datei abfangen, bevor der Browser sie ablegt
    await p.evaluate(() => {
      const create = URL.createObjectURL;
      URL.createObjectURL = (blob) => ((window.__file = blob.text()), create.call(URL, blob));
      HTMLAnchorElement.prototype.click = function () {
        window.__name = this.download;
      };
    });
    await clickText(p, 'Als Datei speichern');
    const [name, saved, stored] = await p.evaluate(async () => [
      window.__name,
      JSON.parse(await window.__file).s,
      JSON.parse(localStorage.getItem('ap1-state-v1')),
    ]);
    check(
      /^fachbyte-lernstand-.*\.json$/.test(name) && saved.xp === 30 && saved.lessons['fk02:l1'].sec === 3,
      'Datei speichern: enthält den ganzen Lernstand',
    );
    check(stored.lessons['fk02:l1'].sec === 3, 'Speichern ändert den Lernstand nicht');
    const file = join(tmpdir(), 'fachbyte-lernstand-test.json');
    writeFileSync(file, JSON.stringify({ app: 'FachByte', v: 1, s: BACKUP }));
    const input = await p.$('input[type=file]');
    await input.uploadFile(file);
    await sleep(400);
    const merged = await p.evaluate(() => JSON.parse(localStorage.getItem('ap1-state-v1')));
    check(
      merged.lessons['fk01:l1']?.done && merged.lessons['fk02:l1']?.sec === 3 && merged.xp === 150,
      'Datei laden: beide Stände zusammengeführt, nichts verloren',
    );
    writeFileSync(file, '{kaputt');
    await input.uploadFile(file);
    await sleep(300);
    check((await text(p, '.toast')).includes('nicht gelesen'), 'kaputte Datei: Hinweis, Stand bleibt erhalten');
    await p.close();
  }
  {
    // Gerät, auf dem der frühere Live-Abgleich noch eingeschaltet war
    const p = await newPage({ state: PHONE });
    await p.evaluateOnNewDocument(() => {
      if (sessionStorage.getItem('sync-seeded')) return;
      sessionStorage.setItem('sync-seeded', '1');
      localStorage.setItem(
        'fachbyte-sync-v1',
        JSON.stringify({ code: '0'.repeat(26), rev: 'a'.repeat(32), base: null }),
      );
    });
    await go(p, '/verbinden/' + '0'.repeat(26));
    const after = await p.evaluate(() => ({
      hash: location.hash,
      sync: localStorage.getItem('fachbyte-sync-v1'),
      state: JSON.parse(localStorage.getItem('ap1-state-v1')),
    }));
    check(
      after.state.xp === 30 && after.state.lessons['fk02:l1'].sec === 3 && after.state.exam.date === EXAM,
      'früher verbundenes Gerät: Lernstand bleibt vollständig erhalten',
    );
    check(after.sync === null, 'früher verbundenes Gerät: alter Geräte-Code wird gelöscht');
    check(after.hash === '#/', 'alter QR-Link öffnet einfach die Startseite');
    const csp = await p.$eval('meta[http-equiv="Content-Security-Policy"]', (e) => e.content);
    check(csp.includes("connect-src 'self';"), 'die App darf sich mit keinem fremden Server verbinden');
    await p.close();
  }
}
