import fs from 'node:fs';
import path from 'node:path';

fs.mkdirSync('reports', { recursive: true });

function countHanzi(text) {
  const m = text.match(/[\u4e00-\u9fff]/g);
  return m ? m.length : 0;
}

function walkHtml(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkHtml(p, out);
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

// 1. Baseline article wordcount
const articleDirs = ['src/content/research', 'src/content/guides'];
const wordRows = ['file,section,slug,raw_hanzi,html_hanzi,status'];
let totalRaw = 0;

for (const dir of articleDirs) {
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.md'))) {
    const full = path.join(dir, f);
    const raw = fs.readFileSync(full, 'utf8').replace(/^---[\s\S]*?---\s*/, '');
    const rawHanzi = countHanzi(raw);
    totalRaw += rawHanzi;
    const sec = dir.includes('research') ? 'research' : 'guides';
    const slug = f.replace(/\.md$/, '');
    const htmlPath = path.join('dist', sec, slug, 'index.html');
    let htmlHanzi = 0;
    if (fs.existsSync(htmlPath)) {
      const html = fs.readFileSync(htmlPath, 'utf8');
      const m = html.match(/<div class="ceramic-pod prose-pod"[^>]*>([\s\S]*?)<\/div>\s*<section class="ceramic-pod extra-pod"/);
      const prose = (m ? m[1] : '').replace(/<[^>]+>/g, ' ');
      htmlHanzi = countHanzi(prose);
    }
    wordRows.push(`${full.replace(/\\/g, '/')},${sec},${slug},${rawHanzi},${htmlHanzi},${rawHanzi >= 10000 ? 'PASS' : 'FAIL'}`);
  }
}
fs.writeFileSync('reports/article-wordcount-before.csv', wordRows.join('\n') + '\n', 'utf8');

// 2. Baseline full content inventory
const htmlFiles = walkHtml('dist');
const invRows = ['url_path,indexable,in_sitemap'];
const sitemapXml = fs.existsSync('dist/sitemap-0.xml') ? fs.readFileSync('dist/sitemap-0.xml', 'utf8') : '';
for (const f of htmlFiles) {
  let route = f.replace(/^dist/, '').replace(/\\/g, '/');
  if (route === '/index.html') route = '/';
  else if (route.endsWith('/index.html')) route = route.slice(0, -'index.html'.length);
  const html = fs.readFileSync(f, 'utf8');
  const noindex = /<meta name="robots" content="noindex/.test(html);
  const inSitemap = sitemapXml.includes(`https://kexueonlinerank.blog${route}<`);
  invRows.push(`${route},${!noindex},${inSitemap}`);
}
fs.writeFileSync('reports/content-inventory-before.csv', invRows.join('\n') + '\n', 'utf8');

console.log(`Baseline captured: ${wordRows.length - 1} articles (${totalRaw} raw Hanzi), ${htmlFiles.length} HTML pages.`);
