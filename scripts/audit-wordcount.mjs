import fs from 'node:fs';
import path from 'node:path';

const MIN_CHARS = 10000;
const CONTENT_DIRS = ['src/content/research', 'src/content/guides'];

function countHanzi(text) {
  const matches = text.match(/[\u4e00-\u9fff]/g);
  return matches ? matches.length : 0;
}

function stripFrontmatter(md) {
  return md.replace(/^---[\s\S]*?---\s*/, '');
}

function extractProseFromHtml(html) {
  const match = html.match(/<div class="ceramic-pod prose-pod"[^>]*>([\s\S]*?)<\/div>\s*<section class="ceramic-pod extra-pod"/);
  const target = match ? match[1] : html;
  return target.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<[^>]+>/g, ' ');
}

let hasFailure = false;
const results = [];

for (const dir of CONTENT_DIRS) {
  if (!fs.existsSync(dir)) continue;
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md'));
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const raw = fs.readFileSync(fullPath, 'utf8');
    const body = stripFrontmatter(raw);
    const rawHanzi = countHanzi(body);

    const section = dir.includes('research') ? 'research' : 'guides';
    const slug = file.replace(/\.md$/, '');
    const htmlPath = path.join('dist', section, slug, 'index.html');
    let htmlHanzi = null;
    if (fs.existsSync(htmlPath)) {
      const html = fs.readFileSync(htmlPath, 'utf8');
      htmlHanzi = countHanzi(extractProseFromHtml(html));
    }

    const passRaw = rawHanzi >= MIN_CHARS;
    const passHtml = htmlHanzi === null ? true : htmlHanzi >= MIN_CHARS;
    if (!passRaw || !passHtml) hasFailure = true;

    results.push({
      file: fullPath.replace(/\\/g, '/'),
      rawHanzi,
      htmlHanzi,
      pass: passRaw && passHtml,
    });
  }
}

console.log('=== 科学上网榜 · 万字正文双重审计 (Raw Markdown + Production HTML) ===');
console.log(`强制标准: >= ${MIN_CHARS} 有效中文汉字`);
for (const r of results) {
  const htmlInfo = r.htmlHanzi !== null ? `${r.htmlHanzi} 汉字` : '未构建HTML';
  console.log(`[${r.pass ? 'PASS' : 'FAIL'}] ${r.file} | Raw: ${r.rawHanzi} 汉字 | HTML: ${htmlInfo}`);
}
console.log(`已发布长文总数: ${results.length} 篇 | 长期建设目标: 120 篇 (待完成: ${120 - results.length} 篇)`);

if (hasFailure) {
  console.error('审计失败：存在未达到 10,000 有效中文汉字标准的正式文章！');
  process.exit(1);
}
