// 모든 테스트 — 서로 기대지 않으므로 셋씩 함께 돌린다. 창을 많이 여는 patterns와 catalog는 떼어 놓는다. 하나만 볼 때는 node test/<이름>.cjs
const { spawn } = require('node:child_process'); const { join } = require('node:path');
const queue = ['patterns', 'modes', 'parts', 'behavior', 'search', 'catalog', 'nav-resize', 'action-bar', 'check']; let bad = 0;
const one = (name) => new Promise((done) => { const c = spawn(process.execPath, [join(__dirname, `${name}.cjs`)]); let out = ''; c.stdout.on('data', (d) => { out += d; }); c.stderr.on('data', (d) => { out += d; }); c.on('close', (code) => { if (code) { bad++; console.log(`── ${name}\n${out.split('\n').filter((l) => !l.startsWith('ok')).join('\n')}`); } else console.log(`${name}: 통과`); done(); }); });
Promise.all([0, 1, 2].map(async () => { for (let n; (n = queue.shift());) await one(n); })).then(() => { console.log(bad ? `실패한 묶음 ${bad}` : '모두 통과'); process.exitCode = bad ? 1 : 0; });
