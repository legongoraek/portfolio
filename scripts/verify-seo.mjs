import { existsSync, readFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';

const rootUrl = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, rootUrl), 'utf8');

const layout = read('src/layouts/Layout.astro');
const config = read('astro.config.mjs');

assert.match(config, /site:\s*['"]https:\/\/legongoraek\.me['"]/);
assert.doesNotMatch(config, /luisenriquegongoraek\.com/);

assert.match(layout, /rel="canonical"/);
assert.match(layout, /name="robots"/);
assert.match(layout, /name="twitter:card"/);
assert.match(layout, /property="og:locale"/);
assert.match(layout, /application\/ld\+json/);
assert.match(layout, /https:\/\/legongoraek\.me/);
assert.doesNotMatch(layout, /luisenriquegongoraek\.com/);
assert.match(layout, /#person/);
assert.match(layout, /ProfilePage/);
assert.match(layout, /WebSite/);
assert.match(layout, /knowsLanguage/);

for (const path of ['public/robots.txt', 'public/sitemap.xml', 'public/llms.txt']) {
  assert.ok(existsSync(new URL(path, rootUrl)), `${path} must exist`);
}

assert.match(read('public/robots.txt'), /Sitemap:\s*https:\/\/legongoraek\.me\/sitemap\.xml/);
assert.match(read('public/sitemap.xml'), /<loc>https:\/\/legongoraek\.me\/<\/loc>/);
assert.match(read('public/llms.txt'), /Luis Enrique Góngora Ek/);
assert.match(read('public/llms.txt'), /https:\/\/github\.com\/legongoraek/);
assert.match(read('public/robots.txt'), /User-agent:\s*OAI-SearchBot[\s\S]*Allow:\s*\//);
for (const project of ['WhatsBot', 'Moments', 'LicitaBot', 'MapUniversity']) {
  assert.match(read('public/llms.txt'), new RegExp(project));
}
assert.match(read('src/components/QuickAnswers.astro'), /What does Luis Enrique/);
assert.match(read('src/components/QuickAnswers.astro'), /¿Qué desarrolla Luis Enrique/);

// Built pages: the FAQPage JSON-LD must exist and every answer must be visible.
for (const page of ['dist/index.html', 'dist/en/index.html']) {
  if (!existsSync(new URL(page, rootUrl))) continue;
  const html = read(page);
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const faq = blocks.find((b) => b['@type'] === 'FAQPage');
  assert.ok(faq && faq.mainEntity.length >= 3, `${page}: FAQPage JSON-LD missing`);
  const visible = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
  for (const q of faq.mainEntity) assert.ok(visible.includes(q.acceptedAnswer.text), `${page}: answer not visible: ${q.name}`);
}

console.log('SEO/GEO verification passed');
