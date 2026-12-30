// Sprachauswahl und Übersetzung (simulierte Browser-Übersetzung)
import { answer, clickText, go, norm, sleep, text, START } from '../helpers.mjs';

export const title = 'Sprachauswahl und Übersetzung (simulierte Browser-Übersetzung)';

export default async function ({ newPage, check }) {
  {
    const t = await newPage({ state: { ...START, lang: '' }, translator: true });
    await go(t, '/');
    await t.select('dialog[open] select', 'en');
    await clickText(t, 'Weiter · Continue');
    await sleep(600);
    check((await text(t, '.nav a:nth-child(2) span')).startsWith('EN⟨'), 'Navigation wird übersetzt');
    check(!(await text(t, '.big')).includes('EN⟨'), 'Zahlen im Countdown bleiben unverändert');
    await go(t, '/lernen/fk01/l1');
    await sleep(800);
    const lead = await text(t, '#sec0 .body p');
    check(lead.includes('EN⟨'), 'Lerninhalt wird übersetzt');
    const chip = await t.$('.de-terms');
    check(!!chip, 'Fachbegriffe bleiben zusätzlich auf Deutsch sichtbar');
    const fb = await answer(t, '#sec0 .check');
    check(norm(fb).startsWith('RICHTIG.'), `Antworten werden auch übersetzt richtig bewertet (${fb.slice(0, 40)})`);
    await t.select('.sidelang select', 'de');
    await sleep(400);
    check(
      !(await text(t, '#sec0 .body')).includes('EN⟨') && !(await text(t, '.nav')).includes('EN⟨'),
      'zurück auf Deutsch: Originaltext wiederhergestellt',
    );
    check((await t.evaluate(() => document.documentElement.lang)) === 'de', 'Sprachattribut der Seite stimmt');
    await t.close();
  }
  {
    const t = await newPage({ state: { ...START, lang: 'ml' } });
    await go(t, '/profil');
    await sleep(300);
    check(
      (await text(t, '.langmsg')).includes('Übersetzung deines Browsers'),
      'ohne Übersetzungsfunktion: Anleitung für Browser-Übersetzung',
    );
    await t.close();
  }
}
