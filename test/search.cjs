// 문서 검색 — 찾는 말마다 맨 위에 오는 것, 키보드, 자리로 옮겨 가기, 휴대폰, 접근성
const { launch, DEMO, axe, settle, until, finish } = require('./browser.cjs');
const parts = require('../demo/components.json');
(async () => {
  const b = await launch(); let bad = 0; const t = (n, v, x = '') => { if (!v) bad++; console.log(v ? 'ok  ' : 'FAIL', n, v ? '' : JSON.stringify(x)); };
  const errs = []; const mk = async (w, h) => { const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 500, isMobile: w < 500 }); const p = await c.newPage(); p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => ['error', 'warning'].includes(m.type()) && errs.push(m.text())); await p.goto(DEMO); await p.waitForTimeout(400); return p; };
  const look = (p) => p.evaluate(() => ({ n: document.querySelector('[data-search] [role=status] span')?.textContent, top: [...document.querySelectorAll('[role=option]')].slice(0, 5).map((o) => o.querySelector('span:not([aria-hidden]) > span')?.textContent.trim()), kinds: [...document.querySelectorAll('[role=option]')].map((o) => o.dataset.kind) }));
  /** 맨 위가 그 이름이 될 때까지. true 아니면 그때의 결과 */
  const first = (p, want) => until(async () => { const r = await look(p); return r.top[0] === want || r.top[0]?.startsWith(want) || r; });
  const gone = (p) => until(async () => !(await p.locator('[data-search]').count()));
  const scan = async (p, n) => { await p.addScriptTag({ content: axe() }); const v = await p.evaluate(() => axe.run(document, { rules: { 'label-content-name-mismatch': { enabled: false }, 'color-contrast': { enabled: document.documentElement.dataset.theme === 'dark' } } }).then((r) => r.violations.map((v) => [v.id, v.nodes.slice(0, 3).map((x) => x.html.slice(0, 120))]))); t(`접근성 ${n}`, !v.length, v); };

  const p = await mk(1440, 900); const box = p.locator('header').getByRole('combobox', { name: '문서 검색' });
  await p.keyboard.press('Control+k'); t('Ctrl+K로 연다', await box.evaluate((e) => e === document.activeElement));
  for (const [q, want] of [['버튼', 'Button'], ['btn', 'Button'], ['팝업', 'Dialog'], ['모달', 'Dialog'], ['삭제 확인', 'AlertDialog'], ['셀렉트', 'Dropdown'], ['표', 'Table'], ['색', '색'], ['설치', '시작하기'], ['bg-brand-1', 'bg-brand-1'], ['#1b4b90', 'bg-brand-1'], ['#ffffff', 'bg-neutral-1'], ['1840', 'size-layout-max'], ['휴지통', 'Trash2'], ['BTN-01', 'BTN-01'], ['icon button', 'IconButton'], ['어두운 화면', '어두운 화면']]) {
    await box.fill(q); const r = await until(async () => { const r = await look(p); return r.top[0] === want || r.top[0]?.startsWith(`${want} `) || r; }); t(`"${q}" → ${want}`, r === true, r);
  }
  // 모든 컴포넌트가 이름으로 맨 위에 나온다
  const miss = []; for (const n of parts.flatMap((x) => x.names)) { await box.fill(n); const r = await first(p, n); if (r !== true) miss.push([n, r.top[0]]); } t('컴포넌트 이름마다 맨 위', !miss.length, miss);
  // 종류로 좁히기 · 더 보기
  await box.fill('색'); await first(p, '색'); await p.locator('[data-search]').getByRole('radio', { name: /^토큰/ }).click(); const narrow = await until(async () => { const r = await look(p); return (r.kinds.length > 0 && r.kinds.every((k) => k === 'token')) || r; }); t('종류로 좁힌다', narrow === true, narrow); const r = await look(p); t('창이 닫히지 않는다', await p.locator('[data-search]').isVisible());
  const before = r.kinds.length; await p.getByRole('button', { name: /더 보기/ }).click(); t('더 보기', await until(async () => (await look(p)).kinds.length > before) === true);
  await scan(p, '밝은 화면'); await p.evaluate(() => { document.documentElement.dataset.theme = 'dark'; }); await p.waitForTimeout(200); await box.fill('버튼'); await first(p, 'Button'); await settle(p); await scan(p, '어두운 화면');
  // 키보드
  await box.fill('버튼'); await first(p, 'Button'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); t('화살표로 고른다', await until(async () => await p.locator('[role=option]').nth(2).getAttribute('aria-selected') === 'true') === true); await p.keyboard.press('ArrowUp'); await p.keyboard.press('ArrowUp');
  await p.keyboard.press('Enter'); t('Enter로 간다', await until(async () => await p.locator('h1').innerText() === 'Button' && !(await p.locator('[data-search]').count())) === true, [await p.locator('h1').innerText(), p.url().slice(-40)]);
  await box.fill('버튼'); await p.keyboard.press('Escape'); t('Esc로 지운다', await gone(p) === true && await box.inputValue() === '');
  await box.fill('없는말쿼리'); t('없으면 알린다', await until(() => p.locator('[data-search] [data-kion=empty-state]').isVisible()) === true);
  await box.fill('버튼'); await first(p, 'Button'); await p.mouse.click(700, 880); t('바깥을 누르면 닫힌다', await gone(p) === true);
  // 그 자리로
  for (const [q, name] of [['Trash2', 'Trash2'], ['shadow-3', 'shadow-3'], ['RSP-03', 'RSP-03'], ['어두운 화면', '어두운 화면']]) { await box.fill(q); await first(p, name); await p.keyboard.press('Enter'); const seen = await until(() => p.evaluate((n) => { const e = [...document.querySelectorAll('#main [data-find]')].find((x) => x.dataset.find === n); if (!e) return 'none'; const r = e.getBoundingClientRect(); return r.top >= 40 && r.bottom <= innerHeight; }, name)); t(`"${q}" 자리로 간다`, seen === true, [seen, p.url().slice(-60)]); }
  const lost = await p.evaluate(() => document.querySelectorAll('[data-find=""]').length); t('빈 자리 이름 없음', lost === 0, lost);

  // 왼쪽 메뉴도 그 자리로 — 켜진 메뉴가 메뉴 칸 안에 보인다
  const side = (page, box) => page.evaluate((q) => { const b = document.querySelector(q), a = b && [...b.querySelectorAll('[aria-current=page]')].at(-1); if (!a) return 'none'; const r = a.closest('li').getBoundingClientRect(), v = b.getBoundingClientRect(); return { href: a.getAttribute('href'), seen: r.top >= v.top - 1 && r.bottom <= v.bottom + 1 }; }, box);
  const NAV = 'nav[aria-label=메뉴] .scroll-area'; const lands = (page, box, end) => until(async () => { const s = await side(page, box); return (s.seen === true && s.href.endsWith(end)) || s; });
  for (const [q, name, end] of [['Tooltip', 'Tooltip', 'components/tooltip'], ['구성원', '구성원 관리', 'patterns/members'], ['Button', 'Button', 'components/button']]) { await box.fill(q); await first(p, name); await p.keyboard.press('Enter'); const s = await lands(p, NAV, end); t(`"${q}" 왼쪽 메뉴가 그 자리로`, s === true, s); }
  await p.locator(NAV).getByRole('button', { name: '컴포넌트', exact: true }).click(); await box.fill('Timetable'); await first(p, 'Timetable'); await p.keyboard.press('Enter'); { const s = await lands(p, NAV, 'components/timetable'); t('접어 둔 묶음도 펼쳐서 보인다', s === true, s); }
  { const was = await p.locator(NAV).evaluate((e) => e.scrollTop); await p.locator(`${NAV} a[href$="components/calendar"]`).click(); await lands(p, NAV, 'components/calendar'); t('보이는 메뉴를 누르면 움직이지 않는다', await p.locator(NAV).evaluate((e) => e.scrollTop) === was); }
  { const m = await mk(390, 844); await m.goto(`${DEMO}#/patterns/members`); await m.getByRole('button', { name: '메뉴 열기' }).tap(); const s = await lands(m, '[data-kion=nav-drawer] .scroll-area', 'patterns/members'); t('휴대폰 서랍도 그 자리로', s === true, s); }

  for (const w of [390, 360]) { const m = await mk(w, 844); t(`${w} 가로 넘침 없음`, await m.evaluate(() => document.documentElement.scrollWidth <= innerWidth && document.querySelector('header > div').scrollWidth <= innerWidth), await m.evaluate(() => document.querySelector('header > div').scrollWidth));
    await m.getByRole('button', { name: '문서 검색 열기' }).tap(); await m.waitForTimeout(400); const i = m.getByRole('dialog').getByRole('combobox'); t(`${w} 열면 바로 적는다`, await until(() => i.evaluate((e) => e === document.activeElement)) === true); await i.fill('표'); await first(m, 'Table'); await settle(m); if (w === 390) await scan(m, '휴대폰');
    await m.getByRole('option').first().tap(); t(`${w} 눌러서 간다`, await until(async () => await m.locator('h1').innerText() === 'Table' && !(await m.getByRole('dialog').count())) === true, await m.locator('h1').innerText()); }
  const tab = await mk(768, 900); t('768 헤더 넘침 없음', await tab.evaluate(() => { const h = document.querySelector('header > div'); return h.scrollWidth <= h.clientWidth; })); const lg = await mk(1024, 800); t('1024 헤더 넘침 없음', await lg.evaluate(() => { const h = document.querySelector('header > div'); return h.scrollWidth <= h.clientWidth; }));
  t('콘솔 오류 없음', !errs.length, errs.slice(0, 3)); await b.close(); finish('search', bad);
})();
