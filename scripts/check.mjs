/** After `npm run build`: every page has its tags, its data parses, and every internal link lands somewhere. */
import { existsSync, readFileSync, globSync } from 'node:fs';

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const problems = [];
const pages = globSync('out/**/index.html').map((file) => ({ file: file.replaceAll('\\', '/'), html: readFileSync(file, 'utf8') }));
const seen = new Map();
for (const { file, html } of pages) {
  if (/out\/(404|_not-found)\//.test(file)) continue;
  const fail = (what) => problems.push(`${file}: ${what}`);
  const one = (pattern, name) => {
    const found = [...html.matchAll(pattern)];
    if (found.length !== 1) fail(`${found.length} × ${name}`);
    return found[0]?.[1] ?? '';
  };
  for (const [name, text] of [['title', one(/<title>(.*?)<\/title>/g, 'title')], ['description', one(/<meta name="description" content="(.*?)"/g, 'description')]]) {
    if (seen.has(text)) fail(`same ${name} as ${seen.get(text)}`);
    seen.set(text, file);
  }
  one(/<h1[ >]/g, 'h1');
  one(/rel="canonical" href="(.*?)"/g, 'canonical');
  one(/property="og:image" content="(.*?)"/g, 'og:image');
  for (const [, data] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)) JSON.parse(data);
  for (const [, href] of html.matchAll(/<a [^>]*?href="([^"]*)"/g)) {
    if (/^(https?:|mailto:)/.test(href)) continue;
    const [path, id] = href.split('#');
    if (path && !path.startsWith(`${base}/`)) { fail(`relative or unbased link ${href}`); continue; }
    const target = path ? `out${path.slice(base.length)}${path.endsWith('/') ? 'index.html' : ''}` : file;
    if (!existsSync(target)) fail(`dead link ${href}`);
    else if (id && !readFileSync(target, 'utf8').includes(`id="${id}"`)) fail(`dead anchor ${href}`);
  }
}
for (const file of ['sitemap.xml', 'robots.txt', 'og.png', 'llms.txt', 'install.sh', '404.html']) if (!existsSync(`out/${file}`)) problems.push(`missing ${file}`);
if (pages.length < 8) problems.push(`only ${pages.length} pages`);
console.log(problems.length ? problems.join('\n') : `${pages.length} pages, all good`);
process.exit(problems.length ? 1 : 0);
