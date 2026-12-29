import { Fragment, type ReactNode } from 'react';
import { Copy } from 'lucide-react';
import { Button, LinkButton, Table, toast } from 'kion-ds';

// 지침 원본(.md)을 그대로 읽어 화면에 보인다. 지침에서 쓰는 문법만 안다: 제목 · 문단 · 인용 · 목록 · 표 · 코드
const RAW = import.meta.glob<string>(['../docs/**/*.md', '../CLAUDE.md', '../CHANGELOG.md'], { query: '?raw', import: 'default', eager: true });
export const doc = (path: string) => RAW[`../${path}`] ?? '';
const REPO = 'https://github.com/kion1491/kion-ds/blob/main/';

const copy = (text: string) => navigator.clipboard.writeText(text).then(() => toast('복사했습니다'), () => toast('복사하지 못했습니다. 직접 골라 복사해 주세요', { error: true }));

/** 복사 버튼이 붙은 코드 상자 */
export function Code({ children, label = '복사' }: { children: string; label?: string }) {
  return (
    <div className="min-w-0 rounded-8 border border-neutral-2 bg-neutral-2">
      <div className="flex justify-end px-space-8 pt-space-8"><Button variant="secondary" size="xs" onClick={() => copy(children)}><Copy />{label}</Button></div>
      <pre className="scroll-area overflow-x-auto px-space-16 pb-space-16 font-mono text-caption-regular whitespace-pre-wrap text-neutral-1 wrap-anywhere"><code>{children}</code></pre>
    </div>
  );
}

/** 글 속의 `코드` · **굵게** · [링크](주소) */
function inline(text: string): ReactNode {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|https?:\/\/[^\s)]+)/g).map((part, i) => {
    if (/^`.+`$/.test(part)) return <code key={i} className="rounded-4 bg-neutral-2 px-space-4 font-mono text-caption-regular text-neutral-1">{part.slice(1, -1)}</code>;
    if (/^\*\*.+\*\*$/.test(part)) return <strong key={i} className="text-body-bold text-neutral-1">{inline(part.slice(2, -2))}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return <LinkButton key={i} render={<a href={/^https?:/.test(link[2]) ? link[2] : REPO + link[2]} target="_blank" rel="noreferrer" />}>{link[1]}</LinkButton>;
    if (/^https?:/.test(part)) return <LinkButton key={i} render={<a href={part} target="_blank" rel="noreferrer" />}>{part}</LinkButton>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

/** 서식을 뺀 글 — 검색이 이 글로 자리를 찾는다 */
export const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/`|\*\*/g, '');

const cells = (line: string) => line.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.trim());

/** 토큰 이름 옆에 보이는 견본 */
function Sample({ name }: { name: string }) {
  if (/^text-(heading|body|caption)/.test(name)) return <span className={`${name} text-neutral-1`}>가나다 Aa 123</span>;
  if (name.startsWith('text-')) return <span className={`block h-space-32 w-space-80 rounded-4 border border-neutral-2 bg-current ${name}`} />;
  if (name.startsWith('bg-')) return <span className={`block h-space-32 w-space-80 rounded-4 border border-neutral-2 ${name}`} />;
  if (name.startsWith('border-')) return <span className={`block h-space-32 w-space-80 rounded-4 border bg-neutral-1 ${name}`} />;
  if (name.startsWith('rounded-')) return <span className={`block size-space-48 border border-neutral-3 bg-neutral-2 ${name}`} />;
  if (name.startsWith('shadow-')) return <span className={`surface-raised block h-space-32 w-space-80 rounded-8 border border-neutral-2 ${name}`} />;
  if (/^(space|size)-/.test(name)) return <span className="block h-space-12 max-w-full rounded-2 bg-brand-1" style={{ width: `var(--spacing-${name})` }} />;
  return null;
}

type Block = { kind: 'h'; level: number; text: string } | { kind: 'p'; text: string } | { kind: 'quote'; text: string } | { kind: 'code'; text: string } | { kind: 'list'; ordered: boolean; items: { text: string; sub: string[] }[] } | { kind: 'table'; head: string[]; rows: string[][] };

function parse(md: string): Block[] {
  const lines = md.replace(/<!--[\s\S]*?-->\n?/g, '').split('\n');
  const out: Block[] = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) continue;
    const fence = line.match(/^(\s*)```/);
    if (fence) { const body: string[] = []; for (i++; i < lines.length && !/^\s*```/.test(lines[i]); i++) body.push(lines[i].slice(fence[1].length)); out.push({ kind: 'code', text: body.join('\n') }); continue; }
    const h = line.match(/^(#{1,4}) (.+)/);
    if (h) { out.push({ kind: 'h', level: h[1].length, text: h[2] }); continue; }
    if (line.startsWith('|') && /^\|[-| :]+\|$/.test(lines[i + 1]?.trim() ?? '')) { const rows: string[][] = []; const head = cells(line); for (i += 2; i < lines.length && lines[i].startsWith('|'); i++) rows.push(cells(lines[i])); i--; out.push({ kind: 'table', head, rows }); continue; }
    if (line.startsWith('>')) { const body: string[] = []; for (; i < lines.length && lines[i].startsWith('>'); i++) body.push(lines[i].replace(/^> ?/, '')); i--; out.push({ kind: 'quote', text: body.join('\n') }); continue; }
    const item = line.match(/^(-|\d+\.) (.+)/);
    if (item) {
      const items: { text: string; sub: string[] }[] = [];
      for (; i < lines.length; i++) {
        const top = lines[i].match(/^(-|\d+\.) (.+)/); const sub = lines[i].match(/^\s{2,}- (.+)/);
        if (top) items.push({ text: top[2], sub: [] }); else if (sub && items.length) items.at(-1)!.sub.push(sub[1]); else if (/^\s{2,}\S/.test(lines[i]) && !/^\s*```/.test(lines[i]) && items.length) items.at(-1)!.text += ` ${lines[i].trim()}`; else break;
      }
      i--; out.push({ kind: 'list', ordered: item[1] !== '-', items }); continue;
    }
    out.push({ kind: 'p', text: line });
  }
  return out;
}

