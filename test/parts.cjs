// 끌어 옮기기 · 저장 줄 · 숫자 · 시간표 · 대화 · 패널, 그리고 문서 사이트의 플레이그라운드
const { launch, DEMO, axe, finish } = require('./browser.cjs');
(async () => {
  const b = await launch(); let bad = 0; const errs = []; const t = (n, v, x = '') => { if (!v) bad++; console.log(v ? 'ok  ' : 'FAIL', n, v ? '' : JSON.stringify(x)); };
  const open = async (path, w = 1440, h = 900) => { const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 900, isMobile: w < 900, permissions: ['clipboard-read', 'clipboard-write'] }); const p = await c.newPage(); p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => ['error', 'warning'].includes(m.type()) && errs.push(m.text())); await p.goto(`${DEMO}#/${path}`); await p.waitForTimeout(400); return p; };
  const drag = async (p, from, to) => { await from.scrollIntoViewIfNeeded(); const a = await from.boundingBox(); await p.mouse.move(a.x + 12, a.y + 12); await p.mouse.down(); const z = await to(); await p.mouse.move(z[0], z[1], { steps: 8 }); await p.waitForTimeout(80); await p.mouse.up(); await p.waitForTimeout(80); };
  const ids = (l) => l.evaluateAll((a) => a.map((x) => x.dataset.sortId));
  const run = async (name, f) => { try { await f(); } catch (e) { t(name, false, String(e).split('\n')[0].slice(0, 240)); } };
  const last = (p, kind) => p.locator(`#main [data-kion=${kind}]`).last();

  const jobs = [
    ['칸반', async () => {
      const p = await open('components/board'); const board = p.locator('[data-kion=board]').last(); const col = (id) => board.locator(`[data-sort-group=${id}] [data-sort-id]`).or(board.locator(`[data-sort-group=${id}][data-sort-id]`));
      const card = board.locator('[data-sort-id=k1]');
      await drag(p, card, async () => { const r = await board.locator('[data-sort-id=k3]').boundingBox(); return [r.x + 40, r.y + r.height + 6]; });
      t('칸반: 끌어서 다른 열 가운데로', (await ids(col('doing'))).join() === 'k3,k1,k4', await ids(col('doing')));
      t('칸반: 끌고 나서 눌리지 않는다', await p.locator('[data-kion=toast]:visible').count() === 0);
      const review = board.locator('[data-sort-group=review]'); await drag(p, board.locator('[data-sort-id=k1]'), async () => { const r = await review.boundingBox(); return [r.x + 60, r.y + 80]; });
      t('칸반: 빈 열로', (await ids(col('review'))).join() === 'k1', await ids(col('review')));
      const more = board.getByRole('button', { name: '검색 결과가 비었을 때 화면 옮기기와 더보기' }); await more.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(200); await p.getByRole('menuitem', { name: '다른 열로' }).focus(); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(250); await p.getByRole('menuitem', { name: '끝', exact: true }).click(); await p.waitForTimeout(200);
      t('칸반: 메뉴로 옮긴다', (await ids(col('done'))).includes('k1'), await ids(col('done')));
      const a = await board.locator('[data-sort-id=k2]').boundingBox(); await p.mouse.move(a.x + 12, a.y + 12); await p.mouse.down(); await p.mouse.move(a.x + 400, a.y + 40, { steps: 6 }); await p.keyboard.press('Escape'); await p.mouse.up(); t('칸반: Esc로 취소', (await ids(col('todo'))).join() === 'k2', await ids(col('todo')));
    }],
    ['목록', async () => {
      const p = await open('components/list'); const list = p.getByRole('list', { name: '할 일 순서' }); const items = list.locator('[data-sort-id]'); const before = await ids(items);
      await list.locator('[data-kion=drag-handle]').first().focus(); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(150); t('목록: 화살표로 옮긴다', (await ids(items))[1] === before[0], await ids(items));
      t('목록: 포커스가 따라간다', await p.evaluate(() => document.activeElement.closest('[data-sort-id]')?.dataset.sortId) === before[0]);
      await drag(p, list.locator('[data-kion=drag-handle]').first(), async () => { const r = await items.last().boundingBox(); return [r.x + 30, r.y + r.height - 4]; }); t('목록: 끌어서 맨 뒤로', (await ids(items)).at(-1) === before[1], await ids(items));
    }],
    ['사진', async () => {
      const p = await open('components/image-grid'); const grid = last(p, 'image-grid'); const items = grid.locator('[data-sort-id]'); const before = await ids(items);
      await drag(p, items.nth(0), async () => { const r = await items.nth(1).boundingBox(); return [r.x + r.width - 8, r.y + 40]; }); t('사진: 끌어서 옮긴다', (await ids(items))[1] === before[0], [before, await ids(items)]);
      await items.nth(1).getByRole('button', { name: /옮기기와 더보기/ }).focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(250); await p.getByRole('menuitem', { name: '앞으로' }).focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(250); t('사진: 메뉴로 되돌린다', (await ids(items)).join() === before.join(), await ids(items));
    }],
    ['숫자', async () => {
      const p = await open('components/number-field'); const f = p.getByRole('textbox', { name: '수량' }).last(); const v = () => f.inputValue();
      await p.getByRole('button', { name: '수량 늘리기' }).last().click(); t('숫자: +', await v() === '3', await v()); await f.focus(); await p.keyboard.press('ArrowDown'); t('숫자: ↓', await v() === '2', await v());
      await f.fill('99'); await p.keyboard.press('Tab'); t('숫자: max에서 멈춘다', await v() === '10', await v()); t('숫자: 끝에서 + 막힘', await p.getByRole('button', { name: '수량 늘리기' }).last().isDisabled());
      t('숫자: 쉼표', await p.getByRole('textbox', { name: '목표 금액' }).inputValue() === '1,200,000');
    }],
    ['시간표', async () => {
      const p = await open('patterns/rooms'); const tt = p.locator('[data-kion=timetable]'); const n = await tt.getByRole('button', { name: /예약|회의|검토/ }).count(); const cell = tt.getByRole('button', { name: /비어 있음$/ }).first(); const name = await cell.getAttribute('aria-label'); await cell.click(); await p.waitForTimeout(300);
      const d = p.getByRole('dialog'); t('시간표: 빈 칸 → 시간이 채워진 창', (await d.innerText()).length > 0 && await d.isVisible(), name); await p.keyboard.press('Escape'); await p.waitForTimeout(200);
      await cell.focus(); await p.keyboard.press('ArrowRight'); t('시간표: 화살표로 옮긴다', await p.evaluate(() => document.activeElement.getAttribute('aria-label')) !== name); t('시간표: 일정이 보인다', n > 0);
      const m = await open('patterns/rooms', 390, 844); await m.clock.setFixedTime(new Date('2026-12-29T16:10:00+09:00')); await m.reload(); await m.waitForTimeout(500); t('시간표: 휴대폰에서 지금 시각이 보이게 열린다', await m.locator('[data-kion=timetable] .bg-danger-1').first().evaluate((e) => { const r = e.getBoundingClientRect(); return r.top > 60 && r.bottom < innerHeight - 40; }));
      t('시간표: 휴대폰에서 넘치지 않는다', await m.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }],
    ['저장 줄', async () => {
      for (const [w, h] of [[1440, 700], [390, 700]]) { const p = await open('patterns/product', w, h); const bar = p.locator('[data-kion=save-bar]'); const r = await bar.boundingBox(); t(`저장 줄 ${w}: 처음부터 아래에 보인다`, r && r.y + r.height <= h + 1 && r.y > h / 2, r); await p.evaluate(() => { scrollTo(0, 1e5); document.querySelector('main').scrollTop = 1e5; }); await p.waitForTimeout(200); const z = await bar.boundingBox(); t(`저장 줄 ${w}: 끝까지 내려도 보인다`, z.y + z.height <= h + 1, z); }
      const p = await open('patterns/product'); await p.locator('[data-kion=save-bar]').getByRole('button').last().click(); await p.waitForTimeout(150); t('저장 줄: 빠진 곳을 알린다', await p.locator('[aria-invalid=true]').count() > 0);
      const nav = p.locator('[data-kion=anchor-nav]'); await nav.getByRole('link').last().click(); await p.waitForTimeout(700); t('목차: 고른 곳이 표시된다', await nav.getByRole('link').last().getAttribute('aria-current') !== null, await nav.innerHTML().then((x) => x.slice(0, 200)));
    }],
    ['상자 안 목차', async () => {
      const p = await open('components/anchor-nav'); const nav = p.getByRole('navigation', { name: '상품 등록 목차' }); const box = p.getByRole('region', { name: '상품 등록' }).or(p.locator('.mock-tall')).first(); await box.scrollIntoViewIfNeeded(); const now = () => nav.locator('[aria-current=location]').innerText();
      t('상자 안 목차: 처음은 첫 항목', await now() === '기본 정보', await now()); await box.evaluate((e) => { const s = e.scrollHeight > e.clientHeight ? e : e.querySelector('*'); s.scrollTop += document.getElementById('nav-price-sale').getBoundingClientRect().top - s.getBoundingClientRect().top; }); await p.waitForTimeout(150); t('상자 안 목차: 읽는 자리를 따라간다', await now() === '할인', await now());
      await nav.getByRole('link', { name: '배송' }).click(); await p.waitForTimeout(700); t('상자 안 목차: 눌러서 간다', await now() === '배송', await now());
    }],
    ['대화', async () => {
      const p = await open('patterns/chat'); const field = p.locator('[data-kion=message-field] textarea').or(p.getByRole('textbox', { name: /메시지/ })).first(); await field.fill('확인했어요'); await p.keyboard.press('Enter'); await p.waitForTimeout(250); const m = p.locator('[data-kion=message]').last(); t('대화: 보낸 글이 맨 아래에 보인다', (await m.innerText()).includes('확인했어요') && await m.evaluate((e) => { const r = e.getBoundingClientRect(); return r.bottom <= innerHeight && r.top >= 0; }), await m.innerText()); t('대화: 입력창이 화면 안에 있다', await field.evaluate((e) => e.getBoundingClientRect().bottom <= innerHeight));
      const c = await open('components/message', 390, 844); const btn = c.locator('[data-kion=message]').filter({ has: c.getByRole('button') }).first(); await btn.scrollIntoViewIfNeeded(); t('대화: 터치에서 도구가 늘 보인다', await btn.getByRole('button').first().evaluate((e) => { for (let x = e; x; x = x.parentElement) if (getComputedStyle(x).opacity === '0') return false; return e.getBoundingClientRect().height >= 24; }));
    }],
    ['패널', async () => {
      const p = await open('components/panel'); const width = () => p.locator('#main').evaluate((e) => Math.round(e.getBoundingClientRect().width)); const w0 = await width(); await p.getByRole('button', { name: '비켜서는 패널' }).click(); await p.waitForTimeout(500); const w1 = await width(); t('패널: 본문이 비켜선다', w1 < w0 - 200, [w0, w1]); await p.keyboard.press('Escape'); await p.waitForTimeout(500); t('패널: 닫으면 돌아온다', await width() === w0, await width());
    }],
    ['플레이그라운드', async () => {
      const p = await open('components/button'); const pg = p.locator('[data-playground]'), code = () => pg.locator('[data-code]').innerText(); const first = await code(); t('놀이터: 코드가 있다', first.includes('<Button'), first);
      const radio = pg.getByRole('group', { name: '옵션' }).getByRole('radio', { checked: false }).first(); const combo = pg.getByRole('group', { name: '옵션' }).getByRole('combobox').first(); if (await combo.count()) { await combo.click(); await p.waitForTimeout(200); await p.getByRole('option', { selected: false }).first().click(); } else await radio.click(); await p.waitForTimeout(200);
      t('놀이터: 옵션을 바꾸면 코드가 바뀐다', await code() !== first, await code()); await pg.getByRole('button', { name: '코드 복사' }).click(); await p.waitForTimeout(100); t('놀이터: 코드 복사', await p.evaluate(() => navigator.clipboard.readText()) === await code()); await pg.getByRole('button', { name: 'AI 요청 문구 복사' }).click(); await p.waitForTimeout(100); t('놀이터: AI 요청 문구', (await p.evaluate(() => navigator.clipboard.readText())).includes('docs/components/button.md'));
      await pg.getByRole('button', { name: '처음으로' }).click(); t('놀이터: 처음으로', await code() === first);
    }],
    ['화면 예', async () => {
      for (const w of [1440, 390]) for (const s of ['login', 'pricing', 'board', 'chat', 'order', 'rooms', 'product']) { const p = await open(`patterns/${s}`, w, 844); const r = await p.evaluate(() => [document.querySelectorAll('h1').length, document.documentElement.scrollWidth - innerWidth]); t(`화면 예 ${s} ${w}`, r[0] === 1 && r[1] <= 0, r); await p.context().close(); }
      const p = await open('patterns/order'); await p.addScriptTag({ content: axe() }); const v = await p.evaluate(() => axe.run(document, { rules: { 'label-content-name-mismatch': { enabled: false } } }).then((r) => r.violations.map((x) => [x.id, x.nodes[0].html.slice(0, 140)]))); t('화면 예: 주문 상세 접근성', !v.length, v);
    }],
  ];
  // 모두 다른 창이라 함께 돌린다
  await Promise.all([0, 1, 2].map(async (k) => { for (let i = k; i < jobs.length; i += 3) await run(...jobs[i]); }));
  t('콘솔 오류 없음', !errs.length, [...new Set(errs)].slice(0, 4)); await b.close(); finish('parts', bad);
})();
