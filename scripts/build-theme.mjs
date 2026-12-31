// tokens/*.json → theme.css(Tailwind 4 테마) · docs/tokens.md(AI가 읽는 이름표)
import { readFileSync, writeFileSync } from 'node:fs';

const ROOT = new URL('..', import.meta.url);
const FILES = ['color-primitive', 'color-role', 'typography', 'scale-primitive', 'scale-role', 'layout', 'motion', 'opacity', 'text-style', 'shadow', 'gradient'];
const REF = /\{([\w-]+)\}/g;
const tokens = new Map();
for (const file of FILES) {
  for (const [name, t] of Object.entries(JSON.parse(readFileSync(new URL(`tokens/${file}.json`, ROOT), 'utf8')))) {
    if (name.startsWith('$')) continue;
    const value = String(t.$value).replace(REF, (_, r) => {
      if (r === 'font-sans') return 'var(--font-sans)'; // 프로젝트가 --font-sans를 바꾸면 글자 전체가 따라간다
      if (!tokens.has(r)) throw new Error(`${name}이 가리키는 토큰이 없다: ${r}`);
      return tokens.get(r).value;
    });
    tokens.set(name, { name, file, value, description: t.$description ?? '', decoration: t.$decoration });
  }
}
const all = [...tokens.values()];

const theme = [];
for (const t of all) {
  const color = t.file === 'color-role' && t.name.match(/^(bg|fg|border)-(.+)$/);
  if (color) theme.push([`--${{ bg: 'background', fg: 'text', border: 'border' }[color[1]]}-color-${color[2]}`, t.value]);
  else if (/^(space|size)-/.test(t.name)) theme.push([`--spacing-${t.name}`, t.value]);
  else if (/^radius-\d/.test(t.name)) theme.push([`--${t.name}`, t.value]);
  else if (t.file === 'shadow') theme.push([`--${t.name}`, t.value]);
  else if (t.file === 'gradient') theme.push([`--background-image-${t.name}`, t.value]);
}
const v = (n) => tokens.get(n).value;
const read = (f) => JSON.parse(readFileSync(new URL(`tokens/${f}.json`, ROOT), 'utf8'));

// ── 토큰 이름 → Tailwind 변수 이름. 모드 · 폭에 따라 바뀌는 값은 값이 아니라 변수로 적는다 ──
const key = (n) => {
  const color = n.match(/^(bg|fg|border)-(.+)$/);
  return color ? `--${{ bg: 'background', fg: 'text', border: 'border' }[color[1]]}-color-${color[2]}` : `--spacing-${n}`;
};
const ref = (n) => { v(n); return `var(${key(n)})`; };

// ── 어두운 화면 ──
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const resolve = (x) => {
  const mix = x.match(/^mix\(\{([\w-]+)\}, \{([\w-]+)\}, (\d+)\)$/);
  if (!mix) return x.replace(REF, (_, r) => v(r));
  const [a, b] = [hex(v(mix[1])), hex(v(mix[2]))], w = mix[3] / 100;
  return `#${a.map((c, i) => Math.round(c * w + b[i] * (1 - w)).toString(16).padStart(2, '0')).join('')}`;
};
const dark = read('color-dark');
const shades = (o, pad) => Object.entries(o).map(([n, x]) => { v(n); return `${pad}${key(n)}: ${resolve(x)};`; }).join('\n');
const SHADOW = { 'shadow-1': '0 1px 3px rgba(0, 0, 0, 0.4)', 'shadow-2': '0 1px 3px rgba(0, 0, 0, 0.4), 0 6px 16px rgba(0, 0, 0, 0.5)', 'shadow-3': '0 2px 6px rgba(0, 0, 0, 0.4), 0 12px 32px rgba(0, 0, 0, 0.6)' };
const DARK = (pad) => `${pad}color-scheme: dark;\n${shades(dark.role, pad)}\n${Object.entries(SHADOW).map(([n, x]) => `${pad}--${n}: ${x};`).join('\n')}`;

