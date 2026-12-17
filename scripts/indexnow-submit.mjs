import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';

const HOST = 'kexueonlinerank.blog';
const KEY = '7f9c2a4e8b1d603f5c8a2e4b9d107e3a';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const STATE_FILE = '.indexnow-state.json';

function walkHtml(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkHtml(p, out);
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

if (!fs.existsSync('dist')) {
  console.error('dist/ 目录不存在，请先执行 npm run build');
  process.exit(1);
}

const prev = fs.existsSync(STATE_FILE) ? JSON.parse(fs.readFileSync(STATE_FILE, 'utf8')) : {};
const next = {};
const changedUrls = [];

for (const file of walkHtml('dist')) {
  let route = file.replace(/^dist/, '').replace(/\\/g, '/');
  if (route === '/index.html') route = '/';
  else if (route.endsWith('/index.html')) route = route.slice(0, -'index.html'.length);
  if (route === '/404.html' || route === '/search/') continue;

  const url = `https://${HOST}${route}`;
  const hash = crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
  next[url] = hash;
  if (prev[url] !== hash) changedUrls.push(url);
}

for (const oldUrl of Object.keys(prev)) {
  if (!next[oldUrl]) changedUrls.push(oldUrl);
}

console.log(`IndexNow 差异检测完成：总可索引页 ${Object.keys(next).length}，本次变更/新增/删除 URL 共 ${changedUrls.length} 条。`);

if (process.argv.includes('--submit') && changedUrls.length > 0) {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: changedUrls }),
  });
  console.log(`IndexNow API 响应状态: ${res.status}`);
  if (res.ok) fs.writeFileSync(STATE_FILE, JSON.stringify(next, null, 2), 'utf8');
} else {
  console.log('提示：当前为本地演练模式（未向公网提交，生产部署后可执行 node scripts/indexnow-submit.mjs --submit）。');
}
