// 문서 사이트가 보이는 것을 코드에서 뽑는다 — 손으로 적으면 코드와 어긋난다
//   속성: dist/*.d.ts의 타입과 설명, src/*.tsx의 기본값    쓰는 토큰: src/*.tsx의 클래스
//   패턴: patterns/*.tsx의 머리글과 import → demo/patterns.gen.json, docs/patterns.md의 고르는 표
// 결과: demo/props.gen.json   npm run demo · demo:build가 스스로 돌린다
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const root = new URL('..', import.meta.url).pathname;
const read = (p) => readFileSync(root + p, 'utf8');
const parts = JSON.parse(read('demo/components.json'));
const files = readdirSync(root + 'dist').filter((f) => f.endsWith('.d.ts') && f !== 'index.d.ts').map((f) => f.slice(0, -5));
const dts = Object.fromEntries(files.map((f) => [f, read(`dist/${f}.d.ts`)]));
const src = Object.fromEntries(files.map((f) => { for (const x of ['tsx', 'ts']) try { return [f, read(`src/${f}.${x}`)]; } catch {} return [f, '']; }));

/** i에서 시작하는 타입 하나의 끝. 괄호 · 글자 · 설명을 건너뛴다 */
function until(s, i, stops) {
  let d = 0;
  for (; i < s.length; i++) {
    if (s.startsWith('/*', i)) { i = s.indexOf('*/', i) + 1; continue; }
    const c = s[i];
    if (c === "'" || c === '"' || c === '`') { i = s.indexOf(c, i + 1); continue; }
    if (c === '=' && s[i + 1] === '>') { i++; continue; }
    if (d === 0 && stops.includes(c)) return i;
    if ('({[<'.includes(c)) d++; else if (')}]>'.includes(c)) d--;
  }
  return s.length;
}
const split = (s, by) => { const out = []; let at = 0; for (;;) { const e = until(s, at, by); out.push(s.slice(at, e).trim()); if (e >= s.length) return out.filter(Boolean); at = e + 1; } };

