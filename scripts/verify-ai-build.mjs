import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const pages = [
  { route: 'index.html', locale: 'es', headline: 'Lleva la IA', service: 'Identifica oportunidades' },
  { route: 'en/index.html', locale: 'en', headline: 'Bring AI', service: 'Find the right opportunity' },
];

for (const { route, locale, headline, service } of pages) {
  test(`built ${locale} page renders AI business section, navigation and safe contact CTAs`, () => {
    const html = readFileSync(new URL(`../dist/${route}`, import.meta.url), 'utf8');

    assert.match(html, /<section\b[^>]*id="ia-negocios"/, 'AI section must be rendered');
    assert.match(html, /href="#ia-negocios"/, 'desktop/mobile navigation must reach AI section');
    assert.ok(html.includes(headline), `Missing ${locale} headline`);
    assert.ok(html.includes(service), `Missing ${locale} service description`);
    assert.match(html, /href="https:\/\/wa\.me\/[0-9]+\?text=/, 'WhatsApp CTA must be available');
    assert.match(html, /href="#contacto"/, 'fallback contact CTA must exist');
    const sections = [...html.matchAll(/<section\b[^>]*\bid="([^"]+)"[^>]*>/g)].map((match) => match[1]);
    const quick = locale === 'en' ? 'quick-answers' : 'respuestas-rapidas';
    const quickIndex = sections.indexOf(quick);
    assert.ok(quickIndex >= 0, 'Quick answers must be rendered');
    assert.deepEqual(sections.slice(quickIndex, quickIndex + 3), [quick, 'stack', 'contacto'],
      'Stack must be between quick answers and contact');
    assert.equal(sections.filter((id) => id === 'stack').length, 1, 'Stack must be rendered once');
    assert.ok(sections.indexOf('ia-negocios') < quickIndex, 'AI section must remain before quick answers');
    assert.match(html, /href="#stack"/, 'Navigation must reach restored Stack');
  });
}

test('bilingual case studies offer canonical citations and Spanish project resources', () => {
  for (const section of ['proyectos', 'en/projects']) {
    for (const slug of ['probike', 'ponia', 'licitabot', 'query-converter-ai']) {
      const route = section + '/' + slug + '/';
      const html = readFileSync(new URL('../dist/' + route + 'index.html', import.meta.url), 'utf8');
      assert.equal(html.match(/data-case-action="guide"/g)?.length, 2, route);
      assert.match(html, /id="copy-case"/);
      const text = html.match(/id="citation"[^>]*>([^<]+)</)?.[1];
      assert.ok(text?.endsWith('https://legongoraek.me/' + route), route);
    }
  }
});

test('both resource directories match the downloadable links and include all four cases', () => {
  for (const dir of ['recursos', 'en/resources']) {
    const root = new URL('../dist/' + dir + '/', import.meta.url);
    const html = readFileSync(new URL('index.html', root), 'utf8');
    const links = readFileSync(new URL('links.md', root), 'utf8');
    const urls = [...links.matchAll(/\]\((https:[^)]+)\)/g)].map(m => m[1]);
    assert.equal(new Set(urls).size, 4);
    for (const url of urls) assert.ok(html.includes('href="' + url + '"'));
    assert.ok(html.includes('href="https://legongoraek.me/' + dir + '/"'));
    for (const slug of ['probike','ponia','licitabot','query-converter-ai']) {
      assert.ok(html.includes('id="' + slug + '"'));
    }
  }
});
