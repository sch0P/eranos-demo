import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const css = readFileSync(new URL('../style.css', import.meta.url), 'utf8');

test('style.css définit --fond et --texte pour le mode sombre', () => {
  const debut = css.search(/@media\s*\(\s*prefers-color-scheme\s*:\s*dark\s*\)\s*\{/);
  assert.notEqual(debut, -1, 'bloc @media (prefers-color-scheme: dark) absent');

  // Extrait le contenu du bloc @media en suivant les accolades.
  const ouverture = css.indexOf('{', debut);
  let profondeur = 0;
  let fin = ouverture;
  for (; fin < css.length; fin++) {
    if (css[fin] === '{') profondeur++;
    else if (css[fin] === '}' && --profondeur === 0) break;
  }
  const bloc = css.slice(ouverture + 1, fin);

  assert.match(bloc, /--fond\s*:\s*[^;]+;/);
  assert.match(bloc, /--texte\s*:\s*[^;]+;/);
});
