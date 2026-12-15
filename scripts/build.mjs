import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { basename, dirname, join } from 'node:path';

const sections = [
  { slug: 'soy-agaci', label: 'Soy ağacı' },
  { slug: 'tarihce', label: 'Tarihçe' },
  { slug: 'eserler', label: 'Eserler' },
  { slug: 'vakiflar', label: 'Vakıflar' },
  { slug: 'kaynaklar', label: 'Kaynaklar' },
  { slug: 'iletisim', label: 'İletişim' }
];
const collections = new Set(['eserler', 'vakiflar', 'kaynaklar']);
const layout = await readFile('scripts/layout.html', 'utf8');
const siteTitle = 'Sözügüzel Aile Arşivi';
const turkish = new Intl.Collator('tr');

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

async function readPage(path) {
  const file = await readFile(join('content', path), 'utf8');
  const separator = file.indexOf('\n');
  const metadata = JSON.parse(file.slice(0, separator));
  for (const field of ['title', 'description']) {
    if (typeof metadata[field] !== 'string' || !metadata[field].trim()) {
      throw new Error(`${path} dosyasında ${field} alanı gerekli.`);
    }
  }
  return { ...metadata, body: file.slice(separator + 1).trim() };
}

function createListing(section, entries) {
  return entries.map(({ slug, title, description, label, city }) => `
    <article${city ? ` data-place="${escapeHtml(city)}"` : ''}>
      ${label ? `<p class="label">${escapeHtml(label)}</p>` : ''}
      <h${section === 'kaynaklar' ? 2 : 3}><a href="/${section}/${slug}/">${escapeHtml(title)}</a></h${section === 'kaynaklar' ? 2 : 3}>
      <p>${escapeHtml(description)}</p>
    </article>`).join('\n');
}

function createFilters(entries) {
  const cities = [...new Set(entries.map((entry) => entry.city).filter(Boolean))].sort(turkish.compare);
  return cities.map((city) => `<button type="button" data-city="${escapeHtml(city)}" aria-pressed="false">${escapeHtml(city)}</button>`).join('\n        ');
}

async function writePage(path, section, page) {
  const nav = sections.map(({ slug, label }) => {
    const current = slug === section ? ` aria-current="${path === `dist/${section}/index.html` ? 'page' : 'location'}"` : '';
    return `<a href="/${slug}/"${current}>${label}</a>`;
  }).join('');
  const title = path === 'dist/index.html' ? siteTitle : `${page.title} · ${siteTitle}`;
  const fields = { title: escapeHtml(title), description: escapeHtml(page.description), nav };
  const html = layout.replace(/\{\{(title|description|nav)\}\}|<!-- content -->/g, (_, key) => key ? fields[key] : page.body);
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, html);
}

await rm('dist', { recursive: true, force: true });
await cp('public', 'dist', { recursive: true });
await writePage('dist/index.html', '', await readPage('index.html'));
await writePage('dist/404.html', '', {
  title: 'Sayfa bulunamadı',
  description: 'Sözügüzel Aile Arşivi sayfa bulunamadı.',
  body: '<section class="section container page"><h1>Sayfa bulunamadı</h1><p><a href="/">Arşivin ana sayfasına dön</a></p></section>'
});

for (const { slug: section, label } of sections) {
  const page = await readPage(`${section}/index.html`);
  if (collections.has(section)) {
    const files = await readdir(join('content', section));
    const entries = [];
    for (const file of files) {
      if (file === 'index.html' || !file.endsWith('.html')) continue;
      const slug = basename(file, '.html');
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error(`Geçersiz kayıt adı: ${file}`);
      const entry = await readPage(`${section}/${file}`);
      entries.push({ ...entry, slug });
      const body = `
    <article class="section container entry">
      <p class="breadcrumb"><a href="/${section}/">${label}</a></p>
      ${entry.label ? `<p class="eyebrow"><span></span>${escapeHtml(entry.label)}</p>` : ''}
      <h1>${escapeHtml(entry.title)}</h1>
      <p class="entry-intro">${escapeHtml(entry.description)}</p>
      <div class="entry-body">${entry.body}</div>
    </article>`;
      await writePage(`dist/${section}/${slug}/index.html`, section, { ...entry, body });
    }
    entries.sort((a, b) => (a.order ?? 100) - (b.order ?? 100) || turkish.compare(a.title, b.title));
    page.body = page.body.replace(/\{\{(listing|filters)\}\}/g, (_, key) =>
      key === 'listing' ? createListing(section, entries) : createFilters(entries));
  }
  await writePage(`dist/${section}/index.html`, section, page);
}

if (process.env.CF_PAGES === '1') {
  await writeFile('dist/_redirects', '/* https://sozuguzel.vercel.app/:splat 302\n');
}
