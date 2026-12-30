// Merkliste: vormerken, überspringen, wiederfinden, entfernen
import { answer, clickText, go, text, FKS, START } from '../helpers.mjs';

export const title = 'Merkliste: vormerken, überspringen, wiederfinden, entfernen';

export default async function ({ newPage, check }) {
  {
    const [l1, l2] = FKS[0].data.lessons;
    const p = await newPage({ state: { ...START, lessons: { [`fk01:${l1.id}`]: { sec: 9, done: '2026-12-21' } } } });
    const later = () => p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('ap1-state-v1')).later));
    await go(p, '/merkliste');
    check((await text(p, '.later-empty')).includes('Noch nichts vorgemerkt'), 'leere Merkliste erklärt sich selbst');
    await go(p, `/lernen/fk01/${l2.id}`);
    await clickText(p, 'Für später merken');
    check((await later()).join() === `l:fk01:${l2.id}`, 'Lektion vorgemerkt und gespeichert');
    await go(p, '/');
    check(!(await text(p, '.task.main')).includes(l2.title), '„Weiterlernen“ schlägt eine andere Lektion vor');
    check((await text(p, '.todo')).includes('1 vorgemerkt'), 'Startseite erinnert an die Merkliste');
    await go(p, '/rechnen/raid');
    await clickText(p, 'Für später merken');
    await go(p, '/ueben');
    await clickText(p, 'Aufgabenmix');
    const count = async () => Number((await text(p, '.sbar > span')).split(' von ')[1]);
    const before = await count();
    await clickText(p, 'Für später merken', '.stage');
    const skipped = await text(p, '.stage .qt');
    await clickText(p, 'Überspringen', '.stage');
    check(
      (await count()) === before - 1 && (await text(p, '.stage .qt')) !== skipped,
      'vorgemerkte Aufgabe lässt sich ohne Antwort überspringen',
    );
    await go(p, '/merkliste');
    check((await p.$$('.later-list li')).length === 3, 'Merkliste zeigt Lektion, Rechenart und Aufgabe');
    await clickText(p, 'Jetzt üben');
    check((await text(p, '.stage .qt')) === skipped, 'vorgemerkte Aufgabe wird geübt');
    await answer(p, '.stage');
    check(!(await text(p, '.stage-head')).includes('Überspringen'), 'nach der Antwort kein Überspringen mehr');
    await clickText(p, 'Vorgemerkt', '.stage');
    check((await later()).length === 2, 'verstandene Aufgabe direkt in der Übung heruntergenommen');
    await go(p, '/merkliste');
    await clickText(p, 'Verstanden');
    await clickText(p, 'Verstanden');
    check((await later()).length === 0, 'mit „Verstanden“ verschwinden die Einträge');
    // letzte Aufgabe überspringen: Auswertung statt leerer Seite
    await go(p, '/ueben');
    await clickText(p, 'Aufgabenmix');
    for (let k = 0; k < before; k++) {
      await clickText(p, 'Für später merken', '.stage');
      await clickText(p, 'Überspringen', '.stage');
    }
    check((await text(p, '.score .big')) === '0 / 0', 'alles übersprungen: Übung endet ohne Fehler');
    await p.close();
  }
}
