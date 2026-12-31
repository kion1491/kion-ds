// 문서 사이트의 패턴 목록에 보이는 그림 — demo/public/shots/<이름>-<모드>.jpg
// 패턴의 모양을 바꾼 뒤 한 번: npm run demo:build && npm run shots (playwright가 있어야 한다). 이름을 적으면 그것만
const { chromium } = require('playwright'); const { readFileSync, mkdirSync } = require('node:fs'); const { join } = require('node:path');
const root = join(__dirname, '..'); const out = join(root, 'demo/public/shots'); mkdirSync(out, { recursive: true });
const only = process.argv.slice(2); const VIEW = { 'quick-add': 'open', states: 'loading' };
const jobs = JSON.parse(readFileSync(join(root, 'demo/patterns.gen.json'), 'utf8')).patterns.map((p) => p.slug).filter((s) => !only.length || only.includes(s)).flatMap((s) => ['light', 'dark'].map((mode) => [s, mode]));
(async () => {
  const browser = await chromium.launch({ ignoreDefaultArgs: ['--hide-scrollbars'] }) /* 막대 자리까지 실제와 같게 — 숨기면 창의 오른쪽 여백이 좁아 보인다 */;
  await Promise.all([0, 1, 2, 3].map(async () => {
    for (let job; (job = jobs.shift());) {
      const [slug, mode] = job; const page = await browser.newPage({ viewport: { width: 1200, height: 750 } });
      await page.clock.setFixedTime(new Date('2026-12-29T10:00:00+09:00'));
      await page.goto(`file://${root}/demo-dist/index.html?frame=screen-${slug}&theme=${mode}${VIEW[slug] ? `&v=${VIEW[slug]}` : ''}`); await page.waitForTimeout(500);
      // 두 배 화면에서도 또렷하게 720 폭으로 줄여 담는다
      const png = (await page.screenshot()).toString('base64');
      const jpg = await page.evaluate(async (src) => { const img = new Image(); img.src = `data:image/png;base64,${src}`; await img.decode(); const c = document.createElement('canvas'); c.width = 720; c.height = 450; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0, 720, 450); return c.toDataURL('image/jpeg', 0.82).split(',')[1]; }, png);
      require('node:fs').writeFileSync(join(out, `${slug}-${mode}.jpg`), Buffer.from(jpg, 'base64')); await page.close();
    }
  }));
  await browser.close(); console.log('demo/public/shots 새로 찍음');
})();