function members(body) {
  const out = [];
  for (let i = 0; i < body.length;) {
    const m = body.slice(i).match(/^\s*(?:\/\*\*([\s\S]*?)\*\/\s*)?(?:readonly\s+)?(['"]?[\w-]+['"]?)(\?)?\s*(:|\()/);
    if (!m) { i++; continue; }
    const at = i + m[0].length - (m[4] === '(' ? 1 : 0);
    const end = until(body, at, ';');
    out.push({ name: m[2].replace(/['"]/g, ''), type: body.slice(at, end).trim().replace(/\s+/g, ' '), required: !m[3], desc: (m[1] ?? '').replace(/\s*\n\s*\*?\s*/g, ' ').trim() });
    i = end + 1;
  }
  return out;
}

/** 뜻이 이름에 다 있는 속성 — 코드에 설명이 없으면 이 말을 쓴다. '컴포넌트.속성'이 먼저 */
const WORDS = {
  value: '지금 값. 화면이 값을 쥘 때', defaultValue: '처음 값. 컴포넌트가 값을 쥔다', onValueChange: '값이 바뀌면', checked: '켜짐. 화면이 값을 쥘 때', defaultChecked: '처음부터 켜짐', onCheckedChange: '켜고 끄면',
  pressed: '켜짐. 화면이 값을 쥘 때', defaultPressed: '처음부터 켜짐', onPressedChange: '켜고 끄면', open: '열림. 화면이 값을 쥘 때', defaultOpen: '처음부터 열림', onOpenChange: '열리고 닫힐 때', onChange: '값이 바뀌면',
  size: '크기', disabled: '쓸 수 없음', name: '폼으로 보낼 때의 이름', required: '꼭 있어야 하는 값', placeholder: '입력 예. 비우면 레이블로 채운다', help: '도움말', error: '오류', label: '이름. 화면 낭독기가 읽는다', children: '안에 넣는 것', trigger: '여는 버튼',
  side: '뜨는 쪽', align: '맞추는 쪽', icon: '앞 아이콘 — lucide-react', color: '구별하는 색', count: '개수', title: '제목', description: '보조 설명', href: '옮겨 갈 주소', onClick: '누르면', render: '다른 요소로 그린다', min: '가장 작은 값', max: '가장 큰 값', src: '사진 주소', id: '이름',
  options: '고를 것들. 묶으려면 { label, options }', multiple: '여럿 고른다', variant: '모양', onRemove: '빼면', onClear: '모두 풀면', shortcut: '오른쪽에 보일 단축키', url: '주소', vertical: '세로로', unread: '읽지 않음', interactive: '누를 수 있는 모양', wide: '넓게', shape: 'line 글 한 줄 · rect 네모', to: '끝',
  colors: '보일 색들', format: '날짜를 보이는 글', end: '오른쪽 끝에 놓는 것', items: '보일 것들', steps: '단계들', page: '지금 쪽', onPageChange: '쪽을 옮기면', presence: '접속 상태', 'aria-label': '이름', 'aria-labelledby': '이름이 되는 요소의 id', 'aria-valuetext': '값을 읽는 글', unit: '단위', dot: '앞의 색 점',
  columns: '열들', rows: '줄들', nodes: '항목들', events: '일정들', images: '사진들', onFiles: '고른 파일을 받는다', message: '한 일의 결과', view: '월 · 주 · 일. 화면이 값을 쥘 때', defaultView: '처음 보기', onViewChange: '보기를 바꾸면', defaultDate: '처음 보일 날', onDateChange: '보이는 날이 바뀌면', onEventClick: '일정을 누르면', onRowClick: '줄을 누르면',
  scale: '한 칸의 단위', selected: '고른 것', onSelect: '고르면', onSelectedChange: '고른 것이 바뀌면', onCheckedChangeIds: '', defaultExpanded: '처음부터 펼친 것', onExpandedChange: '펼치고 접으면', sort: '지금 정렬', onSortChange: '정렬을 바꾸면', rowKey: '줄마다 다른 이름', itemKey: '항목마다 다른 이름', reactions: '반응들', onReact: '반응을 누르면', avatar: '<Avatar />', cancelLabel: '그만두는 버튼의 글', showPercent: '비율을 글로 보인다', showCount: 'maxLength와 함께 — 글자 수를 보인다',
  'AvatarChip.name': '사람 이름', 'UserProfile.name': '사람 이름', 'TypingIndicator.name': '적고 있는 사람', 'Breadcrumb.items': '상위 경로들. 지금 화면은 넣지 않는다', 'toast.{ error, action }': '오류로 알릴지, 옆에 둘 행동 하나', 'CardGrid.columns': '넓은 화면의 칸 수', 'Tab.disabled': '쓰지 않는다 — 못 여는 탭은 두지 않는다', 'ListItem.title': '줄의 제목', 'MenuItem.children': '하는 일', 'DateField.size': '달력 안에 넣을 때만', 'InlineTextField.error': '오류 모양',
};
const where = (name) => files.find((f) => new RegExp(`(?:type|interface) ${name}(?:<[^=]*>)?\\s*[={]`).test(dts[f]));
/** 타입 글 → { list: 속성들, base: 함께 받는 바탕 요소 } */
function resolve(type, seen = []) {
  type = type.trim().replace(/^\((.*)\)$/s, '$1');
  const both = split(type, '&');
  if (both.length > 1) return both.map((t) => resolve(t, seen)).reduce((a, b) => ({ list: [...a.list.filter((x) => !b.list.some((y) => y.name === x.name)), ...b.list], base: a.base ?? b.base }));
  const any = split(type, '|');
  if (any.length > 1) {
    const all = any.map((t) => resolve(t, seen)); const names = [...new Set(all.flatMap((r) => r.list.map((x) => x.name)))];
    return { base: all.find((r) => r.base)?.base, list: names.map((n) => { const has = all.map((r) => r.list.find((x) => x.name === n)).filter(Boolean); const types = [...new Set(has.flatMap((x) => (/=>/.test(x.type) ? [x.type] : split(x.type, '|'))))].filter((t) => t !== 'never' && t !== 'undefined'); return { ...has[0], desc: has.find((x) => x.desc)?.desc ?? '', type: types.join(' | '), required: has.length === all.length && has.every((x) => x.required) }; }).filter((x) => x.type) };
  }
  if (type.startsWith('{')) return { list: members(type.slice(1, -1)) };
  const omit = type.match(/^(Omit|Pick|Partial)<([\s\S]*)>$/);
  if (omit) { const [t, keys = ''] = split(omit[2], ','); const r = resolve(t, seen); const has = (n) => new RegExp(`['"]${n}['"]`).test(keys); return { base: r.base, list: omit[1] === 'Partial' ? r.list.map((x) => ({ ...x, required: false })) : r.list.filter((x) => has(x.name) === (omit[1] === 'Pick')) }; }
  const native = type.match(/^ComponentProps(?:WithoutRef)?<['"](\w+)['"]>$/);
  if (native) return { list: [], base: `<${native[1]}>` };
  const id = type.match(/^(\w+)(?:<|$)/)?.[1];
  const f = id && !seen.includes(id) && where(id);
  if (!f) return { list: [], base: /^Base/.test(type) ? 'Base UI' : undefined };
  const m = dts[f].match(new RegExp(`type ${id}(?:<[^=]*>)?\\s*=\\s*`));
  if (!m) return { list: [] };
  const at = m.index + m[0].length;
  return resolve(dts[f].slice(at, until(dts[f], at, ';')), [...seen, id]);
}

function component(name) {
  const f = files.find((x) => new RegExp(`(?:function|const) ${name}\\b`).test(dts[x]));
  if (!f) return null;
  const text = dts[f]; const m = text.match(new RegExp(`(?:/\\*\\*((?:(?!\\*/)[\\s\\S])*)\\*/\\s*)?export declare (?:function|const) ${name}\\b`));
  let i = m.index + m[0].length; let r = { list: [] };
  const generic = text.slice(i).match(/^<(?:const )?(\w+) extends (\w+)/);
  if (text[i] === '<') i = until(text, i + 1, '>') + 1;
  if (text[i] === '(') {
    const end = until(text, i + 1, ')'); const params = split(text.slice(i + 1, end), ',');
    // 함수로 부르는 것(toast)은 인자마다
    if (params.length && !/^\{/.test(params[0]) && !/^(?:props|_)/i.test(params[0])) r = { list: params.map((p) => { const c = until(p, 0, ':'); return { name: p.slice(0, c).replace('?', '').trim(), type: p.slice(c + 1).trim(), required: !p.slice(0, c).includes('?'), desc: '' }; }) };
    else if (params.length) { const p = params[0]; const c = until(p, 0, ':'); r = resolve(p.slice(c + 1)); }
  }
  // 기본값 — 함수가 받는 자리에서 읽는다
  const fn = src[f].match(new RegExp(`function ${name}\\b(?:<[^(]*>)?\\(\\{`)); const defaults = {};
  if (fn) { const at = fn.index + fn[0].length; const inside = src[f].slice(at, until(src[f], at, '}')); for (const one of split(inside, ',')) { const d = one.match(/^['"]?([\w-]+)['"]?(?:\s*:\s*\w+)?\s*=\s*([\s\S]+)$/); if (d) defaults[d[1]] = d[2].replace(/\s+/g, ' '); } }
  const list = r.list.filter((x) => !/^(?:className|ref)$/.test(x.name)).map((x) => ({ ...x, type: x.type.replace(/\/\*\*[\s\S]*?\*\/ ?/g, ''), desc: x.desc || WORDS[`${name}.${x.name}`] || WORDS[x.name] || '', default: defaults[x.name] && !/^(?:use|\[\]$|\{\}$)/.test(defaults[x.name]) ? defaults[x.name] : undefined }));
  // 속성이 받는 모양 — Column · CalendarEvent 같은 이름의 타입을 함께 보인다
  const types = {};
  const dig = (props) => { for (const x of props) for (const id of x.type.match(/\b[A-Z]\w+/g) ?? []) { const g = where(id); if (types[id] || !g || /Props$/.test(id)) continue; const t = resolve(id); const m2 = dts[g].match(new RegExp(`type ${id}(?:<[^=]*>)?\\s*=\\s*`)); const body = dts[g].slice(m2.index + m2[0].length, until(dts[g], m2.index + m2[0].length, ';')).trim(); if (t.list.length) { types[id] = t.list.map((y) => ({ ...y, type: y.type.replace(/\/\*\*[\s\S]*?\*\/ ?/g, ''), desc: y.desc || WORDS[`${id}.${y.name}`] || WORDS[y.name] || '' })); dig(t.list); } else if (body.length < 200 && /^['\d|]/.test(body)) x.type = x.type.replace(new RegExp(`\\b${id}\\b`), body.replace(/\s+/g, ' ')); } };
  if (generic && where(generic[2])) for (const x of list) x.type = x.type.replace(new RegExp(`\\b${generic[1]}\\b`, 'g'), generic[2]);
  dig(list);
  for (const x of list) if (!/=>/.test(x.type)) x.type = [...new Set(split(x.type, '|'))].join(' | ').replace('false | true', 'boolean');
  return { file: f, types: Object.keys(types).length ? types : undefined, desc: (m[1] ?? '').replace(/\s*\n\s*\*?\s*/g, ' ').trim(), base: r.base, className: r.list.some((x) => x.name === 'className') || Boolean(r.base), props: list.sort((a, b) => Number(b.required) - Number(a.required)) };
}

// 쓰는 토큰 — 파일 안의 글자에서 토큰 이름만 고른다
const tokens = [...read('docs/tokens.md').matchAll(/^\| `([a-z][\w-]+)` \|/gm)].map((m) => m[1]);
const known = new Set(tokens);
// 여러 컴포넌트가 함께 쓰는 짜임 — 필드의 틀, 창의 틀, 공통 색
const shared = Object.fromEntries(['styles', 'field', 'sheet'].flatMap((f) => [...src[f].matchAll(/^(?:export )?(?:const|function) (\w+)([\s\S]*?)(?=^(?:export )?(?:const|function|type) |^\/\*\*|(?![\s\S]))/gm)].map((m) => [m[1], m[2]])));
function used(name, f) {
  let text = src[f];
  // 한 파일에 여럿이 있으면 그 함수의 몸만
  const at = text.search(new RegExp(`export (?:function|const) ${name}\\b`));
  const only = text.slice(at, (() => { const n = text.slice(at + 10).search(/\n(?:\/\*\*[^\n]*\*\/\n)?export (?:function|const|type) /); return n < 0 ? text.length : at + 10 + n; })());
  const consts = [...text.matchAll(/^(?:export )?const (\w+)\b[^=\n]*=\s*([\s\S]*?);\n/gm)].map((m) => [m[1], m[2]]).concat(Object.entries(shared));
  text = only;
  for (let more = true, had = new Set(); more;) { more = false; for (const [n, body] of consts) if (!had.has(n) && new RegExp(`\\b${n}\\b`).test(text)) { had.add(n); text += ` ${body}`; more = true; } }
  const found = new Set();
  for (const m of text.matchAll(/[a-z][\w-]*(?:-[\w]+)+/g)) {
    const w = m[0].replace(/-(?:hover|pressed|selected)$/, (x) => (known.has(m[0]) ? x : ''));
    if (known.has(w)) found.add(w);
    const inner = w.match(/(?:space|size)-[a-z0-9-]+$/)?.[0]; if (inner && known.has(inner)) found.add(inner);
  }
  return found;
}

const out = {};
const missing = [];
for (const p of parts) {
  const all = new Set();
  for (const n of p.names) {
    const c = component(n);
    if (!c) { missing.push(n); continue; }
    out[n] = c; for (const t of used(n, c.file)) all.add(t);
  }
  p.tokens = tokens.filter((t) => all.has(t));
}
if (missing.length) { console.error('컴포넌트를 찾지 못했다:', missing.join(', ')); process.exit(1); }
writeFileSync(root + 'demo/props.gen.json', JSON.stringify({ components: out, tokens: Object.fromEntries(parts.map((p) => [p.slug, p.tokens])) }));
console.log(`demo/props.gen.json — 컴포넌트 ${Object.keys(out).length} · 속성 ${Object.values(out).reduce((n, c) => n + c.props.length, 0)}`);
if (process.argv.includes('--show')) for (const [n, c] of Object.entries(out)) console.log(`\n## ${n} (${c.file}) ${c.base ?? ''} — ${c.desc}\n` + c.props.map((x) => `  ${x.required ? '*' : ' '}${x.name}: ${x.type.slice(0, 90)}${x.default ? ` = ${x.default}` : ''} — ${x.desc.slice(0, 60)}`).join('\n'));

// 패턴 — 갈래와 차례는 여기, 이름 · 언제 · 짜임 · 바꿀 것은 파일의 머리글에서
const KINDS = [
  ['목록 · 찾기', '여럿을 늘어놓고 거르고 찾는다', 'tasks projects search'], ['대시보드', '숫자와 할 일을 한눈에 본다', 'dashboard my-day report'], ['상세', '하나를 열어 읽고 고친다', 'order task-detail customer'],
  ['만들기 · 입력', '새로 만들거나 신청한다', 'product step-form quick-add'], ['설정 · 관리', '값과 사람을 다룬다', 'settings account members'], ['로그인 · 시작', '들어오고 처음 시작한다', 'login signup onboarding'],
  ['소개 · 결제', '알리고 고르게 하고 돈을 받는다', 'landing pricing checkout'], ['일정 · 예약', '날과 시간을 다룬다', 'schedule rooms booking'], ['업무 진행', '단계와 기간을 따라 일을 옮긴다', 'board roadmap approvals'],
  ['대화 · 소식', '글을 주고받고 알린다', 'chat notifications post'], ['결과 · 상태', '끝났거나 볼 수 없음을 알린다', 'complete not-found states'],
];
const slugOf = new Map(parts.flatMap((p) => p.names.map((n) => [n, p.slug])));
const patterns = readdirSync(root + 'patterns').filter((f) => f.endsWith('.tsx')).map((f) => {
  const text = read(`patterns/${f}`); const slug = f.slice(0, -4);
  const line = (key) => text.match(new RegExp(`^// ${key}: (.+)$`, 'm'))?.[1];
  const [, title, group] = text.match(/^\/\/ (.+) — (.+)$/m) ?? [];
  const p = { slug, title, group, when: line('언제'), shape: line('짜임'), swap: line('바꿀 것'), alone: line('틀') === '혼자 쓴다', name: text.match(/^export function (\w+)/m)?.[1], parts: [...new Set((text.match(/import \{([^}]*)\} from 'kion-ds'/)?.[1] ?? '').split(',').map((n) => slugOf.get(n.trim())).filter(Boolean))] };
  const lack = Object.entries(p).filter(([, v]) => v === undefined).map(([k]) => k);
  const kind = KINDS.find(([, , slugs]) => slugs.split(' ').includes(slug));
  if (lack.length || !text.startsWith("'use client';") || (slug !== 'frame' && kind?.[0] !== group)) { console.error(`patterns/${f}: 머리글이 모자라거나 갈래가 다르다 — ${lack.join(', ') || `${group} / ${kind?.[0]}`}`); process.exit(1); }
  return p;
});
const bySlug = (slug) => patterns.find((p) => p.slug === slug) ?? (console.error(`patterns/${slug}.tsx가 없다`), process.exit(1));
const kinds = KINDS.map(([name, note, slugs]) => ({ name, note, slugs: slugs.split(' ') }));
writeFileSync(root + 'demo/patterns.gen.json', JSON.stringify({ kinds, patterns: [bySlug('frame'), ...kinds.flatMap((k) => k.slugs.map(bySlug))] }));
const table = kinds.map((k) => `### ${k.name}\n\n| 파일 | 화면 | 언제 |\n|---|---|---|\n${k.slugs.map(bySlug).map((p) => `| \`${p.slug}.tsx\` | ${p.title} | ${p.when} |`).join('\n')}`).join('\n\n');
const guide = read('docs/patterns.md'); const mark = /(<!-- 고르는 표 시작 -->\n)[\s\S]*?(\n<!-- 고르는 표 끝 -->)/;
if (!mark.test(guide)) { console.error('docs/patterns.md에 고르는 표의 자리가 없다'); process.exit(1); }
const next = guide.replace(mark, (_, a, b) => a + table + b);
if (next !== guide) writeFileSync(root + 'docs/patterns.md', next);
console.log(`demo/patterns.gen.json — 패턴 ${patterns.length - 1} · 갈래 ${kinds.length}`);
