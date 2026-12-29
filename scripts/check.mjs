#!/usr/bin/env node
// 화면 코드가 디자인시스템을 지키는지 본다
// 사용: kion-check <폴더 | 파일…> [--css src/app.css] [--json]    종료 코드: 0 통과 · 1 막힘 · 2 검사할 수 없음
//   --css  프로젝트의 전역 CSS. 프로젝트가 더한 유틸리티(@utility · @theme)까지 있는 이름으로 본다
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, relative, resolve } from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const SELF = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const json = args.includes('--json');
const cssAt = args.indexOf('--css');
const css = cssAt === -1 ? null : resolve(args[cssAt + 1]);
const roots = args.filter((a, i) => !a.startsWith('--') && (cssAt === -1 || i !== cssAt + 1));
if (!roots.length) { console.error('사용: kion-check <폴더 | 파일…> [--css src/app.css] [--json]'); process.exit(2); }

const files = [];
const walk = (p) => {
  if (!existsSync(p)) { console.error(`kion-check: ${p}가 없다`); process.exit(2); }
  if (statSync(p).isFile()) { if (/\.(tsx|jsx)$/.test(p)) files.push(p); return; }
  for (const n of readdirSync(p)) if (!/^(node_modules|dist|build|out|\..*)$/.test(n)) walk(join(p, n));
};
roots.forEach((r) => walk(resolve(r)));
if (!files.length) { console.error('kion-check: 검사할 .tsx · .jsx가 없다'); process.exit(2); }

// ── Tailwind에 직접 묻는다 — 스타일이 나오지 않는 이름은 없는 이름이다 ──
const from = (base) => createRequire(join(base, 'x.js'));
const find = (id) => { for (const b of [process.cwd(), SELF]) try { return from(b).resolve(id); } catch {} throw new Error(`${id}를 찾을 수 없다`); };
const tw = await import(pathToFileURL(find('tailwindcss')).href);
const load = tw.__unstable__loadDesignSystem ?? tw.default?.__unstable__loadDesignSystem;
if (!load) { console.error('kion-check: tailwindcss 4가 필요하다'); process.exit(2); }
const entry = css ? readFileSync(css, 'utf8') : '@import "tailwindcss";\n@import "kion-ds/theme.css";';
const ds = await load(entry, {
  base: css ? dirname(css) : process.cwd(),
  loadStylesheet: async (id, base) => {
    const path = id === 'tailwindcss' ? find('tailwindcss/index.css') : id === 'kion-ds/theme.css' ? join(SELF, 'theme.css') : id.startsWith('.') ? resolve(base, id) : from(base).resolve(id);
    return { path, base: dirname(path), content: readFileSync(path, 'utf8') };
  },
  loadModule: async () => { throw new Error('플러그인은 지원하지 않는다'); },
});
const known = new Map();
const exists = (c) => { if (!known.has(c)) known.set(c, ds.candidatesToCss([c])[0] !== null); return known.get(c); };