// ── 폭 · 터치 ──
const responsive = read('responsive');
const sizes = (o) => Object.entries(o).map(([n, x]) => { v(n); return `    ${key(n)}: ${x};`; }).join('\n');
const OFF = ['--color-*', '--spacing', '--spacing-*', '--container-*', '--text-*', '--font-weight-*', '--leading-*', '--tracking-*', '--radius-*', '--shadow-*', '--inset-shadow-*', '--drop-shadow-*', '--breakpoint-*'];
const textStyles = all.filter((t) => t.file === 'text-style');

writeFileSync(new URL('theme.css', ROOT), `/* 자동 생성 파일 — 직접 고치지 않는다. 원본: tokens/*.json · scripts/build-theme.mjs (npm run build)
   전역 CSS에서 @import "tailwindcss"; 바로 다음 줄에 불러온다. */
@source "./dist";

@theme {
  /* Tailwind 기본 색 · 간격 · 글자 · 둥글기 · 그림자를 끈다 — 토큰에 있는 이름만 남는다 */
${OFF.map((k) => `  ${k}: initial;`).join('\n')}
  --spacing-0: 0px;
  /* 폭의 경계는 둘뿐이다 — 휴대폰 < 768 ≤ 태블릿 < 1024 ≤ 데스크톱 */
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --color-transparent: transparent;
  --color-current: currentColor;
  --default-transition-duration: ${v('motion-duration-state')};
  --default-transition-timing-function: ${v('motion-easing-state')};

${theme.map(([k, x]) => `  ${k}: ${x};`).join('\n')}

  /* Dialog 폭 */
  --container-dialog-xs: 320px;
  --container-dialog-s: 480px;
  --container-dialog-m: 560px;
  --container-dialog-l: 680px;
  --container-dialog-xl: 880px;

  /* 뜨는 목록 · 안내 폭 */
  --container-menu-min: 160px;
  --container-menu-max: 320px;
  --container-tooltip: 320px;
  --container-toast: 480px;
  --container-popover-s: 320px;
  --container-popover-m: 480px;
  --container-popover-l: 600px;

  /* 불러오는 중 */
  --animate-spinner: kion-spin 1.2s linear infinite;
  --animate-skeleton: kion-skeleton 1.5s linear infinite;
  --animate-progress: kion-progress 1.4s ease-in-out infinite;
  @keyframes kion-spin { to { transform: rotate(1turn); } }
  @keyframes kion-skeleton { from { background-position: 100% 0; } to { background-position: -100% 0; } }
  @keyframes kion-progress { from { transform: translateX(-100%); } to { transform: translateX(286%); } }
}

/* 다른 색을 가리키는 것 — 어두운 화면과 뜨는 면에서도 그 자리의 색을 따르게 inline으로 둔다 */
@theme inline {
  --shadow-focus: 0 0 0 ${v('stroke-2')} ${ref('border-inverse-focus')}, 0 0 0 calc(2 * ${v('stroke-2')}) ${ref('border-neutral-focus')};
  --shadow-focus-in: inset 0 0 0 ${v('stroke-2')} ${ref('border-neutral-focus')};
  --shadow-focus-cell: inset 0 0 0 ${v('stroke-2')} ${ref('border-neutral-focus')}, inset 0 0 0 calc(2 * ${v('stroke-2')}) ${ref('border-inverse-focus')};
  --shadow-focus-float: 0 0 0 ${v('stroke-2')} ${ref('border-inverse-focus')}, 0 0 0 calc(2 * ${v('stroke-2')}) ${ref('border-neutral-focus')}, var(--shadow-3);
  --shadow-line-in-b: inset 0 calc(-1 * ${v('stroke-1')}) 0 ${ref('border-neutral-2')};
  --shadow-line-in-l: inset ${v('stroke-1')} 0 0 ${ref('border-neutral-2')};
  --shadow-line-b: 0 ${v('stroke-1')} 0 ${ref('border-neutral-2')};
  --shadow-line-t: 0 calc(-1 * ${v('stroke-1')}) 0 ${ref('border-neutral-2')};
  --shadow-today: inset 0 0 0 ${v('stroke-1')} ${ref('border-neutral-3')};
  --shadow-cutout: 0 0 0 ${v('stroke-2')} ${ref('bg-neutral-1')};
  --border-color-spinner-track: ${ref('bg-neutral-4')};
  --text-color-disabled-dot: ${ref('bg-inverse-disabled')};
  --background-color-tab-active: ${ref('border-brand-selected')};
}

/* 어두운 화면 — <html data-theme="dark">. system은 기기 설정을 따른다. 적지 않으면 늘 밝다 */
[data-theme] { color: ${ref('fg-neutral-1')}; }
:root { color-scheme: light; }
[data-theme="dark"] {
${DARK('  ')}
}
@media (prefers-color-scheme: dark) {
  [data-theme="system"] {
${DARK('    ')}
  }
}
@custom-variant dark {
  &:where([data-theme="dark"], [data-theme="dark"] *) { @slot; }
  @media (prefers-color-scheme: dark) { &:where([data-theme="system"], [data-theme="system"] *) { @slot; } }
}

/* 떠 있는 면 — 어두운 화면에서는 그림자가 안 보여 한 단계 밝은 면으로 구분한다. 안에 든 것의 색도 함께 올라간다 */
/* 진한 브랜드 면 위 — 안에 든 버튼이 흰 버튼 · 흰 테두리로 바뀐다. 면의 색은 두 화면에서 모두 진하다 */
@utility surface-strong {
  ${key('bg-brand-1')}: ${v('gray-white')};
  ${key('bg-brand-1-hover')}: ${v('gray-100')};
  ${key('bg-brand-1-pressed')}: ${v('gray-200')};
  ${key('fg-inverse-1')}: ${v('brand-700')};
  ${key('bg-neutral-1')}: transparent;
  ${key('bg-neutral-1-hover')}: rgba(255, 255, 255, 0.14);
  ${key('bg-neutral-1-pressed')}: rgba(255, 255, 255, 0.24);
  ${key('border-neutral-1')}: rgba(255, 255, 255, 0.6);
  ${['fg-neutral-1', 'fg-neutral-2', 'fg-neutral-2-hover', 'fg-neutral-2-pressed', 'fg-brand-1', 'fg-brand-1-hover', 'fg-brand-1-pressed'].map((n) => `${key(n)}: ${v('gray-white')};`).join('\n  ')}
}

@utility surface-raised {
  background-color: ${ref('bg-neutral-1')};
  @variant dark {
${shades(dark.raised, '    ')}
  }
}

/* 폭 — 배치에 쓰는 여백이 저절로 줄어든다 */
@media (width < 1024px) {
  :root {
${sizes(responsive.tablet)}
  }
}
@media (width < 768px) {
  :root {
${sizes(responsive.phone)}
  }
}
/* 터치 — 손가락으로 누르는 기기에서는 컨트롤이 저절로 커진다 */
@media (pointer: coarse) {
  :root {
${sizes(responsive.touch)}
  }
}

/* 쓸 수 없음 — <button disabled>와 <a aria-disabled="true">를 함께 받는다. Hover · 누름보다 뒤에 와서 이긴다 */
@custom-variant off (&:is(:disabled, [aria-disabled="true"]));

/* 테두리가 있는 컨트롤의 좌우 여백 — 여백에서 선 굵기를 뺀다 */
@utility px-control-* {
  padding-inline: calc(--value(--spacing-space-inset-control-*) - ${v('stroke-1')});
}

/* 뜨는 창 — 순서는 나중에 연 것이 위 */
@utility z-layer {
  z-index: 1000;
}

/* 창 끝과 띄우는 여백을 뺀 최대 크기 */
@utility max-size-window {
  max-width: calc(100vw - 2 * ${ref('space-layout-margin')});
  max-height: calc(100dvh - 2 * ${ref('space-layout-margin')});
}

/* 넘칠 때만 막대가 생기는 자리 — 표 · 목록 · 가로 스크롤 */
@utility scroll-area {
  overflow: auto;
  &::-webkit-scrollbar { width: 14px; height: 14px; }
  &::-webkit-scrollbar-thumb {
    border: ${v('space-4')} solid transparent;
    border-radius: ${v('radius-full')};
    background: ${ref('bg-neutral-6')} padding-box;
  }
  &::-webkit-scrollbar-thumb:hover { background: ${ref('bg-neutral-6-hover')} padding-box; }
  &::-webkit-scrollbar-thumb:active { background: ${ref('bg-neutral-6-pressed')} padding-box; }
  @supports not selector(::-webkit-scrollbar) { scrollbar-width: thin; }
}

/* 세로로 스크롤되는 자리 — 막대 자리(14px)를 오른쪽 여백에서 뺀다 */
@utility scroll-container {
  --kion-scrollbar: 14px;
  overflow-y: scroll;
  overscroll-behavior: contain;
  padding-right: calc(${ref('space-inset-container-m')} - var(--kion-scrollbar));
  &::-webkit-scrollbar { width: var(--kion-scrollbar); }
  &::-webkit-scrollbar-thumb {
    border: ${v('space-4')} solid transparent;
    border-radius: ${v('radius-full')};
    background: ${ref('bg-neutral-6')} padding-box;
  }
  &::-webkit-scrollbar-thumb:hover { background: ${ref('bg-neutral-6-hover')} padding-box; }
  &::-webkit-scrollbar-thumb:active { background: ${ref('bg-neutral-6-pressed')} padding-box; }
  @supports not selector(::-webkit-scrollbar) {
    --kion-scrollbar: 0px;
    scrollbar-width: thin;
  }
  /* 터치 기기의 막대는 내용 위에 떠서 자리를 차지하지 않는다 */
  @media (pointer: coarse) { --kion-scrollbar: 0px; }
}

/* 고르면 굵어지는 글 — 굵은 글의 폭을 미리 잡아 옆 글이 밀리지 않게. data-text에 같은 글을 준다 */
@utility bold-spacer {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  min-width: 0;
  &::after {
    content: attr(data-text) / "";
    height: 0;
    overflow: hidden;
    visibility: hidden;
    font-weight: 700;
    pointer-events: none;
    user-select: none;
  }
}

/* 위젯 뼈대 — 흐르는 회색 */
@utility bg-skeleton {
  background: linear-gradient(90deg, ${ref('bg-neutral-4')} 0%, ${ref('bg-neutral-3')} 40%, ${ref('bg-neutral-4')} 80%) 0 0 / 200% 100%;
}

/* 텍스트 스타일 — 글꼴 · 크기 · 굵기 · 행간을 한 번에 */
${textStyles.map((t) => `@utility text-${t.name} { font: ${t.value};${t.decoration ? ` text-decoration: ${t.decoration};` : ''} }`).join('\n')}

/* 32px부터의 큰 그림 — 선 2px */
@utility icon-large {
  stroke-width: 2px;
}

@layer base {
  /* 아이콘 기본값 — 16px, 선 1.25px. 크기가 바뀌어도 선 굵기는 같다. 색은 옆 글자를 따른다 */
  .lucide {
    display: inline-block;
    flex: none;
    width: 16px;
    height: 16px;
    vertical-align: -0.2em;
    stroke-width: 1.25px;
  }
  .lucide > * { vector-effect: non-scaling-stroke; }
  .lucide:is(.size-space-32, .size-space-40, .size-space-48, .size-space-64) { stroke-width: 2px; }
  body { font: ${v('body-regular')}; color: ${ref('fg-neutral-1')}; background: ${ref('bg-neutral-1')}; word-break: keep-all; overflow-wrap: break-word; } /* 줄 끝에서 낱말을 쪼개지 않는다. 한 줄보다 긴 낱말만 나눈다 */
}
`);

