// Schreibt die Lizenzhinweise aller Bibliotheken, die in der fertigen App stecken,
// nach public/licenses/third-party.txt (MIT und Apache-2.0 verlangen, dass der Hinweis mitgeliefert wird).
// Läuft automatisch vor jedem Build.
import { execSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dirs = execSync('npm ls --omit=dev --all --parseable --long', { encoding: 'utf8' })
  .split('\n')
  // Optionale Pakete der Entwicklungswerkzeuge meldet npm als überzählig. Sie stecken nicht in der App.
  .filter((line) => !line.includes(':EXTRANEOUS'))
  .map((line) => line.replace(/:(@?[^:@]+)@[^:]*(:.*)?$/, ''))
  .filter((d) => d.includes('node_modules'))
  .filter((d, i, all) => all.indexOf(d) === i)
  .sort();

const parts = ['Lizenzhinweise der in FachByte enthaltenen Bibliotheken', ''];
for (const dir of dirs) {
  const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));
  if (pkg.name.startsWith('@types/')) continue; // nur Typen, nicht in der App enthalten
  const file = existsSync(dir) ? readdirSync(dir).find((f) => /^(license|licence|copying)/i.test(f)) : undefined;
  const text = file ? readFileSync(join(dir, file), 'utf8').trim() : `Lizenz: ${pkg.license}`;
  parts.push('='.repeat(72), `${pkg.name} ${pkg.version} (${pkg.license})`, '='.repeat(72), text, '');
}
writeFileSync('public/licenses/third-party.txt', parts.join('\n'));
console.log(`Lizenzhinweise: ${dirs.length} Pakete`);
