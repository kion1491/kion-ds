import type { ComponentType } from 'react';
import { ICONS } from './icons.gen';
import { doc, plain } from './md';
import { FOUNDATIONS, GUIDE, PARTS, PATTERNS, RULES, to } from './routes';
import { ICON_WORDS, LAYOUT, PAGE_WORDS, WORDS } from './search-words';

export const KINDS = [['page', '페이지'], ['component', '컴포넌트'], ['token', '토큰'], ['icon', '아이콘'], ['rule', '규칙']] as const;
export type Kind = (typeof KINDS)[number][0];
export type Hit = { id: string; kind: Kind; name: string; ko?: string; desc?: string; tag: string; href: string; words: string; color?: string; Icon?: ComponentType<{ className?: string }> };

/** 화면 안의 그 자리로 간다. 자리의 이름은 md.tsx의 data-find */
const at = (path: string, find: string) => `${to(path)}?find=${encodeURIComponent(plain(find))}`;
const rows = (md: string) => md.split('\n').filter((l) => /^\| /.test(l)).map((l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));

const DOCS: [string, string, string][] = [
  ['guide/install', '설치 지침 원본', 'docs/start.md'], ['foundations/color', '색', 'docs/color.md'], ['foundations/typography', '글자', 'docs/typography.md'], ['foundations/shape', '모양 · 크기', 'docs/shape.md'],
  ['foundations/layout', '배치', 'docs/layout.md'], ['patterns', '패턴', 'docs/patterns.md'], ['rules', '철칙', 'CLAUDE.md'], ['rules/ui', '화면 규칙', 'docs/ui-rules.md'], ['rules/check', '검사기', 'docs/check.md'],
];

