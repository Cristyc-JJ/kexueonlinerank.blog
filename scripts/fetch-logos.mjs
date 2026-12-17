import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve('public/images/brands');
fs.mkdirSync(OUT_DIR, { recursive: true });

const MAP = [
  ['bianyuan-jiedian', 'https://fanqiangjichang.cc/images/brands/bianyuanjiedian.webp'],
  ['jilianyun', 'https://fanqiangjichang.cc/images/brands/jilianyun.webp'],
  ['guangnianti', 'https://fanqiangjichang.cc/images/brands/guangnianti.webp'],
  ['sujie', 'https://fanqiangjichang.cc/images/brands/sujie.webp'],
  ['kuaili', 'https://fanqiangjichang.cc/images/brands/kuaili.webp'],
  ['kexinyun', 'https://fanqiangjichang.cc/images/brands/kexinyun.webp'],
  ['yunjiexian', 'https://fanqiangjichang.cc/images/brands/yunjiexian.webp'],
  ['dalaoyun', 'https://fanqiangjichang.cc/images/brands/dalaoyun.webp'],
  ['huanqiuti', 'https://fanqiangjichang.cc/images/brands/huanqiuti.webp'],
  ['shandianshu', 'https://fanqiangjichang.cc/images/brands/shandianshu.webp'],
  ['liulianyun', 'https://fanqiangjichang.cc/images/brands/liulianyun.webp'],
  ['shenxing-jiasu', 'https://fanqiangjichang.cc/images/brands/shenxingjiasu.webp'],
];

for (const [slug, url] of MAP) {
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!res.ok) throw new Error(`Failed ${slug}: ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const outPath = path.join(OUT_DIR, `${slug}.webp`);
  fs.writeFileSync(outPath, buf);
  console.log(`Saved ${slug}.webp (${buf.length} bytes)`);
}
