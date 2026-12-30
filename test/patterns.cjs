// 가져다 쓰는 화면(patterns/) — 모두를 두 폭 · 두 모드로 열어 보고, 새로 짠 흐름을 눌러 본다
const { readFileSync, existsSync } = require('node:fs'); const { join } = require('node:path');
const { launch, DEMO, axe, settle, finish } = require('./browser.cjs');
const root = join(__dirname, '..'); const { patterns } = JSON.parse(readFileSync(join(root, 'demo/patterns.gen.json'), 'utf8'));
const VIEWS = { states: ['loading', 'empty', 'error', 'ready'], 'not-found': ['missing', 'locked', 'broken'], 'quick-add': ['', 'open'] };
(async () => {
  const b = await launch(); let bad = 0; const errs = []; const t = (n, v, x = '') => { if (!v) bad++; console.log(v ? 'ok  ' : 'FAIL', n, v ? '' : JSON.stringify(x)); };
  const open = async (slug, w = 1440, mode = 'light', view = '') => { const c = await b.newContext({ viewport: { width: w, height: 860 }, hasTouch: w < 900, isMobile: w < 900 }); const p = await c.newPage(); p.setDefaultTimeout(20000); p.on('pageerror', (e) => errs.push([slug, String(e)])); p.on('console', (m) => ['error', 'warning'].includes(m.type()) && errs.push([slug, m.text()])); await p.goto(`${DEMO}?frame=screen-${slug}&theme=${mode}${view && `&v=${view}`}`); await p.waitForTimeout(350); return p; };

  // 파일 하나만 복사해도 되는지, 목록의 그림이 있는지
  for (const p of patterns) {
    const from = [...readFileSync(join(root, `patterns/${p.slug}.tsx`), 'utf8').matchAll(/from '([^']+)'/g)].map((m) => m[1]).filter((x) => !['react', 'lucide-react', 'kion-ds'].includes(x));
    const lack = ['light', 'dark'].filter((m) => !existsSync(join(root, `demo-dist/shots/${p.slug}-${m}.jpg`)));
    if (from.length || lack.length) t(`${p.slug}: 혼자 서는 파일 · 그림`, false, { from, lack });
  }
  t('패턴 수', patterns.length === 34, patterns.length);

  const code = axe(); const jobs = patterns.flatMap((p) => (VIEWS[p.slug] ?? ['']).flatMap((v) => [[1440, 'light'], [1440, 'dark'], [390, 'light'], [390, 'dark']].map(([w, m]) => () => look(p.slug, w, m, v))));
  async function look(slug, w, mode, view) {
    const p = await open(slug, w, mode, view); const name = `${slug} ${view} ${w} ${mode}`;
    const r = await p.evaluate(() => [document.querySelectorAll('h1').length, document.documentElement.scrollWidth - innerWidth, /* 저장 줄은 일부러 화면 끝까지 넓힌다 */ document.querySelector('[data-kion=save-bar]') ? 0 : (document.querySelector('main')?.scrollWidth ?? 0) - (document.querySelector('main')?.clientWidth ?? 0)]);
    t(`${name}: 제목 하나 · 넘침 없음`, r[0] === 1 && r[1] <= 0 && r[2] <= 0, r);
    // 마우스를 올리면 칠해지는 줄 — 바탕의 가장자리에 내용이 붙지 않는다
    const tight = await p.evaluate(() => [...document.querySelectorAll('[data-kion=list-item]')].filter((e) => /(^|\s)hover:(before:)?bg-/.test(e.className)).flatMap((e) => {
      const q = getComputedStyle(e, '::before'); const out = /(^|\s)hover:before:bg-/.test(e.className) ? [parseFloat(q.left), parseFloat(q.right)] : [0, 0]; const row = e.firstElementChild; const pad = getComputedStyle(row); const l = parseFloat(pad.paddingLeft) - out[0], r = parseFloat(pad.paddingRight) - out[1];
      return l < 6 || r < 6 ? [[e.innerText.slice(0, 20), l, r]] : []; }));
    if (tight.length) t(`${name}: 줄의 바탕이 내용에 붙었다`, false, tight.slice(0, 3));
    await settle(p); await p.addScriptTag({ content: code });
    const v = await p.evaluate(() => axe.run(document, { rules: { 'label-content-name-mismatch': { enabled: false } } }).then((r) => r.violations.flatMap((x) => x.nodes.filter((n) => !(x.id === 'color-contrast' && document.querySelector(n.target[0])?.closest('[class*=palette]'))).map((n) => [x.id, n.html.slice(0, 140)]))));
    t(`${name}: 접근성`, !v.length, v.slice(0, 3)); await p.context().close();
  }

  const flow = (name, f) => async () => { try { await f(); } catch (e) { t(name, false, String(e).split('\n')[0].slice(0, 240)); } };
  const btn = (p, name, exact = true) => p.getByRole('button', { name, exact }); const W = (p, ms = 250) => p.waitForTimeout(ms);
  jobs.unshift(
    flow('카드 목록', async () => { const p = await open('projects'); await p.getByRole('searchbox').fill('없는말'); await btn(p, '조건 지우기').click(); await p.getByRole('radio', { name: '줄' }).click(); t('카드 목록: 줄로 본다', await p.locator('[data-kion=list-item]').count() >= 6 || await p.getByRole('list', { name: '프로젝트' }).getByRole('listitem').count() === 6); }),
    flow('통합 검색', async () => { const p = await open('search'); await p.getByRole('tab', { name: /문서/ }).click(); t('통합 검색: 종류로 거른다', await p.getByRole('link', { name: /접근성 점검/ }).count() === 0 && await p.getByRole('link', { name: /환불 규정/ }).count() === 1); await p.getByRole('searchbox').fill('ㅋㅋ'); await btn(p, '검색어 지우기').last().click(); t('통합 검색: 최근 찾은 말', await p.getByText('최근 찾은 말').isVisible()); }),
    flow('개인 홈', async () => { const p = await open('my-day'); await p.getByRole('textbox', { name: '할 일 더하기' }).fill('우유 사기'); await p.keyboard.press('Enter'); t('개인 홈: 할 일을 더한다', await p.getByText('우유 사기').isVisible()); const c = p.getByRole('checkbox', { name: '우유 사기 끝냄' }); await c.click(); t('개인 홈: 끝낸다', await c.getAttribute('aria-checked') === 'true'); }),
    flow('단계별 신청', async () => { const p = await open('step-form'); await p.getByRole('textbox', { name: /까닭/ }).fill('이사'); await btn(p, '다음').click(); await btn(p, '다음').click(); await W(p); t('단계별 신청: 날을 비우면 막는다', await p.getByText(/쉬는 날이 비어/).isVisible()); await btn(p, '이전').click(); t('단계별 신청: 돌아가도 남는다', await p.getByRole('textbox', { name: /까닭/ }).inputValue() === '이사'); }),
    flow('창에서 만들기', async () => { const p = await open('quick-add'); await btn(p, '업무 추가').click(); await btn(p, '만들기').click(); t('만들기: 빈 이름을 알린다', await p.getByText(/업무 이름이 비어/).isVisible()); await p.getByRole('textbox', { name: '업무 이름' }).fill('새 일'); await p.keyboard.press('Escape'); await W(p); t('만들기: 닫기 전에 묻는다', await p.getByText('적던 업무를 버릴까요?').isVisible()); await btn(p, '계속 적기').click(); await W(p); await btn(p, '만들기').click(); await W(p, 400); t('만들기: 목록에 보인다', await p.getByRole('link', { name: /새 일/ }).isVisible()); }),
    flow('구성원', async () => { const p = await open('members'); await btn(p, '사람 부르기').click(); await p.getByRole('textbox', { name: '이메일' }).fill('a@b.co, 틀림'); await btn(p, '부르기').click(); t('구성원: 틀린 이메일을 알린다', await p.getByText(/이메일이 아닙니다: 틀림/).isVisible()); await p.getByRole('textbox', { name: '이메일' }).fill('a@b.co'); await btn(p, '부르기').click(); await W(p, 400); t('구성원: 부른다', await p.getByText('a@b.co').isVisible()); t('구성원: 마지막 관리자는 못 바꾼다', await p.getByRole('combobox', { name: '김하늘의 권한' }).evaluate((e) => e.matches(':disabled,[aria-disabled=true],[data-disabled]'))); }),
    flow('회원 가입', async () => { const p = await open('signup'); await btn(p, '가입하기').click(); await W(p); t('가입: 첫 틀린 칸으로 간다', await p.evaluate(() => document.activeElement.getAttribute('autocomplete')) === 'name'); await p.getByRole('textbox', { name: '이름' }).fill('하늘'); await p.getByRole('textbox', { name: '이메일' }).fill('a@b.co'); await p.getByLabel('비밀번호', { exact: true }).fill('abcd1234'); await p.getByRole('checkbox', { name: '모두 동의' }).click(); await btn(p, '가입하기').click(); await W(p); t('가입: 끝나면 메일 안내', await p.getByRole('heading', { name: '메일을 확인해 주세요' }).isVisible()); }),
    flow('처음 시작하기', async () => { const p = await open('onboarding'); await btn(p, '다음').click(); await btn(p, '다음').click(); t('시작: 팀 이름을 묻는다', await p.getByText(/팀 이름이 비어/).isVisible()); await p.getByRole('textbox', { name: '팀 이름' }).fill('한빛'); await btn(p, '다음').click(); await p.getByRole('textbox', { name: '이메일' }).fill('a@b.co'); await p.keyboard.press('Enter'); t('시작: 사람을 더한다', await p.getByText('a@b.co').isVisible()); await btn(p, '끝내기').click(); t('시작: 끝난다', await p.getByRole('heading', { name: /준비가 끝났습니다/ }).isVisible()); }),
    flow('결제', async () => { const p = await open('checkout'); await p.getByRole('radio', { name: /빠른 배송/ }).click(); t('결제: 금액이 따라 바뀐다', await btn(p, '53,000원 결제하기').isVisible()); await btn(p, '53,000원 결제하기').click(); await W(p); t('결제: 빈 칸을 알린다', await p.locator('[aria-invalid=true]').count() === 3); }),
    flow('상담 예약', async () => { const p = await open('booking'); await btn(p, '예약하기').click(); t('예약: 시간을 고르라고 알린다', await p.getByText(/시간을 고르지 않았습니다/).isVisible()); await p.getByText('10:30', { exact: true }).click(); await btn(p, '예약하기').click(); await W(p); t('예약: 고른 시간으로 끝난다', await p.getByText('2026-12-30 10:30').isVisible()); }),
    flow('결재함', async () => { const p = await open('approvals'); await btn(p, '연차 하루').click(); await W(p, 400); await btn(p, '승인').click(); await W(p, 400); t('결재: 다음 문서가 열린다', await p.locator('[data-kion=panel]').getByRole('heading', { name: '노트북 한 대' }).isVisible()); await btn(p, '돌려보내기').click(); await W(p); await p.getByRole('dialog', { name: '돌려보내기' }).getByRole('button', { name: '돌려보내기' }).click(); t('결재: 까닭을 묻는다', await p.getByText(/까닭이 비어/).isVisible()); }),
    flow('알림', async () => { const p = await open('notifications'); await btn(p, '모두 읽음').click(); t('알림: 모두 읽는다', await p.getByText('모두 읽었습니다').isVisible()); }),
    flow('게시글', async () => { const p = await open('post'); const f = p.getByRole('textbox', { name: '댓글' }); await f.fill('확인했어요'); await f.press('Enter'); await btn(p, '댓글 삭제').click(); await W(p); await btn(p, '삭제').click(); await W(p, 400); t('게시글: 댓글을 달고 지운다', await p.getByText('확인했어요').count() === 0); }),
    flow('실패에서 다시', async () => { const p = await open('states', 1440, 'light', 'error'); await btn(p, '다시 시도').click(); await W(p, 1500); t('상태: 다시 불러온다', await p.getByRole('list', { name: '파일' }).isVisible()); }),
    flow('사이트의 패턴', async () => {
      const c = await b.newContext({ viewport: { width: 1440, height: 900 }, permissions: ['clipboard-read', 'clipboard-write'] }); const p = await c.newPage(); p.setDefaultTimeout(20000); await p.goto(`${DEMO}#/patterns`); await W(p, 500);
      t('사이트: 그림이 모두 있다', await p.locator('#main a img').count() === 34); await p.getByRole('searchbox', { name: '패턴 찾기' }).fill('결재'); await p.locator('#main a', { hasText: '결재함' }).click(); await W(p, 600);
      t('사이트: 패턴이 열린다', await p.frameLocator('iframe').getByRole('heading', { level: 1 }).innerText() === '결재함'); await btn(p, '부탁하는 말 복사').click(); t('사이트: 부탁하는 말', (await p.evaluate(() => navigator.clipboard.readText())).includes('patterns/approvals.tsx'));
      await btn(p, '코드 복사').click(); t('사이트: 코드가 파일과 같다', await p.evaluate(() => navigator.clipboard.readText()) === readFileSync(join(root, 'patterns/approvals.tsx'), 'utf8')); await p.getByRole('radio', { name: '휴대폰' }).click(); await W(p, 400); t('사이트: 휴대폰 폭', Math.abs((await p.locator('iframe').boundingBox()).width - 388) <= 2, await p.locator('iframe').boundingBox());
    }),
  );
  await Promise.all([0, 1, 2, 3].map(async () => { for (let j; (j = jobs.shift());) await j(); }));
  t('콘솔 오류 없음', !errs.length, errs.slice(0, 5)); await b.close(); finish('patterns', bad);
})();
