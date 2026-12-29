#!/usr/bin/env node
// 글자와 바탕의 대비를 두 모드에서 잰다 — 색 토큰을 고치면 돌린다. 기준: 글자 4.5 · 아이콘과 테두리 3
import { readFileSync } from 'node:fs';
const css = readFileSync(new URL('../theme.css', import.meta.url), 'utf8');
const vars = (text) => new Map([...text.matchAll(/--([\w-]+): (#[0-9a-f]{6});/g)].map((m) => [m[1], m[2]]));
const block = (open) => { const i = css.indexOf(open); let d = 0; for (let j = css.indexOf('{', i); ; j++) { if (css[j] === '{') d++; else if (css[j] === '}' && !--d) return css.slice(i, j); } };
const light = vars(block('@theme {')), dark = new Map([...light, ...vars(block('[data-theme="dark"] {'))]), raised = new Map([...dark, ...vars(block('@utility surface-raised'))]);
const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)).reduce((a, c, i) => a + c * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const COLORS = ['red', 'orange', 'yellow', 'green', 'mint', 'sky', 'blue', 'purple', 'pink', 'gray', 'silver', 'black'];
const LIGHT_ON = new Set(['orange', 'yellow', 'mint', 'sky', 'silver']);
const S = ['neutral-1', 'neutral-1-hover', 'neutral-2', 'neutral-3'];
const pairs = [
  ...['neutral-1', 'neutral-2', 'neutral-3', 'neutral-4', 'brand-1', 'danger-1', 'warning-1', 'success-1', 'info-1'].flatMap((t) => (t === 'neutral-4' ? ['neutral-1'] : S.slice(0, 3)).map((b) => [t, b, 4.5])),
  ...['neutral-1', 'neutral-2', 'neutral-3', 'brand-selected'].map((t) => [t, 'brand-selected', 4.5]), ['neutral-1', 'brand-3', 4.5], ['brand-selected', 'segment', 4.5], ['brand-selected', 'segment-hover', 4.5], ['brand-1', 'brand-3', 4.5],
  ...['brand-1', 'brand-1-hover', 'brand-1-pressed', 'danger-1', 'danger-1-hover', 'inverse-1', 'inverse-2', 'inverse-2-hover'].map((b) => ['inverse-1', b, 4.5]), ['inverse-2', 'inverse-2', 4.5],
  ...['info', 'warning', 'danger', 'success'].flatMap((r) => [['neutral-1', `${r}-2`, 4.5], [`${r}-1`, `${r}-2`, 3], ['brand-1', `${r}-2`, 3]]),
  ...COLORS.flatMap((c) => [[`palette-${c}-2`, `palette-${c}-2`, 4.5], [c === 'black' ? 'palette-on-black' : LIGHT_ON.has(c) ? 'palette-on-light' : 'inverse-1', `palette-${c}-1`, 4.5], [`palette-${c}-1`, 'neutral-1', 3]]),
  ['border:neutral-4', 'neutral-1', 3], ['border:neutral-focus', 'neutral-1', 3], ['border:danger-1', 'neutral-1', 3], ['border:brand-selected', 'neutral-1', 3],
];
let bad = 0;
for (const [mode, map] of [['밝은', light], ['어두운', dark], ['어두운 · 뜨는 면', raised]]) {
  const low = pairs.map(([t, b, min]) => [t, b, min, ratio(map.get(t.startsWith('border:') ? `border-color-${t.slice(7)}` : `text-color-${t}`), map.get(`background-color-${b}`))]).filter((x) => x[3] < x[2]);
  console.log(`${mode} 화면: ${pairs.length}쌍 가운데 기준 미달 ${low.length}`);
  for (const [t, b, min, r] of low) console.log(`  ${t} / ${b} ${r.toFixed(2)} (기준 ${min})`);
  // 밝은 화면에서 구별하는 색(palette)의 미달은 색을 바꾸지 않기로 하고 알리기만 한다 — 상태는 늘 글을 함께 둔다. 나머지는 막는다
  bad += low.filter(([t, b]) => map !== light || !/^palette-/.test(t) && !/^palette-/.test(b)).length;
}
process.exit(bad ? 1 : 0);