// ── AI가 읽는 이름표 — 상태(-hover · -pressed)는 규칙으로 한 번만 적는다 ──
const row = (cls, d) => `| \`${cls}\` | ${d.replace(/\s*\n\s*/g, ' ').replace(/\|/g, '/')} |`;
const states = new Set(all.map((t) => t.name));
const table = (title, head, rows) => `## ${title}\n\n| ${head} | 쓰는 곳 |\n|---|---|\n${rows.join('\n')}\n`;
const HIDE = /^(bg-thumb|bg-segment)/;
const narrow = (n) => { const x = [responsive.tablet[n], responsive.phone[n]]; return x[0] || x[1] ? ` (태블릿 ${x[0] ?? v(n)} · 휴대폰 ${x[1] ?? x[0]})` : responsive.touch[n] ? ` (터치 ${responsive.touch[n]})` : ''; };
const colors = (p, cls) => all.filter((t) => t.file === 'color-role' && !HIDE.test(t.name) && t.name.startsWith(`${p}-`) && !/-(hover|pressed)$/.test(t.name) && !/palette|gradient/.test(t.name))
  .map((t) => row(`${cls}-${t.name.slice(p.length + 1)}`, t.description + (states.has(`${t.name}-hover`) ? ' ◦' : '')));
writeFileSync(new URL('docs/tokens.md', ROOT), `# 토큰 이름표 — 화면을 직접 짤 때 쓰는 Tailwind 클래스

> 자동 생성 파일(\`npm run build\`). 여기 없는 이름은 스타일이 나오지 않는다. 지어내지 않는다.
> ◦ 표시는 \`hover:이름-hover\` · \`active:이름-pressed\`가 있다.
> 색은 어두운 화면에서, 간격과 크기는 좁은 화면과 터치에서 저절로 바뀐다. \`dark:\`로 색을 따로 적지 않는다.
> 간격은 자리 이름(\`space-layout-*\` · \`space-inset-*\` · \`space-gap-*\`)을 먼저 찾고, 없을 때만 숫자 이름(\`space-8\`)을 쓴다.

${table('글자', '클래스', textStyles.map((t) => row(`text-${t.name}`, t.description)))}
${table('글자 색', '클래스', colors('fg', 'text'))}
${table('바탕 색', '클래스', colors('bg', 'bg'))}
${table('테두리 색', '클래스 (`border`와 함께)', colors('border', 'border'))}
${table('간격 · 크기', '이름 (`gap-` · `p-` · `mt-` · `h-` · `w-` 뒤에 붙인다)', all.filter((t) => /^(space|size)-/.test(t.name)).map((t) => row(t.name, `${t.value}${narrow(t.name)} · ${t.description}`)))}
${table('둥글기 · 그림자', '클래스', all.filter((t) => /^radius-\d/.test(t.name)).map((t) => row(t.name.replace('radius', 'rounded'), t.description)).concat(all.filter((t) => t.file === 'shadow').map((t) => row(t.name, t.description))))}`);
const icons = read('icons');
const iconGroups = Object.entries(icons).filter(([k]) => !k.startsWith('$')).map(([g, list]) => [g, Object.entries(list)]);
const map = iconGroups.flatMap(([, list]) => list);
const iconDoc = readFileSync(new URL('docs/icons.md', ROOT), 'utf8');
// 문서 사이트의 아이콘 표 — 이름표의 아이콘만 가져온다
writeFileSync(new URL('demo/icons.gen.ts', ROOT), `// tokens/icons.json에서 만들어진다 — 손으로 고치지 않는다\nimport { ${map.map(([n]) => n).join(', ')} } from 'lucide-react';\nexport const ICONS = [${iconGroups.flatMap(([g, list]) => list.map(([n, use]) => `[${JSON.stringify(n)}, ${n}, ${JSON.stringify(use)}, ${JSON.stringify(g)}]`)).join(', ')}] as const;\n`);
writeFileSync(new URL('docs/icons.md', ROOT), iconDoc.replace(/<!-- 이름표 시작 -->[\s\S]*<!-- 이름표 끝 -->/, `<!-- 이름표 시작 -->\n${iconGroups.map(([g, list]) => `### ${g}\n\n${list.map(([n, use]) => `\`${n}\` ${use}`).join(', ')}`).join('\n\n')}\n<!-- 이름표 끝 -->`));
console.log(`테마 ${theme.length} · 텍스트 스타일 ${textStyles.length}`);
