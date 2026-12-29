// kion-check가 잡을 것은 잡고, 문서대로 쓴 것은 잡지 않는다
const { spawnSync } = require('node:child_process'); const { mkdtempSync, writeFileSync, rmSync } = require('node:fs'); const { join, resolve } = require('node:path');
const { finish } = require('./browser.cjs'); let bad = 0; const root = resolve(__dirname, '..');
const dir = mkdtempSync(join(root, '.check-'));
const cases = [
  ['render의 링크', `<NavItem render={<a href="/x" />}>홈</NavItem>`, 0, 0], ['brand의 링크', `<AppShell brand={<a href="/">Kion</a>} />`, 0, 0], ['맨 링크', `<a href="/x">홈</a>`, 0, 1],
  ['높이를 주는 시간표', `<Timetable className="h-space-120" />`, 0, 0], ['높이를 주는 버튼', `<Button className="h-space-48">저장</Button>`, 1, 0], ['임의 값', `<div className="p-[13px]" />`, 1, 0], ['없는 이름', `<div className="p-4" />`, 1, 0], ['맨 버튼', `<button>저장</button>`, 1, 0],
  ['Hero와 카드에 주요 버튼', `<><Hero title="a" actions={<Button variant="primary">시작</Button>} /><Card title="b"><Button variant="primary">고르기</Button></Card></>`, 0, 0],
];
try {
  cases.forEach(([, body], i) => writeFileSync(join(dir, `c${i}.tsx`), `import { AppShell, Button, Card, Hero, NavItem, Timetable } from 'kion-ds';\nexport const X = () => ${body};\n`));
  const r = spawnSync('node', [join(root, 'scripts/check.mjs'), dir, '--json'], { cwd: root, encoding: 'utf8' }); const out = JSON.parse(r.stdout); const all = out.found;
  cases.forEach(([name, , block, hint], i) => { const mine = all.filter((x) => String(x.at).includes(`c${i}.tsx`)); const hints = mine.filter((x) => Object.values(x).includes('제안')).length, blocks = mine.length - hints; const ok = Boolean(blocks) === Boolean(block) && Boolean(hints) === Boolean(hint); if (!ok) bad++; console.log(ok ? 'ok  ' : 'FAIL', name, ok ? '' : JSON.stringify(mine)); });
} finally { rmSync(dir, { recursive: true, force: true }); }
finish('check', bad);
