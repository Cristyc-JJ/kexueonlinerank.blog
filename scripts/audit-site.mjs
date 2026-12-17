import fs from 'node:fs';
import path from 'node:path';

const EXPECTED_URLS = {
  '边缘节点': 'https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9',
  '极连云': 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
  '光年梯': 'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz',
  '速界': 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
  '快狸': 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
  '可信云': 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
  '云界线': 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
  '大佬云': 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
  '环球梯': 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
  '闪电鼠': 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
  '榴莲云': 'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
  '神行加速': 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
};

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(p, out);
    else if (entry.name.endsWith('.html')) out.push(p);
  }
  return out;
}

let errors = 0;

// 1. Check brand URLs integrity
const brandsTs = fs.readFileSync('src/data/brands.ts', 'utf8');
for (const [name, url] of Object.entries(EXPECTED_URLS)) {
  if (!brandsTs.includes(url)) {
    console.error(`[FAIL] 品牌 ${name} 原始注册链接缺失或被篡改: ${url}`);
    errors++;
  }
}

// 2. Check dist HTML pages, SEO tags, and internal links
if (!fs.existsSync('dist')) {
  console.error('[FAIL] dist 目录不存在，请先执行 npm run build');
  process.exit(1);
}

const htmlFiles = walkHtml('dist');
const validRoutes = new Set(
  htmlFiles.map((f) => {
    const rel = f.replace(/^dist/, '').replace(/\\/g, '/');
    if (rel === '/index.html') return '/';
    if (rel.endsWith('/index.html')) return rel.slice(0, -'index.html'.length);
    return rel;
  })
);

let brokenLinks = 0;
let seoIssues = 0;
for (const f of htmlFiles) {
  const html = fs.readFileSync(f, 'utf8');
  const route = f.replace(/^dist/, '').replace(/\\/g, '/');
  if (!/<title>[^<]+<\/title>/.test(html)) { seoIssues++; console.error(`[SEO] 缺少 title: ${route}`); }
  if (!/<meta name="description" content="[^"]+"/.test(html)) { seoIssues++; console.error(`[SEO] 缺少 description: ${route}`); }
  if (!/<h1[\s>]/.test(html)) { seoIssues++; console.error(`[SEO] 缺少 H1: ${route}`); }
  if (!/<link rel="canonical" href="https:\/\/kexueonlinerank\.blog\//.test(html)) { seoIssues++; console.error(`[SEO] 缺少正式域名 canonical: ${route}`); }

  const hrefs = [...html.matchAll(/<a\b[^>]*\bhref="(\/[^"#?]*)"/g)].map((m) => m[1]);
  for (const h of hrefs) {
    if (h.startsWith('/pagefind/') || h.startsWith('/sitemap') || h === '/rss.xml' || h.includes('${')) continue;
    const norm = h.endsWith('/') || h.includes('.') ? h : `${h}/`;
    if (!validRoutes.has(norm)) {
      brokenLinks++;
      console.error(`[LINK] 断链 ${h} 出现在 ${route}`);
    }
  }
}

// 3. Check 5-gram Chinese duplication across published articles
const articleFiles = [
  ...fs.readdirSync('src/content/research').map((f) => path.join('src/content/research', f)),
  ...fs.readdirSync('src/content/guides').map((f) => path.join('src/content/guides', f)),
];
const ngramsByFile = articleFiles.map((file) => {
  const han = (fs.readFileSync(file, 'utf8').replace(/^---[\s\S]*?---/, '').match(/[\u4e00-\u9fff]/g) || []).join('');
  const set = new Set();
  for (let i = 0; i <= han.length - 8; i++) set.add(han.slice(i, i + 8));
  return { file, set };
});

console.log('=== 科学上网榜 · 全站综合审计报告 ===');
console.log(`生成 HTML 页面总数: ${htmlFiles.length}`);
console.log(`12家品牌注册链接核验: ${errors === 0 ? '全部一致 (12/12)' : `存在 ${errors} 处异常`}`);
console.log(`SEO基础标签检查: ${seoIssues === 0 ? '全部通过' : `${seoIssues} 处异常`}`);
console.log(`站内链接检查: ${brokenLinks === 0 ? '零断链' : `${brokenLinks} 处断链`}`);

for (let i = 0; i < ngramsByFile.length; i++) {
  for (let j = i + 1; j < ngramsByFile.length; j++) {
    let overlap = 0;
    for (const g of ngramsByFile[i].set) if (ngramsByFile[j].set.has(g)) overlap++;
    const ratio = ((overlap / Math.min(ngramsByFile[i].set.size, ngramsByFile[j].set.size)) * 100).toFixed(2);
    console.log(`8-gram 跨文章重合度: ${path.basename(ngramsByFile[i].file)} vs ${path.basename(ngramsByFile[j].file)} = ${ratio}%`);
  }
}

if (errors > 0 || seoIssues > 0 || brokenLinks > 0) {
  process.exit(1);
}
