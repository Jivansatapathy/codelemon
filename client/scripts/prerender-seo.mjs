/* Runs after `vite build`. Writes one HTML file per known route with its own
   title, meta tags and JSON-LD (for crawlers that do not run JavaScript), plus
   sitemap.xml and llms.txt. */
import { readFile, writeFile } from 'node:fs/promises';
import { SITE, PAGES, getSeo, headTags, absoluteUrl } from '../src/data/seo.js';

const dist = new URL('../dist/', import.meta.url);
const template = await readFile(new URL('index.html', dist), 'utf8');
const block = /<!--seo:start-->[\s\S]*<!--seo:end-->/;
if (!block.test(template)) throw new Error('SEO markers missing from index.html');

const escape = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const render = (seo) => {
  const tags = headTags(seo).map(([tag, attrs, text]) => {
    const open = `<${tag} ${Object.entries(attrs).map(([k, v]) => `${k}="${escape(v)}"`).join(' ')} data-seo`;
    return tag === 'script' ? `${open}>${text}</script>` : `${open} />`;
  });
  return [`<title>${escape(seo.title)}</title>`, ...tags].join('\n    ');
};

const write = (name, content) => writeFile(new URL(name, dist), content);

// app.html is the fallback for routes without their own file (blog posts,
// admin, ...). It keeps the generic head, with no canonical URL.
await write('app.html', template);

for (const path of Object.keys(PAGES)) {
  const file = path === '/' ? 'index.html' : `${path.slice(1)}.html`;
  await write(file, template.replace(block, () => render(getSeo(path))));
}

await write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(PAGES).map((path) => `  <url><loc>${absoluteUrl(path)}</loc></url>`).join('\n')}
</urlset>
`);

const list = (filter) => Object.entries(PAGES)
  .filter(filter)
  .map(([path, p]) => `- [${p.label}](${absoluteUrl(path)}): ${p.description}`)
  .join('\n');

await write('llms.txt', `# ${SITE.name}

> ${SITE.description}

## Services
${list(([, p]) => p.service)}

## Company and resources
${list(([, p]) => !p.service)}

## Contact
- Email: ${SITE.email}
- Phone: ${SITE.phones.join(', ')}
- Address: ${Object.values(SITE.address).join(', ')}
${SITE.sameAs.map((url) => `- ${url}`).join('\n')}
`);

console.log(`SEO: prerendered ${Object.keys(PAGES).length} pages, sitemap.xml and llms.txt`);
