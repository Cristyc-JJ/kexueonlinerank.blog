import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const DIST_DIR = path.resolve('dist');
const SHOT_DIR = 'C:\\Users\\Administrator\\.gemini\\antigravity\\brain\\e009e97b-d3ae-4ddc-8e72-92a26e80f10b\\screenshots';
fs.mkdirSync(SHOT_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.xml': 'application/xml',
  '.json': 'application/json',
  '.wasm': 'application/wasm',
};

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  let filePath = path.join(DIST_DIR, urlPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }
  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end('Not Found');
    return;
  }
  const ext = path.extname(filePath);
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
});

const viewports = [320, 375, 390, 414, 768, 1024, 1280, 1440, 1600, 1920];
const routes = [
  '/',
  '/rankings/kexue-shangwang/',
  '/brands/bianyuan-jiedian/',
  '/research/kexue-shangwang-2026-2027-decision-study/',
  '/tools/cost-per-gb/',
  '/tools/compare/',
];

let overflowFailures = 0;
let jsErrors = 0;

try {
  const context = await browser.newContext();
  const page = await context.newPage();

  page.on('pageerror', (err) => {
    jsErrors++;
    console.error('[PAGEERROR]', err.message);
  });

  for (const route of routes) {
    for (const width of viewports) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`http://127.0.0.1:${port}${route}`, { waitUntil: 'networkidle' });
      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth;
      });
      if (overflow) {
        overflowFailures++;
        console.error(`[OVERFLOW] ${route} at ${width}px`);
      }
    }
  }

  // Test V2.0 Hero gauge slider & Telemetry mode switch
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(SHOT_DIR, 'v2-home-desktop.png'), fullPage: false });

  await page.locator('#telemetry-center').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(SHOT_DIR, 'v2-telemetry-desktop.png'), fullPage: false });

  const footerColors = await page.evaluate(() => {
    const f = document.querySelector('footer');
    const s = f ? getComputedStyle(f) : null;
    return s ? { bg: s.backgroundImage || s.backgroundColor, color: s.color } : null;
  });
  console.log('V2 Footer computed colors:', footerColors);

  await page.goto(`http://127.0.0.1:${port}/rankings/kexue-shangwang/`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(SHOT_DIR, 'v2-ranking-desktop.png'), fullPage: false });

  await page.goto(`http://127.0.0.1:${port}/brands/bianyuan-jiedian/`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(SHOT_DIR, 'v2-brand-desktop.png'), fullPage: false });

  await page.goto(`http://127.0.0.1:${port}/research/kexue-shangwang-2026-2027-decision-study/`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(SHOT_DIR, 'v2-article-desktop.png'), fullPage: false });

  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(SHOT_DIR, 'v2-home-mobile-375.png'), fullPage: false });

  console.log(`=== V2.0 浏览器多视口测试完成 ===`);
  console.log(`测试路由数: ${routes.length} | 测试视口数: ${viewports.length} (320-1920px)`);
  console.log(`横向溢出次数: ${overflowFailures} | JS 运行错误: ${jsErrors}`);
} finally {
  await browser.close();
  server.close();
}

if (overflowFailures > 0 || jsErrors > 0) {
  process.exit(1);
}
