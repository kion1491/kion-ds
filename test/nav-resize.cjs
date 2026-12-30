// 왼쪽 메뉴의 폭 — 끌기, 한계, 더블클릭, 키보드, 새로고침 뒤에도 남기, 좁은 화면, 접근성
const { launch, DEMO, axe, settle, finish } = require('./browser.cjs');
(async () => {
  const b = await launch(); let bad = 0; const t = (n, v, x = '') => { if (!v) bad++; console.log(v ? 'ok  ' : 'FAIL', n, v ? '' : JSON.stringify(x)); };
  const errs = [];
  for (const w of [1024, 1440, 2560]) {
    const c = await b.newContext({ viewport: { width: w, height: 900 } }); const p = await c.newPage(); p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => ['error', 'warning'].includes(m.type()) && errs.push(m.text()));
    await p.goto(DEMO + '#/components/split-button'); await p.waitForTimeout(400);
    const bar = p.getByRole('separator', { name: '메뉴 폭' }); const wide = () => p.locator('[data-kion=app-shell] > div > nav').evaluate((e) => e.offsetWidth);
    const over = () => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    const pull = async (dx) => { const r = await bar.boundingBox(); const x = r.x + 3, y = 500; await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + dx / 2, y, { steps: 4 }); await p.mouse.move(x + dx, y, { steps: 4 }); await p.mouse.up(); await p.waitForTimeout(60); };
    t(`${w} 처음 256`, await wide() === 256 && await bar.getAttribute('aria-valuenow') === '256');
    await pull(100); t(`${w} 끌어서 넓힌다`, await wide() === 356 && await bar.getAttribute('aria-valuenow') === '356', await wide()); t(`${w} 가로 넘침 없음`, await over() <= 0);
    t(`${w} 글이 고르기에 걸리지 않는다`, await p.evaluate(() => String(getSelection())) === '');
    t(`${w} 본문이 메뉴 옆에서 시작한다`, await p.evaluate(() => { const n = document.querySelector('[data-kion=app-shell] > div > nav').getBoundingClientRect(), m = document.querySelector('#main').getBoundingClientRect(); return Math.abs(n.right - m.left) < 1; }));
    if (w > 1840) t(`${w} 본문 끝이 헤더 끝과 맞는다`, await p.evaluate(() => { const h = document.querySelector('header > div').getBoundingClientRect(), m = document.querySelector('main > div').getBoundingClientRect(); return m.right <= h.right + 1 && h.right - m.right < 80; }), await p.evaluate(() => [document.querySelector('header > div').getBoundingClientRect().right, document.querySelector('main > div').getBoundingClientRect().right]));
    await p.reload(); await p.waitForTimeout(400); t(`${w} 새로고침해도 남는다`, await wide() === 356, await wide());
    await pull(600); t(`${w} 480에서 멈춘다`, await wide() === 480 && await over() <= 0, await wide()); await pull(-600); t(`${w} 200에서 멈춘다`, await wide() === 200, await wide());
    await bar.dblclick(); await p.waitForTimeout(60); t(`${w} 더블클릭하면 처음 폭`, await wide() === 256, await wide());
    await bar.focus(); await p.keyboard.press('ArrowRight'); t(`${w} 화살표`, await wide() === 272, await wide()); await p.keyboard.press('End'); const end = await wide(); await p.keyboard.press('Home'); const home = await wide(); await p.keyboard.press('Enter'); t(`${w} End · Home · Enter`, end === 480 && home === 200 && await wide() === 256, [end, home, await wide()]);
    await p.reload(); await p.waitForTimeout(300); t(`${w} 되돌린 것도 남는다`, await wide() === 256);
    await pull(150); await p.setViewportSize({ width: 390, height: 844 }); await p.waitForTimeout(200); t(`${w} 좁은 화면에는 손잡이가 없다`, !(await bar.isVisible()) && await over() <= 0);
    if (w === 1440) { await p.setViewportSize({ width: 1440, height: 900 }); await p.addScriptTag({ content: axe() }); for (const m of ['dark', 'light']) { await p.evaluate((m) => { document.documentElement.dataset.theme = m; }, m); await p.waitForTimeout(200); await settle(p); const v = await p.evaluate((dark) => axe.run(document, { rules: { 'label-content-name-mismatch': { enabled: false }, 'color-contrast': { enabled: dark } } }).then((r) => r.violations.map((x) => [x.id, x.nodes[0].html.slice(0, 120)])), m === 'dark'); t(`접근성 ${m}`, !v.length, v); } }
    // 저장된 값이 이상하면 처음 폭
    if (w === 1024) { await p.setViewportSize({ width: 1024, height: 900 }); for (const x of ['abc', '9999', '']) { await p.evaluate((x) => localStorage.setItem('kion-nav-width', x), x); await p.reload(); await p.waitForTimeout(200); t(`저장값 "${x}"은 버린다`, await wide() === 256); } }
    await c.close();
  }
  t('콘솔 오류 없음', !errs.length, errs.slice(0, 3)); await b.close(); finish('nav-resize', bad);
})();