/** 지침 한 편. skipTitle이면 첫 제목(h1)을 뺀다 — 화면 제목이 따로 있을 때. only면 그 이름의 ## 묶음만 */
export function Md({ source, skipTitle = true, only, samples, level = 2 }: { source: string; skipTitle?: boolean; only?: string[]; samples?: boolean; /** ## 를 몇 단계 제목으로 그리나 */ level?: 2 | 3 }) {
  let blocks = parse(source);
  if (skipTitle) blocks = blocks.filter((b, i) => !(i === 0 && b.kind === 'h' && b.level === 1));
  if (only) { let on = false; blocks = blocks.filter((b) => { if (b.kind === 'h' && b.level <= 2) on = only.includes(b.text); return on; }); }
  return (
    <div className="flex min-w-0 flex-col gap-space-16">
      {blocks.map((b, i) => {
        if (b.kind === 'h') {
          if (b.level <= 2 && level === 2) return <h2 key={i} data-find={plain(b.text)} className="text-heading-4-bold not-first:mt-space-24">{inline(b.text)}</h2>;
          return <h3 key={i} data-find={plain(b.text)} className="not-first:mt-space-16 text-heading-5-bold">{inline(b.text)}</h3>;
        }
        if (b.kind === 'p') return <p key={i} className="text-neutral-1">{inline(b.text)}</p>;
        if (b.kind === 'quote') return <div key={i} className="flex flex-col gap-space-4 rounded-8 bg-neutral-2 p-space-16 text-neutral-2">{b.text.split('\n').map((t, j) => <p key={j}>{inline(t)}</p>)}</div>;
        if (b.kind === 'code') return <Code key={i}>{b.text}</Code>;
        if (b.kind === 'list') {
          const items = b.items.map((it, j) => <li key={j} data-find={plain(it.text)}>{inline(it.text)}{it.sub.length > 0 && <ul className="mt-space-4 flex list-disc flex-col gap-space-4 ps-space-20">{it.sub.map((s, k) => <li key={k}>{inline(s)}</li>)}</ul>}</li>);
          return b.ordered ? <ol key={i} className="flex list-decimal flex-col gap-space-8 ps-space-20">{items}</ol> : <ul key={i} className="flex list-disc flex-col gap-space-8 ps-space-20">{items}</ul>;
        }
        const token = samples && /^(클래스|이름)/.test(b.head[0]);
        const columns = [
          ...b.head.map((header, c) => ({ key: String(c), header: header.replace(/`/g, '') || '항목', width: c === 0 && b.head.length > 1 ? (token ? 260 : 220) : undefined, wrap: true, cell: (row: string[]) => (c === 0 ? <span data-find={plain(row[0])}>{inline(row[0])}</span> : inline(row[c] ?? '')) })),
          ...(token ? [{ key: 'sample', header: '보기', width: 200, cell: (row: string[]) => <Sample name={row[0].replace(/`/g, '')} /> }] : []),
        ];
        return <Table key={i} label={b.head.join(' · ').replace(/`/g, '')} rows={b.rows} rowKey={(row) => row.join('|')} columns={columns} />;
      })}
    </div>
  );
}
