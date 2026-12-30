// Alle Übungsarten und Mini-Prüfungen, danach Lernplan, Profil und Zurücksetzen
import { EXAM, TODAY, answer, clickText, go, norm, sleep, text, FKS, QUESTIONS, START } from '../helpers.mjs';

export const title = 'Alle Übungsarten und Mini-Prüfungen, danach Lernplan, Profil und Zurücksetzen';

export default async function ({ newPage, check, fail, log }) {
  // Alle Lektionen sind erledigt, ihre Karteikarten sind heute fällig
  const lessons = Object.fromEntries(
    FKS.flatMap((f) => f.data.lessons.map((l) => [`${f.id}:${l.id}`, { sec: l.sections.length, done: TODAY }])),
  );
  const srs = Object.fromEntries(
    FKS.flatMap((f) => f.data.cards.map((c) => [`c:${f.id}:${c.id}`, { due: TODAY, reps: 0 }])),
  );
  const p = await newPage({ state: { ...START, lessons, srs } });

  /** XP von heute aus dem Punktestand in der Seitenleiste */
  const badgeXp = async (pg) =>
    Number((await text(pg, '.score-badge .sb-goal .sb-row span:last-child')).split('/')[0].trim());
  /** Gesamtpunkte [erreicht, Maximum] aus der Seitenleiste */
  const badgeTotal = async (pg) =>
    (await text(pg, '.score-badge .sb-num'))
      .replace(/\./g, '')
      .split('/')
      .map((x) => Number(x.trim()));
  for (const r of ['/', '/lernen', '/lernen/fk01/l1', '/ueben', '/pruefung', '/plan', '/profil']) {
    await go(p, r);
    const visible = await p.$eval('.score-badge', (e) => !!e.offsetParent).catch(() => false);
    const [earned, max] = await badgeTotal(p);
    check(visible && max > 0 && earned >= 0 && earned <= max, `Punktestand in der Seitenleiste sichtbar: ${r}`);
  }
  await go(p, '/');
  await p.reload({ waitUntil: 'networkidle0' });
  check(!(await p.$('.sb-gain')), 'Neuladen zeigt keine neuen Punkte an');
  let gainShown = false;
  async function runPractice(tile, { wrongEvery = 0 } = {}) {
    await go(p, '/ueben');
    await clickText(p, tile);
    let n = 0;
    let wrongCount = 0;
    let points = 0;
    let max = null;
    const panelPoints = async () => (await text(p, '.score-panel .sp-num')).replace(/\s+/g, '');
    const xpBefore = await badgeXp(p);
    const totalBefore = (await badgeTotal(p))[0];
    for (let k = 0; k < 60; k++) {
      if (await p.$('.score')) break;
      max ??= (await panelPoints()).split('/')[1];
      if (await p.$('.card')) {
        await clickText(p, 'Antwort zeigen', '.stage');
        await clickText(p, 'Gut', '.stage');
        n++;
        points += 1;
        if (!(await p.$('.score')) && (await panelPoints()) !== `${points}/${max}`)
          fail(`${tile}: Punktestand nach Karte ${n} falsch (${await panelPoints()}, erwartet ${points}/${max})`);
        continue;
      }
      const wrong = wrongEvery && n % wrongEvery === 0;
      const q = QUESTIONS.get(norm(await text(p, '.stage .qt')));
      const fb = await answer(p, '.stage', { wrong });
      if (wrong) wrongCount++;
      else if (!fb.startsWith('Richtig')) fail(`${tile}: ${fb.slice(0, 80)}`);
      if (!wrong) points += q.lv;
      n++;
      if ((await panelPoints()) !== `${points}/${max}`)
        fail(`${tile}: Punktestand nach Aufgabe ${n} falsch (${await panelPoints()}, erwartet ${points}/${max})`);
      const nextBtn = (await p.$$('.stage > .row .btn')).at(-1);
      await nextBtn.click();
      await sleep(50);
    }
    const score = await text(p, '.score');
    if (!score.includes(`${points} von ${max} Punkten`)) fail(`${tile}: Punkte in der Auswertung falsch (${score})`);
    const gained = Number(score.match(/\+(\d+) XP/)?.[1] ?? NaN);
    if ((await badgeXp(p)) !== xpBefore + gained)
      fail(`${tile}: Punkte in der Seitenleiste nicht um ${gained} XP gestiegen (${xpBefore} → ${await badgeXp(p)})`);
    const totalAfter = (await badgeTotal(p))[0];
    if (totalAfter > totalBefore) gainShown ||= !!(await p.$('.sb-gain'));
    if (totalAfter < totalBefore) fail(`${tile}: Gesamtpunkte sind gesunken`);
    if (tile === 'Aufgabenmix' && !wrongEvery && totalAfter <= totalBefore)
      fail(`${tile}: Gesamtpunkte sind nach richtig gelösten Aufgaben nicht gestiegen`);
    log(`  ${tile}: ${n} Aufgaben/Karten, Ergebnis ${score}`);
    return { n, score, wrongCount };
  }
  for (const t of ['Aufgabenmix', 'Rechentrainer', 'Karteikarten', 'Fällige Wiederholungen']) {
    const r = await runPractice(t);
    check(r.n > 0 && /\+\d+ XP/.test(r.score), `${t} läuft bis zur Auswertung`);
  }
  {
    const r = await runPractice('Aufgabenmix', { wrongEvery: 2 });
    check(r.wrongCount > 0, 'falsche Antworten im Aufgabenmix werden gezählt');
    await go(p, '/ueben');
    const weak = await p.$$eval('.tile', (x) => x.find((t) => t.textContent.includes('Schwächen'))?.disabled);
    check(weak === false, '„Schwächen trainieren“ wird nach Fehlern freigeschaltet');
    const w = await runPractice('Schwächen trainieren');
    check(w.n > 0, 'Schwächen trainieren läuft');
  }

  check(gainShown, 'neue Punkte erscheinen kurz als „+N“');

  for (const f of FKS) {
    await go(p, '/pruefung');
    await clickText(p, `Mini-Prüfung ${f.nr}`);
    await p.waitForSelector('.clock');
    check(/^(30:00|29:5\d)$/.test(await text(p, '.clock')), `Prüfung ${f.nr}: Timer startet bei 30 Minuten`);
    const n = (await p.$$('.jump button')).length;
    const nums = [];
    let maxPts = 0;
    let lost = 0;
    const panel = await text(p, '.score-panel');
    check(
      panel.includes('–') && panel.includes('nach der Abgabe'),
      'Prüfung: Punkte erst nach der Abgabe, Höchstpunktzahl sichtbar',
    );
    for (let k = 0; k < n; k++) {
      await (await p.$$('.jump button'))[k].click();
      await sleep(40);
      const qt = await text(p, '.stage .qt');
      const q = QUESTIONS.get(norm(qt));
      nums.push(q.type);
      maxPts += q.lv;
      if (k === 0) lost = q.lv;
      await answer(p, '.stage', { wrong: k === 0 });
      check(!(await p.$('.stage .res')), `Aufgabe ${k + 1}: keine Rückmeldung während der Prüfung`);
    }
    check(n === 15 && nums.filter((t) => t === 'num').length >= 4, `15 Aufgaben, davon mindestens 4 Rechenaufgaben`);
    check(
      (await text(p, '.score-panel .sp-num')).replace(/\s+/g, '') === '–/' + maxPts,
      'Seitenleiste zeigt die Höchstpunktzahl der Prüfung',
    );
    await clickText(p, 'Abgeben', '.sbar');
    check((await text(p, '.confirm')).includes('Wirklich abgeben'), 'Abgabe muss bestätigt werden');
    await clickText(p, 'Abgeben', '.confirm');
    await p.waitForSelector('.score');
    const score = await text(p, '.score');
    const pct = Math.round(((maxPts - lost) / maxPts) * 100);
    check(
      score.includes(`${maxPts - lost} von ${maxPts} Punkten`) && score.includes(`${pct} %`),
      `Auswertung ${f.nr}: Punkte nach Schwierigkeit, eine Aufgabe falsch = ${pct} % (${score})`,
    );
    check((await p.$$('.review li')).length === 15, 'alle Aufgaben mit Lösung in der Auswertung');
  }
  await go(p, '/pruefung');
  check((await p.$$('table.t tbody tr')).length === FKS.length, 'Ergebnisse in der Tabelle gespeichert');

  await go(p, '/plan');
  const setVal = async (sel, v) =>
    p.$eval(
      sel,
      (e, v) => {
        const proto = e.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(proto, 'value').set.call(e, v);
        e.dispatchEvent(new Event(e.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
      },
      v,
    );
  check(
    (await p.$$('.fkp')).length === 7 && (await p.$$('.weeks li')).length > 5,
    'Zeitplan für 7 Fragenkomplexe und Wochenliste',
  );
  await setVal('[name=mins]', '15');
  await sleep(100);
  check(
    (await p.$eval('.psum', (e) => e.className)).match(/warn|bad|ok/) !== null,
    'Zusammenfassung reagiert auf Lernzeit',
  );
  await setVal('[name=date]', '2020-01-01');
  await sleep(100);
  check((await text(p, '.err')).includes('Zukunft'), 'Datum in der Vergangenheit wird abgelehnt');
  await setVal('[name=date]', EXAM);
  await setVal('[name=mins]', '0');
  await sleep(800);
  check(
    (await p.evaluate(() => JSON.parse(localStorage.getItem('ap1-state-v1')).exam.mins)) === 0,
    'Änderungen werden automatisch gespeichert',
  );

  await go(p, '/profil');
  check((await p.$$('.badge.got')).length >= 5, `Erfolge sichtbar (${(await p.$$('.badge.got')).length})`);
  await clickText(p, 'Meine Daten anzeigen');
  await sleep(150);
  const exported = await p.$eval('textarea', (e) => e.value);
  check(JSON.parse(exported).v === 1, 'Export zeigt gültige Daten');
  await clickText(p, 'Alles zurücksetzen');
  await clickText(p, 'Ja, zurücksetzen');
  await sleep(200);
  check(
    (await text(p, 'dialog[open] h2')).includes('Willkommen'),
    'nach dem Zurücksetzen: Frage nach dem Prüfungsdatum',
  );
  const after = await p.evaluate(() => JSON.parse(localStorage.getItem('ap1-state-v1')));
  check(after.xp === 0 && Object.keys(after.lessons).length === 0, 'Fortschritt vollständig gelöscht');
}
