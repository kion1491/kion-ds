// 문서 사이트의 모든 메뉴가 열린다 — 왼쪽 메뉴의 링크를 하나씩 누르고, 제목 · 가로 넘침 · 콘솔 오류 · 외부 요청을 본다
const { launch, DEMO, finish } = require('./browser.cjs');
const parts = require('../demo/components.json');
const { existsSync } = require('node:fs'); const { resolve } = require('node:path');
(async () => {
  let fail = 0; const b = await launch();
  // 휴대폰은 링크마다 서랍을 여닫아 느리다 — 넷으로 나눠 함께 누른다
  await Promise.all([['desktop', 1440, 844], ['wide', 2560, 1200], ...[0, 1, 2, 3].map((k) => ['phone', 390, 844, k])].map(async ([n, w, h, k]) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 500, isMobile: w < 500 }); const p = await c.newPage(); const errs = [], net = [], bad = [];
    p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => ['error', 'warning'].includes(m.type()) && errs.push(m.text())); p.on('request', (r) => /^https?:/.test(r.url()) && net.push(r.url()));
    await p.goto(DEMO); await p.waitForTimeout(500);
    const look = () => p.evaluate(() => ({ h1: document.querySelector('h1')?.innerText ?? '', over: document.documentElement.scrollWidth - innerWidth, hash: decodeURIComponent(location.hash) }));
    // 헤더의 큰 갈래
    if (w >= 1024) for (const m of ['파운데이션', '컴포넌트', '패턴', '규칙']) { await p.locator('header nav').getByRole('link', { name: m, exact: true }).click(); await p.waitForTimeout(150); const r = await look(); if (r.h1 !== m || r.over > 0) bad.push(['헤더', m, r]); }
    // 왼쪽 메뉴(좁으면 서랍)의 모든 링크
    const open = async () => { if (w < 1024) { await p.locator('header').getByRole('button', { name: '메뉴 열기' }).tap({ timeout: 20000 }); await p.waitForTimeout(350); } };
    const side = () => p.locator(w < 1024 ? '[data-kion=nav-drawer] nav[aria-label="메뉴"]' : '[data-kion=app-shell] > div > nav');
    await open(); const all = await side().locator('a[href^="#/"]:visible').evaluateAll((a) => a.map((x) => x.getAttribute('href'))); if (w < 1024) await p.keyboard.press('Escape'); const hrefs = k === undefined ? all : all.filter((_, i) => i % 4 === k);
    let ok = 0;
    for (const href of hrefs) {
      try {
        await open();
        const link = side().locator(`a[href="${href}"]:visible`).first();
        if (w < 1024) await link.tap({ timeout: 20000 }); else await link.click({ timeout: 20000 });
        await p.waitForTimeout(w < 1024 ? 450 : 200);
        // 느린 컴퓨터에서는 닫히는 데 더 걸린다 — 시간이 아니라 닫힌 것을 기다린다
        await p.locator('[data-kion=nav-drawer]').waitFor({ state: 'detached', timeout: 20000 });
        const r = await look();
        if (r.h1 && r.h1 !== '없는 화면' && r.over <= 0 && r.hash === href && !(await p.locator('[data-kion=nav-drawer]').count())) ok++; else bad.push([href, r]);
      } catch (e) { bad.push([href, String(e).split('\n')[0]]); }
    }
    console.log(n, '메뉴', `${ok}/${hrefs.length}`, JSON.stringify(bad));
    if (all.length < parts.length + 45) bad.push(['메뉴 수', all.length]);
    if (k) { fail += bad.length + errs.length + net.length; console.log(n, k, '오류', errs.length, errs.slice(0, 3)); return; }
    // 넓은 모니터에서 틀이 1840에 멈춘다
    if (w > 1840) { const box = await p.evaluate(() => { const r = (s) => { const x = document.querySelector(s).getBoundingClientRect(); return [Math.round(x.left), Math.round(x.width)]; }; return { header: r('header > div'), page: r('main > div') }; }); const good = box.header[1] === 1840 && box.header[0] === (w - 1840) / 2 && box.page[0] + box.page[1] <= box.header[0] + 1840; if (!good) bad.push(['폭 제한', box]); console.log('  폭 제한', JSON.stringify(box)); }
    // 한 화면에 모두 — 컴포넌트 묶음이 다 있다
    await p.evaluate(() => { location.hash = '/components/all'; }); await p.waitForTimeout(500);
    const missing = await p.evaluate((ids) => ids.filter((id) => !document.getElementById(id)), parts.map((x) => x.title)); if (missing.length) bad.push(['빠진 예시', missing]);
    // 예전 주소
    for (const s of ['업무', '대시보드', '일정', '설정']) { await p.evaluate((s) => { location.hash = s; }, s); await p.waitForTimeout(250); const r = await look(); if (!r.h1 || r.h1 === '없는 화면' || r.over > 0) bad.push([s, r]); }
    // 모드
    await p.evaluate(() => { location.hash = '/'; }); await p.waitForTimeout(250);
    for (const [name, want] of [['어둡게', 'dark'], ['밝게', 'light']]) { await p.locator('header').getByRole('radio', { name }).click({ timeout: 20000 }); await p.waitForTimeout(150); const now = await p.evaluate(() => document.documentElement.dataset.theme); if (now !== want) bad.push(['모드', name, now]); }
    // 로고와 탭 아이콘
    const logo = await p.evaluate(() => ({ seen: (document.querySelector('header a[aria-label^="Kion DS"] svg')?.getBoundingClientRect().width ?? 0) > 20, icons: [...document.querySelectorAll('link[rel=icon],link[rel=apple-touch-icon]')].map((l) => l.getAttribute('href')) }));
    if (!logo.seen || logo.icons.length !== 3 || logo.icons.some((x) => !existsSync(resolve(__dirname, '../demo-dist', x)))) bad.push(['로고', logo]);
    // 프롬프트 복사 버튼
    if (!(await p.getByRole('button', { name: '프롬프트 복사' }).count())) bad.push(['시작하기에 프롬프트가 없다']);
    fail += bad.length + errs.length + net.length; console.log(n, '남은 문제', JSON.stringify(bad), '오류', errs.length, errs.slice(0, 3), '외부 요청', [...new Set(net)].slice(0, 5));
    await c.close();
  }));
  await b.close(); finish('catalog', fail);
})();
