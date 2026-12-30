// Alle Lektionen mit allen Kontrollfragen, Sperre und interaktive Elemente
import { answer, clickText, go, sleep, text, FKS, START } from '../helpers.mjs';

export const title = 'Alle Lektionen mit allen Kontrollfragen, Sperre und interaktive Elemente';

export default async function ({ newPage, check, fail, fails }) {
  const p = await newPage({ state: START });

  let lessonCount = 0;
  for (const f of FKS) {
    for (const l of f.data.lessons) {
      await go(p, `/lernen/${f.id}/${l.id}`);
      for (let i = 0; i < l.sections.length; i++) {
        await p.waitForSelector(`#sec${i}`, { timeout: 5000 }).catch(() => {
          throw new Error(`${f.id} ${l.id}: Abschnitt ${i + 1} erscheint nicht`);
        });
        if (l.sections[i].check) {
          const fb = await answer(p, `#sec${i} .check`);
          if (!fb.startsWith('Richtig')) fail(`${f.id} ${l.id} Abschnitt ${i + 1}: ${fb.slice(0, 80)}`);
          if (i + 1 < l.sections.length) await clickText(p, 'Weiter zum nächsten Abschnitt', `#sec${i}`);
        }
      }
      const fin = await text(p, '.finish');
      if (l.sum && !fin.includes('Das Wichtigste in Kürze')) fail(`${f.id} ${l.id}: Zusammenfassung fehlt`);
      if (l.feyn) {
        await clickText(p, 'Musterlösung zeigen', '.finish');
        if (!(await text(p, '.model')).includes('Musterlösung')) fail(`${f.id} ${l.id}: Musterlösung fehlt`);
      }
      await clickText(p, 'Lektion abschließen');
      await sleep(80);
      if (!(await text(p, '.finish')).includes('Lektion erledigt')) fail(`${f.id} ${l.id}: nicht abgeschlossen`);
      lessonCount++;
    }
  }
  check(fails.length === 0, `${lessonCount} Lektionen durchgearbeitet, alle Kontrollfragen richtig bewertet`);
  {
    const s = await p.evaluate(() => JSON.parse(localStorage.getItem('ap1-state-v1')));
    const done = Object.values(s.lessons).filter((x) => x.done).length;
    check(done === lessonCount, `alle ${done} Lektionen als erledigt gespeichert`);
    check(Object.keys(s.srs).length > 50, `${Object.keys(s.srs).length} Karteikarten in der Wiederholung`);
    check(s.badges.first && s.badges.fk01 && s.badges.fk03, 'Erfolge für erste Lektion, FK01 und FK03 freigeschaltet');
    const taskMax = FKS.flatMap((f) => f.data.questions).reduce((sum, q) => sum + q.lv, 0);
    const [earned, max] = (await text(p, '.score-badge .sb-num'))
      .replace(/\./g, '')
      .split('/')
      .map((x) => Number(x.trim()));
    check(
      earned === lessonCount * 5 && max === lessonCount * 5 + taskMax,
      `Gesamtpunkte nach allen Lektionen ${earned} / ${max} (je Lektion 5, Aufgaben bis ${taskMax})`,
    );
  }

  // Gesperrte Abschnitte: frische Lektion ohne Fortschritt
  {
    const q = await newPage({ state: START });
    await go(q, '/lernen/fk03/' + FKS.find((f) => f.id === 'fk03').data.lessons[0].id);
    check((await q.$$('.lsec')).length === 1, 'neue Lektion zeigt nur den ersten Abschnitt');
    check((await q.$$('.toc a.lock')).length > 0, 'weitere Abschnitte im Inhaltsverzeichnis gesperrt');
    await clickText(q, 'Prüfen', '#sec0');
    check((await text(q, '#sec0 .warn')).includes('Bitte zuerst'), 'ohne Antwort: Hinweis statt Bewertung');
    const first = await answer(q, '#sec0 .check', { wrong: true });
    check(
      first.startsWith('Noch nicht richtig') && !first.includes('Richtige Antwort'),
      'erste falsche Antwort: Hinweis zum Nachlesen, Lösung noch verborgen',
    );
    check(!(await q.$('#sec0 .check > .row .btn')), 'nach erstem Fehlversuch noch kein Weiter');
    await clickText(q, 'Nochmal versuchen', '#sec0');
    const fb = await answer(q, '#sec0 .check', { wrong: true });
    check(
      fb.startsWith('Nicht ganz') && fb.includes('Richtige Antwort'),
      'zweite falsche Antwort: Lösung und Erklärung werden gezeigt',
    );
    // Widgets
    await q.close();
  }
  {
    // Widgets in erledigten Lektionen prüfen (alle Abschnitte sichtbar)
    const widgets = {
      osi: '.osi',
      transfer: '.calc',
      power: '.calc',
      breakeven: '.be-chart',
      gantt: '.gantt',
      netzplan: '.np',
    };
    for (const f of FKS)
      for (const l of f.data.lessons) {
        const names = l.sections.flatMap((s) => [...s.body.matchAll(/data-w="(\w+)"/g)].map((m) => m[1]));
        if (!names.length) continue;
        await go(p, `/lernen/${f.id}/${l.id}`);
        for (const n of names) check(!!(await p.$(`.widget ${widgets[n]}`)), `Widget ${n} in ${f.id} ${l.id}`);
        if (names.includes('osi')) {
          await clickText(p, 'Daten senden');
          await sleep(200);
          check((await text(p, '.osi-info')).includes('Schicht'), 'OSI: Kapselung startet');
        }
        if (names.includes('transfer')) {
          const t = await text(p, '.widget .steps');
          check(
            t.includes('16.000.000.000 Bit') && t.includes('160 s'),
            'Rechner Übertragungszeit: 2 GB bei 100 Mbit/s = 160 s',
          );
        }
        if (names.includes('power')) {
          const all = await p.$$eval('.widget .steps', (x) => x.map((e) => e.textContent));
          check(
            all.some((t) => t.includes('211,2 kWh') && t.includes('63,36 €')),
            'Rechner Stromkosten: 120 W, 8 h, 220 Tage = 63,36 €',
          );
        }
        if (names.includes('breakeven')) {
          const all = await p.$$eval('.widget .steps', (x) => x.map((e) => e.textContent));
          check(
            all.some((t) => t.includes('12.000 Stück')),
            'Rechner kritische Menge = 12.000 Stück',
          );
        }
        if (names.includes('netzplan')) {
          for (let k = 0; k < 4; k++) await clickText(p, 'Nächster Schritt');
          check(
            (await p.$$('.nk.crit')).length === 4 && (await text(p, '.np-t')).includes('13 Tage'),
            'Netzplan: kritischer Weg A-B-E-G, 13 Tage',
          );
        }
      }
  }
}