function build(): Hit[] {
  const out: Omit<Hit, 'id'>[] = [];
  // 페이지와 그 안의 제목
  for (const [group, links] of [['가이드', GUIDE], ['파운데이션', FOUNDATIONS], ['컴포넌트', [{ path: 'components', title: '컴포넌트 전체 보기' }, { path: 'components/all', title: '한 화면에 모두' }]], ['패턴', PATTERNS], ['규칙', RULES]] as const)
    for (const l of links) out.push({ kind: 'page', name: l.title, tag: group, href: to(l.path), words: PAGE_WORDS[l.path] ?? '' });
  for (const [path, title, file] of DOCS) for (const m of doc(file).matchAll(/^#{2,3} (.+)$/gm)) out.push({ kind: 'page', name: plain(m[1]), tag: title, href: at(path, m[1]), words: '' });
  // 컴포넌트
  for (const p of PARTS) for (const n of p.names) out.push({ kind: 'component', name: n, ko: WORDS[n]?.split(' | ')[0], desc: p.summary, tag: p.title === n ? p.group : p.title, href: to(`components/${p.slug}`), words: (WORDS[n] ?? '').replace(' | ', ' ') });
  for (const n of LAYOUT) out.push({ kind: 'component', name: n, ko: WORDS[n]?.split(' | ')[0], tag: '배치', href: to('foundations/layout'), words: WORDS[n].replace(' | ', ' ') });
  // 토큰 — 값은 지금 모드의 것을 읽는다
  const css = getComputedStyle(document.documentElement);
  const sizes = new Map(rows(doc('docs/typography.md')).filter((r) => /^`text-.*-\*`$/.test(r[0])).map((r) => [r[0].slice(1, -2), r[1].replace(/(\d+) \/ (\d+)/, '$1px / $2px')]));
  for (const line of doc('docs/tokens.md').split('\n')) {
    const m = line.match(/^\| `([a-z][\w-]+)` \| (.+) \|$/); if (!m) continue;
    const [, name, use] = m; const read = (v: string) => css.getPropertyValue(v).trim().replace(/^#(\w)(\w)(\w)$/, '#$1$1$2$2$3$3');
    const color = name.startsWith('bg-') ? read(`--background-color-${name.slice(3)}`) : name.startsWith('border-') ? read(`--border-color-${name.slice(7)}`) : name.startsWith('text-') ? read(`--text-color-${name.slice(5)}`) : '';
    const value = color || (/^(space|size)-/.test(name) ? read(`--spacing-${name}`) : name.startsWith('rounded-') ? read(`--radius-${name.slice(8)}`) : [...sizes].find(([k]) => name.startsWith(k))?.[1] ?? '');
    const path = /^text-(heading|body|caption)/.test(name) ? 'foundations/typography' : color ? 'foundations/color' : 'foundations/shape';
    out.push({ kind: 'token', name, desc: plain(use), tag: value.length > 20 || !value ? '토큰' : value, href: at(path, name), words: `${value.replace(/ /g, '')} ${color ? '색 색상 컬러 color' : name.startsWith('text-') ? '글자 글씨 폰트 font' : name.startsWith('rounded-') ? '둥글기 모서리 radius' : name.startsWith('shadow-') ? '그림자 shadow' : '간격 여백 크기 spacing'}`, color: /^(#|rgb)/.test(color) ? color : undefined });
  }
  // 아이콘
  for (const [name, Icon, use] of ICONS) out.push({ kind: 'icon', name, desc: use, tag: '아이콘', href: at('foundations/icons', name), words: `${use} ${ICON_WORDS[name] ?? ''}`, Icon });
  // 규칙 — 표의 ID와, 컴포넌트마다의 규칙
  for (const r of rows(doc('docs/ui-rules.md'))) if (/^[A-Z0-9]+-\d+$/.test(r[0])) out.push({ kind: 'rule', name: r[0], desc: plain(r[1]), tag: '화면 규칙', href: at('rules/ui', r[0]), words: '' });
  for (const r of rows(doc('docs/check.md'))) if (/^[A-Z0-9]+$/.test(r[0]) && r[0] !== 'ID') out.push({ kind: 'rule', name: r[0], desc: plain(r[2]), tag: `검사 · ${r[1]}`, href: at('rules/check', r[0]), words: plain(r[3]) });
  const bullets = (md: string) => [...(md.split(/^## (?:규칙|철칙)$/m)[1]?.split(/^## /m)[0] ?? '').matchAll(/^- (.+)$/gm)].map((m) => m[1]);
  for (const b of bullets(doc('CLAUDE.md'))) out.push({ kind: 'rule', name: plain(b), tag: '철칙', href: at('rules', b), words: '' });
  for (const p of PARTS) for (const b of bullets(doc(`docs/components/${p.slug}.md`))) out.push({ kind: 'rule', name: plain(b), tag: p.names[0], href: at(`components/${p.slug}`, b), words: '' });
  return out.map((h, i) => ({ ...h, id: String(i) }));
}

const tight = (s: string) => s.toLowerCase().replace(/[\s·./_-]/g, '');
type Row = { hit: Hit; name: string; ko: string; words: string[]; all: string; desc: string };
let cache: { mode: string; list: Row[] } | null = null;
function index() {
  // 색의 값이 모드마다 달라서 모드가 바뀌면 다시 읽는다
  const mode = getComputedStyle(document.documentElement).getPropertyValue('--background-color-neutral-1') + document.documentElement.dataset.theme;
  if (cache?.mode !== mode) cache = { mode, list: build().map((hit) => ({ hit, name: tight(hit.name), ko: tight(hit.ko ?? ''), words: hit.words.toLowerCase().split(' ').map(tight).filter(Boolean), all: tight(hit.words), desc: tight(`${hit.desc ?? ''} ${hit.tag}`) })) };
  return cache.list;
}

/** 낱말이 모두 들어 있는 것만. 이름이 같은 것 → 이름의 앞 → 다른 이름 → 이름 안 → 설명 차례 */
export function find(query: string): Hit[] {
  const terms = [query.trim(), ...(/\s/.test(query.trim()) ? query.trim().split(/\s+/) : [])].map(tight).filter(Boolean);
  if (!terms.length) return [];
  const one = (r: Row, t: string) => r.name === t || r.ko === t ? 100 : r.words[0] === t || r.all === t ? 90 : r.words.includes(t) ? 80 : r.name.startsWith(t) ? 70 : r.ko.startsWith(t) ? 65 : r.all.startsWith(t) ? 60 : r.name.includes(t) ? 50 : r.all.includes(t) ? 40 : r.desc.includes(t) ? 10 : 0;
  const order = KINDS.map(([k]) => k);
  const bonus = { page: 4, component: 5, token: 2, icon: 1, rule: 0 };
  // 같은 색이면 neutral을 앞에 — 뜻이 없을 때의 기본이다(docs/color.md)
  return index()
    .map((r) => { const whole = one(r, terms[0]); const parts = terms.slice(1).map((t) => one(r, t)); const score = whole || (parts.length && parts.every(Boolean) ? Math.min(...parts) / 2 : 0); return { r, score: score && score + bonus[r.hit.kind] + (r.hit.color && r.hit.name.includes('-neutral-') ? 0.5 : 0) }; })
    .filter((x) => x.score)
    // 긴 문장(규칙)은 낱말이 들어 있어도 이름이 맞은 것보다 뒤에, 검사 ID(BTN)는 컴포넌트 뒤에 둔다
    .map((x) => ({ ...x, score: x.r.hit.kind !== 'rule' ? x.score : x.r.name.length > 12 ? Math.min(x.score, 9) : /\d/.test(x.r.name) ? x.score : Math.min(x.score, 75) }))
    .sort((a, b) => b.score - a.score || order.indexOf(a.r.hit.kind) - order.indexOf(b.r.hit.kind) || a.r.name.length - b.r.name.length)
    .map((x) => x.r.hit);
}
