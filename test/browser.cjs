// 테스트 공통 — 데모 화면을 열 브라우저. 날짜가 들어간 화면이 있어 시계를 멈춘다
const { chromium } = require('playwright');
const { resolve } = require('node:path');
const fs = require('node:fs');

const DEMO = 'file://' + resolve(__dirname, '../demo-dist/index.html');
/** 모든 컴포넌트의 예시가 한 화면에 있는 주소 */
const ALL = DEMO + '#/components/all';
const NOW = new Date('2026-12-29T10:00:00+09:00');
const axe = () => fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

async function launch() {
  if (!fs.existsSync(resolve(__dirname, '../demo-dist/index.html'))) { console.error('먼저 npm run demo:build'); process.exit(2); }
  const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  const newContext = async (options) => {
    const context = await browser.newContext({ locale: 'ko-KR', timezoneId: 'Asia/Seoul', ...options });
    await context.clock.setFixedTime(NOW);
    return context;
  };
  return { newContext, close: () => browser.close() };
}
/** 색이 다 바뀔 때까지 — 느린 컴퓨터에서는 모드를 바꾼 뒤 바뀌는 도중의 색을 재게 된다. 끝없이 도는 것(불러오는 중)은 빼고 본다 */
const settle = async (page) => {
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
  await page.waitForFunction(() => !document.getAnimations().some((a) => a.playState === 'running' && a.effect?.getComputedTiming().endTime !== Infinity), null, { timeout: 15000 });
};
/** 하나라도 틀리면 종료 코드 1 */
const finish = (name, bad) => { if (bad) process.exitCode = 1; console.log(`${name}: ${bad ? `실패 ${bad}` : '통과'}`); };
module.exports = { launch, DEMO, ALL, axe, settle, finish };