// ── 읽기 도우미 ─────────────────────────────────────────────────
const blank = (s) => s.replace(/[^\n]/g, ' ');
const stripComments = (s) => s.replace(/\{\/\*[\s\S]*?\*\/\}|\/\*[\s\S]*?\*\//g, blank).replace(/(^|[^:"'`])\/\/[^\n]*/g, (m, a) => a + blank(m.slice(a.length)));
const balanced = (s, i, open = '{', close = '}') => { let d = 0; for (let j = i; j < s.length; j++) { if (s[j] === open) d++; else if (s[j] === close && !--d) return j + 1; } return s.length; };
/** 문자열 안의 클래스들 [이름, 자리]. 템플릿의 ${…} 안도 보고, 비교하는 값(size === 's')은 건너뛴다 */
const words = (s, at) => {
  const out = [];
  for (let i = 0; i < s.length; i++) {
    const q = s[i];
    // 클래스를 합치는 함수가 아니면 인자는 클래스가 아니다 — box({ size: 's' })
    if (q === '(' && /[\w$]$/.test(s.slice(0, i)) && !/(?:^|[^\w$])(?:cn|cx|clsx|classNames|twMerge|twJoin)$/.test(s.slice(0, i))) { i = balanced(s, i, '(', ')') - 1; continue; }
    if (q !== '"' && q !== "'" && q !== '`') continue;
    const start = i; let text = '';
    for (i++; i < s.length && s[i] !== q; i++) {
      if (s[i] === '\\') { text += '\0\0'; i++; }
      else if (q === '`' && s[i] === '$' && s[i + 1] === '{') { const end = balanced(s, i + 1); out.push(...words(s.slice(i + 2, end - 1), at + i + 2)); text += '\0'.repeat(end - i); i = end - 1; }
      else text += s[i];
    }
    if (/[=!]==?\s*$/.test(s.slice(0, start)) || /^\s*[=!]==?/.test(s.slice(i + 1))) { if (start > 0) continue; }
    for (const w of text.matchAll(/\S+/g)) if (!w[0].includes('\0')) out.push([w[0], at + start + 1 + w.index]);
  }
  return out;
};
/** <태그 …>의 속성 부분 */
const tags = (code) => [...code.matchAll(/<([A-Za-z][\w.]*)(?=[\s/>])/g)].map((m) => {
  let j = m.index + m[0].length; const start = j;
  while (j < code.length && code[j] !== '>') { if (code[j] === '{') j = balanced(code, j); else if (code[j] === '"' || code[j] === "'") j = code.indexOf(code[j], j + 1) + 1 || code.length; else j++; }
  return { name: m[1], index: m.index, start, attrs: code.slice(start, j) };
});
/** 이 태그의 속성만 — 속성 값 안에 든 다른 태그의 것은 가린다 */
const own = (t) => { let d = 0; return t.top ??= [...t.attrs].map((c) => { if (c === '}') d--; const out = d > 0 ? ' ' : c; if (c === '{') d++; return out; }).join(''); };
const attr = (t, name) => {
  const m = own(t).match(new RegExp(`(?:^|\\s)${name}=`)); if (!m) return null;
  const i = m.index + m[0].length;
  const end = t.attrs[i] === '{' ? balanced(t.attrs, i) : t.attrs.indexOf(t.attrs[i], i + 1) + 1;
  return { text: t.attrs.slice(i, end), at: t.start + i };
};

// 디자인시스템에서 가져온 이름이면 모두 컴포넌트다
const NATIVE = { button: 'Button · IconButton', dialog: 'Dialog · AlertDialog', textarea: 'TextArea · MessageField', select: 'Dropdown', table: 'Table', progress: 'ProgressBar', meter: 'Meter' };
const INPUTS = { checkbox: 'Checkbox · Toggle', radio: 'RadioGroup · SegmentedControl', file: 'FileButton · DropZone', date: 'DateField', time: 'TimeField', color: 'ColorPicker' };
const OTHER_ICONS = /from\s+["'](react-icons(?:\/[^"']*)?|@heroicons\/[^"']*|@radix-ui\/react-icons|@phosphor-icons\/[^"']*|@tabler\/icons-react|@mui\/icons-material[^"']*|@fortawesome\/[^"']*)["']/g;
const LOOK = /^(?:bg|text|border|rounded|shadow|p|px|py|pt|pb|pl|pr|ps|pe|h|min-h|max-h|size|font|leading|opacity|ring|outline)(?:-|$)/;
const VALUE = /^-?(?:bg|text|border|rounded|shadow|gap|gap-x|gap-y|space-x|space-y|p[xytblrse]?|m[xytblrse]?|size|font|leading|tracking|z|top|right|bottom|left|inset|h|min-h|max-h)-\[|^-?(?:w|min-w|max-w)-\[\d+(?:px|rem)\]/;
/** 화면이 높이를 주는 것 */
const SIZED = new Set(['Skeleton', 'Card', 'Table', 'Calendar', 'GanttChart', 'Chart', 'TabPanel', 'DropZone', 'LeadingTile', 'ScrollArea', 'Board', 'Timetable']);
const utility = (c) => c.replace(/^!|!$/g, '').split(/:(?![^[(]*[\])])/).pop();

const ICONS = Object.assign({}, ...Object.values(JSON.parse(readFileSync(join(SELF, 'tokens/icons.json'), 'utf8'))).filter((g) => typeof g === 'object'));
/** 뜻이 같은데 표에 다른 이름으로 있는 것 */
const SAME = { Trash: 'Trash2', Edit: 'Pencil', Edit2: 'Pencil', Edit3: 'Pencil', PencilLine: 'Pencil', SquarePen: 'Pencil', Home: 'House', MoreHorizontal: 'Ellipsis', MoreVertical: 'EllipsisVertical', Filter: 'ListFilter', Funnel: 'ListFilter', AlertTriangle: 'TriangleAlert', AlertCircle: 'CircleAlert', HelpCircle: 'CircleQuestionMark', CircleHelp: 'CircleQuestionMark', CheckCircle: 'CircleCheck', CheckCircle2: 'CircleCheck', Cog: 'Settings', Sliders: 'ListFilter', SlidersHorizontal: 'ListFilter', Settings2: 'Settings', BarChart: 'ChartColumn', BarChart2: 'ChartColumn', BarChart3: 'ChartColumn', RefreshCcw: 'RefreshCw', RotateCw: 'RefreshCw', UserRound: 'User', UsersRound: 'Users', MessageSquareText: 'MessageSquare', XCircle: 'CircleX', CirclePlus: 'Plus', PlusCircle: 'Plus' };
const ICON_SIZES = /^size-space-(?:12|16|20|24|28|32|40|48)$/;
const FIXED = /^w-(?:size-layout-(?:post|panel-[sl])|dialog-\w+|popover-[ml])$/;
const isNext = (file) => { for (let d = dirname(file); ; d = dirname(d)) { const p = join(d, 'package.json'); if (existsSync(p)) return /"next"\s*:/.test(readFileSync(p, 'utf8')); if (d === dirname(d)) return false; } };

// ── 검사 ────────────────────────────────────────────────────────
const found = [];
for (const file of files) {
  const code = stripComments(readFileSync(file, 'utf8'));
  const say = (level, id, index, msg) => found.push({ level, id, at: `${relative(process.cwd(), file)}:${code.slice(0, index).split('\n').length}`, msg });

  for (const m of code.matchAll(OTHER_ICONS)) say('막힘', 'ICON', m.index, `${m[1]} — 아이콘은 lucide-react만 쓴다`);

  const all = tags(code);
  const ours = new Set([...code.matchAll(/import\s*\{([^}]*)\}\s*from\s*["']kion-ds["']/g)].flatMap((m) => m[1].split(',').map((x) => x.trim().split(/\s+as\s+/).pop())));
  const lucide = new Map([...code.matchAll(/import\s*\{([^}]*)\}\s*from\s*["']lucide-react["']/g)].flatMap((m) => m[1].split(',').map((x) => x.trim().split(/\s+as\s+/)).filter((x) => x[0]).map((x) => [x[x.length - 1], x[0].replace(/Icon$/, '')])));
  for (const [, name] of lucide) {
    const at = code.search(new RegExp(`\\b${name}(?:Icon)?\\b`));
    if (SAME[name]) say('막힘', 'ICON', at, `${name} — 같은 뜻에 ${SAME[name]}을 쓴다(docs/icons.md)`);
    else if (!ICONS[name] && !/^(?:type |Lucide)/.test(name)) say('제안', 'ICON', at, `${name} — 아이콘 표에 없다. 같은 뜻이 표에 있는지 본다(docs/icons.md)`);
  }
  if (!/^\s*["']use client["']/.test(code) && isNext(file)) for (const t of all) if (ours.has(t.name) && /=\{\s*(?:async\s*)?(?:\([^)]*\)|\w+)\s*=>|[{,]\s*\w+:\s*\([^)]*\)\s*=>/.test(t.attrs)) say('막힘', 'NEXT', t.index, `<${t.name}>에 함수를 넘겼다 — 서버 컴포넌트에서는 화면이 터진다. 파일 첫 줄에 'use client'`);
  // 문서가 시키는 자리의 <a> — render={<a href />} · brand={<a>로고</a>}
  const slots = all.filter((t) => ours.has(t.name.split('.')[0])).flatMap((t) => ['render', 'brand'].map((n) => attr(t, n))).filter(Boolean).map((a) => [a.at, a.at + a.text.length]);
  const primary = all.filter((t) => t.name === 'Button' && ours.has('Button') && !attr(t, 'variant'));

  for (const t of all) {
    if (lucide.has(t.name)) { const m = own(t).match(/(?:^|\s)(size|strokeWidth|absoluteStrokeWidth|color|width|height)(?==|\s|$)/); if (m) say('막힘', 'ICON', t.index, `<${t.name} ${m[1]}> — 기본값은 theme.css가 정한다. 크기는 className="size-space-20", 색은 text- 클래스`); }
    if (/^(?:div|span|li|p|section|article|td|tr|ul|h\d|img|svg)$/.test(t.name) && attr(t, 'onClick')) say('막힘', 'COMP', t.index, `<${t.name} onClick> — 키보드로 누를 수 없다. Button · ListItem · Card의 onClick을 쓴다`);
    if (t.name === 'a' && !slots.some(([a, b]) => t.index >= a && t.index < b)) say('제안', 'COMP', t.index, '<a> — 글 속 링크면 LinkButton render, 줄 · 카드면 href 속성');
    if (t.name === 'img' && !attr(t, 'alt')) say('막힘', 'A11Y', t.index, '<img>에 alt가 없다 — 꾸밈이면 alt=""');
    if (t.name === 'form') say('제안', 'COMP', t.index, '<form> — Form을 쓰면 간격과 버튼 자리가 맞는다');
    if (/^h[1-6]$/.test(t.name) && !/text-heading|text-body|text-caption/.test(attr(t, 'className')?.text ?? '')) say('막힘', 'TEXT', t.index, `<${t.name}>에 글자 스타일이 없다 — 화면 제목은 Page, 덩어리 제목은 Section, 직접 쓰면 text-heading-*`);
    if (t.name === 'h1' && ours.size) say('제안', 'COMP', t.index, '<h1> — 화면 제목은 Page title이 그린다');
    if (t.name === 'Card' && ours.has('Card') && !/\/\s*$/.test(t.attrs)) {
      let depth = 1; const end = [...code.slice(t.start).matchAll(/<\/Card>/g)][0]; const inner = end ? all.filter((x) => x.name === 'Card' && x.index > t.index && x.index < t.start + end.index) : []; depth = inner.length;
      if (depth) say('막힘', 'COMP', inner[0].index, 'Card 안에 Card가 있다 — 안쪽은 List나 Divider로 나눈다');
    }
    if (NATIVE[t.name]) say('막힘', 'COMP', t.index, `<${t.name}> — 컴포넌트를 쓴다: ${NATIVE[t.name]}`);
    if (t.name === 'input') {
      const type = t.attrs.match(/type=\{?["'](\w+)/)?.[1] ?? 'text';
      if (!/^(?:hidden|range|image)$/.test(type)) say('막힘', 'COMP', t.index, `<input type="${type}"> — 컴포넌트를 쓴다: ${INPUTS[type] ?? 'TextField · SearchField'}`);
    }
    if (t.name === 'svg') say('제안', 'ICON', t.index, '<svg>를 직접 그렸다 — lucide-react에 있는지 본다(로고 · 그림이면 그대로 둔다)');

    const style = attr(t, 'style');
    if (style) for (const m of style.text.matchAll(/#[0-9a-fA-F]{3,8}\b|rgba?\(|(?<![\w.])\d+(?:\.\d+)?px\b/g)) say('막힘', 'VALUE', style.at + m.index, `style에 값을 직접 적었다: ${m[0]} — 토큰 클래스로 적는다(docs/tokens.md)`);
    if (style) for (const m of style.text.matchAll(/\b(color|background(?:Color)?|border(?:Color)?|fill|stroke)\s*:\s*["'](?!var\()[a-z]+["']|\b(padding\w*|margin\w*|gap|fontSize|borderRadius|zIndex|width|height|(?:min|max)(?:Width|Height)|lineHeight)\s*:\s*[1-9]\d*\b(?!%)/g)) say('막힘', 'VALUE', style.at + m.index, `style에 값을 직접 적었다: ${m[0]} — 토큰 클래스로 적는다(docs/tokens.md)`);

    const cls = attr(t, 'className');
    if (cls) for (const [c, at] of words(cls.text, cls.at)) {
      if (/^(?:group|peer)(?:\/[\w-]+)?$/.test(c)) continue;
      const u = utility(c);
      const every = words(cls.text, cls.at).map((w) => w[0]);
      if (/^z-\d/.test(u)) say('막힘', 'LAYER', at, `${c} — 겹치는 순서는 컴포넌트가 정한다. 직접 띄우는 것은 z-layer`);
      if (u === 'fixed' && every.includes('inset-0')) say('막힘', 'LAYER', at, 'fixed inset-0 — 창을 직접 만들지 않는다: Dialog · Panel · AlertDialog');
      if (/(?:^|:)dark:/.test(c) && /^(?:bg|text|border|fill|stroke)-/.test(u)) say('막힘', 'DARK', at, `${c} — 역할 색이 스스로 바뀐다. dark: 색을 지운다(docs/color.md)`);
      if (/^(?:bg|text|border)-palette-/.test(u)) say('제안', 'COLOR', at, `${c} — 구별하는 색은 컴포넌트의 color 속성으로(docs/color.md)`);
      if (/^grid-cols-[2-9]/.test(c)) say('제안', 'WIDTH', at, `${c} — 휴대폰에서도 ${u.slice(10)}칸이 된다. md: · lg:를 앞에 붙인다`);
      if (FIXED.test(c) && !every.some((x) => /(?:^|:)max-w-/.test(x))) say('제안', 'WIDTH', at, `${c} — 휴대폰에서 넘친다. max-w-full을 함께`);
      if (lucide.has(t.name) && /^(?:size|w|h)-/.test(u) && !ICON_SIZES.test(u)) say('막힘', 'ICON', at, `아이콘 크기 ${c} — size-space-12 · 16 · 20 · 24 · 28 · 32 · 40 · 48 가운데`);
      if (VALUE.test(u) && !/\[var\(/.test(u)) say('막힘', 'VALUE', at, `임의 값 ${c} — 토큰 이름으로 적는다(docs/tokens.md)`);
      else if (!exists(c)) say('막힘', 'NAME', at, `없는 이름 ${c} — 스타일이 나오지 않는다(docs/tokens.md)`);
      else if (ours.has(t.name) && !SIZED.has(t.name) && LOOK.test(u)) say('막힘', 'OVERRIDE', at, `<${t.name}>의 모양을 덮었다: ${c} — variant · size로 고른다. className은 자리(바깥 여백 · 폭)만`);
    }
  }

  // 화면에 주요 버튼이 여럿 — 창 · 폼의 끝내는 버튼은 따로 센다
  const ranges = all.filter((t) => /^(?:Dialog|Panel|Popover|AlertDialog|Form|SaveBar|Hero)$/.test(t.name)).map((t) => { const end = code.indexOf(`</${t.name}>`, t.start); return [t.index, /\/\s*$/.test(t.attrs) || end < 0 ? t.start + t.attrs.length : end]; });
  const outside = primary.filter((t) => !ranges.some(([a, b]) => t.index > a && t.index < b));
const parts = [...code.matchAll(/^(?:export )?(?:default )?(?:function\s+[A-Z]|const\s+[A-Z]\w*\s*=)/gm)].map((m) => m.index).concat(code.length);
  parts.slice(0, -1).forEach((from, i) => {
    const here = outside.filter((t) => t.index > from && t.index < parts[i + 1]);
    if (here.length > 1) say('제안', 'BTN', here[1].index, `주요 버튼이 한 화면에 ${here.length}개다 — 가장 중요한 하나만 두고 나머지는 variant="secondary"(BTN-01)`);
  });

  // 버튼 묶음 — 주요 버튼은 하나, 위험 버튼과 함께 두지 않는다
  const groups = [...code.matchAll(/<ButtonGroup\b[\s\S]*?<\/ButtonGroup>/g)].map((m) => [m.index, m[0]]);
  for (const t of all.filter((x) => ['Dialog', 'Panel', 'Popover'].includes(x.name))) { const f = attr(t, 'footer'); if (f) { const parts = f.text.match(/<>[\s\S]*?<\/>/g); for (const p of parts ?? [f.text]) groups.push([f.at, p]); } }
  for (const [at, text] of groups) {
    const v = tags(text).filter((t) => t.name === 'Button').map((t) => attr(t, 'variant')?.text.replace(/["'{}]/g, '') ?? 'primary');
    const primary = v.filter((x) => x === 'primary').length;
    if (primary > 1) say('막힘', 'GROUP', at, `한 묶음에 주요 버튼이 ${primary}개다 — 하나만 두고 나머지는 variant="secondary"`);
    if (primary && v.includes('danger')) say('막힘', 'GROUP', at, '위험 버튼과 주요 버튼이 한 묶음에 있다 — 나머지는 variant="secondary"');
  }
}

const count = (l) => found.filter((f) => f.level === l).length;
if (json) console.log(JSON.stringify({ files: files.length, fail: count('막힘'), suggest: count('제안'), found }, null, 1));
else {
  for (const f of found) console.log(`${f.level} [${f.id}] ${f.at} — ${f.msg}`);
  console.log(`kion-check: ${count('막힘') ? '막힘' : '통과'} — 파일 ${files.length} · 막힘 ${count('막힘')} · 제안 ${count('제안')}`);
}
process.exit(count('막힘') ? 1 : 0);
