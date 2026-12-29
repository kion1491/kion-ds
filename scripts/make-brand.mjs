#!/usr/bin/env node
// 브랜드 색 바꾸기 — node ds/make-brand.mjs <색상 각도 0 ~ 360> [선명도 배율, 기본 1]
// 지금 brand 12단계의 밝기(상대 휘도)를 그대로 두고 색상만 돌린다. 그래서 흰 글자 · 연한 바탕과의 대비가 바뀌지 않는다
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const hue = Number(process.argv[2]);
const boost = Number(process.argv[3] ?? 1);
if (!(hue >= 0 && hue <= 360) || !(boost > 0)) { console.error('사용: node ds/make-brand.mjs <0 ~ 360> [선명도 배율]  예: 195 청록 · 260 파랑 · 25 빨강 · 145 초록'); process.exit(1); }
const FILE = fileURLToPath(new URL('../tokens/color-primitive.json', import.meta.url));
const CHROMA = { '050': 0.012, 100: 0.03, 150: 0.045, 200: 0.06, 250: 0.075, 300: 0.09, 400: 0.12, 500: 0.16, 600: 0.15, 700: 0.125, 800: 0.1, 900: 0.075 };
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const enc = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
const luminance = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const fromHex = (h) => [1, 3, 5].map((i) => lin(parseInt(h.slice(i, i + 2), 16) / 255));
function oklch(L, C) {
  const a = C * Math.cos((hue * Math.PI) / 180); const b = C * Math.sin((hue * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3; const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3; const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
}
let text = readFileSync(FILE, 'utf8');
for (const [step, chroma] of Object.entries(CHROMA)) {
  const re = new RegExp(`("brand-${step}": \\{"\\$value": ")(#[0-9a-f]{6})`);
  const target = luminance(fromHex(text.match(re)[2]));
  let rgb;
  for (let C = chroma * boost; ; C *= 0.97) { // 화면에 없는 색이면 선명도를 낮춘다
    let lo = 0; let hi = 1;
    for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (luminance(oklch(mid, C)) < target) lo = mid; else hi = mid; }
    rgb = oklch(lo, C);
    if (C < 0.001 || rgb.every((x) => x >= -1e-4 && x <= 1.0001)) break;
  }
  text = text.replace(re, `$1#${rgb.map((x) => Math.round(255 * enc(Math.min(1, Math.max(0, x)))).toString(16).padStart(2, '0')).join('')}`);
}
writeFileSync(FILE, text);
console.log(`브랜드 색을 색상 ${hue}로 바꿨다 → npm run build`);
