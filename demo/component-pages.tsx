import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Breadcrumb, Button, Card, Chip, ChipGroup, EmptyState, InfoTag, Page, SearchField, StatisticGrid, Statistic, Table } from 'kion-ds';
import { ICONS } from './icons.gen';
import { Compact, type Part as View } from './kit';
import { Md, doc } from './md';
import { VIEWS } from './parts';
import { Gallery, Playground, initial } from './play';
import gen from './props.gen.json';
import { GROUPS, PARTS, to, type Part as Item } from './routes';
import { WORDS } from './search-words';
import { Part, WithToc, type Spot } from './toc';
import { COLORS, STYLES, TOKEN_COUNT } from './tokens';

type Prop = { name: string; type: string; required: boolean; desc: string; default?: string };
type Entry = { file: string; desc: string; base?: string; className?: boolean; props: Prop[]; types?: Record<string, Prop[]> };
const API = gen as unknown as { components: Record<string, Entry>; tokens: Record<string, string[]> };
const PROPS = Object.values(API.components).reduce((n, c) => n + c.props.length, 0);
export const NAMES = PARTS.reduce((n, p) => n + p.names.length, 0);

/** 목록의 카드에 그리는 작은 실물 */
function Thumb({ part }: { part: Item }) {
  const view: View = VIEWS[part.slug];
  const node = view.thumb ?? view.play.render(initial(view.play));
  const small = view.small && !view.thumb;
  return (
    <span aria-hidden="true" inert className="relative flex thumb w-full items-center justify-center overflow-hidden bg-neutral-2 p-space-12">
      {small ? <span className="thumb-half absolute start-1/2 top-1/2 flex w-[190%] -translate-1/2 scale-50 flex-col overflow-hidden rounded-8 bg-neutral-1 p-space-16">{node}</span> : <span className="flex max-w-full justify-center">{node}</span>}
    </span>
  );
}

export function ComponentsIndex() {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('all');
  const q = query.toLowerCase().replace(/\s/g, '');
  const match = (p: Item) => !q || [p.title, p.ko, p.summary, ...p.names, ...p.names.map((n) => WORDS[n] ?? '')].some((t) => t.toLowerCase().replace(/\s/g, '').includes(q));
  const groups = GROUPS.filter((g) => group === 'all' || g.name === group).map((g) => ({ ...g, parts: g.parts.filter(match) })).filter((g) => g.parts.length);
  return (
    <Page title="컴포넌트" description="하려는 일로 묶었다. 카드를 누르면 플레이그라운드 · 옵션별 모양 · 예시 · 속성 표 · 규칙이 나온다.">
      <div className="flex min-w-0 flex-col gap-space-32">
        <StatisticGrid label="이 디자인시스템에 있는 것">
          <Statistic label="컴포넌트" value={NAMES} unit="개" /><Statistic label="속성" value={PROPS} unit="개" /><Statistic label="토큰" value={TOKEN_COUNT} unit="개" /><Statistic label="아이콘" value={ICONS.length} unit="개" />
        </StatisticGrid>
        <div className="flex min-w-0 flex-wrap items-center gap-space-12">
          <SearchField label="컴포넌트 거르기" placeholder="이름이나 쓰임" value={query} onChange={(e) => setQuery(e.target.value)} className="w-popover-s max-w-full" />
          <ChipGroup label="갈래" value={group} onValueChange={setGroup}>{[<Chip key="all" value="all" count={PARTS.length}>전체</Chip>, ...GROUPS.map((g) => <Chip key={g.name} value={g.name} count={g.parts.length}>{g.name}</Chip>)]}</ChipGroup>
        </div>
        <WithToc items={[...groups.map((g) => ({ id: g.id, label: `${g.name} ${g.parts.length}` })), { id: 'which', label: '무엇을 쓰나' }]}>
          {groups.length ? groups.map((g) => (
            <Part key={g.name} id={g.id} title={`${g.name} ${g.parts.length}`} note={g.note}>
              <ul className="grid gap-space-16 @min-[560px]:grid-cols-2 @min-[860px]:grid-cols-3">
                {g.parts.map((p) => (
                  <li key={p.slug} className="min-w-0">
                    <Card title={p.title} size="s" href={to(`components/${p.slug}`)} media={<Thumb part={p} />} className="h-full">
                      <div className="flex flex-col gap-space-8"><p className="text-caption-medium text-neutral-3">{p.ko}</p><p className="text-neutral-2">{p.summary}</p>{p.names.length > 1 && <p className="font-mono text-caption-regular text-neutral-3">{p.names.join(' · ')}</p>}</div>
                    </Card>
                  </li>
                ))}
              </ul>
            </Part>
          )) : <EmptyState size="s">맞는 컴포넌트가 없습니다. 다른 이름이나 쓰임으로 찾아 보세요.</EmptyState>}
          <Part id="which" title="무엇을 쓰나" note={<>AI가 읽는 지침 <code className="font-mono text-caption-regular">docs/components.md</code>을 그대로 보여 준다.</>}><Md source={doc('docs/components.md')} /></Part>
        </WithToc>
      </div>
    </Page>
  );
}

export function ComponentsAll() {
  return (
    <Page title="한 화면에 모두" description="모든 컴포넌트의 예시를 한 화면에 늘어놓았다. 창 폭을 줄이고 모드를 바꿔 보라." breadcrumb={<Breadcrumb label="문서 경로" items={[{ label: '컴포넌트', href: to('components') }]} />}>
      <Compact.Provider value={true}>
        <WithToc items={PARTS.map((p) => ({ id: p.title, label: p.title }))}>
          {PARTS.map((p) => { const { Examples } = VIEWS[p.slug]; return <section key={p.slug} id={p.title} aria-label={p.title} className="flex min-w-0 scroll-mt-space-16 flex-col gap-space-24 outline-none"><h2 className="text-heading-4-bold">{p.title} <span className="text-heading-4-regular text-neutral-3">{p.ko}</span></h2><Examples /></section>; })}
        </WithToc>
      </Compact.Provider>
    </Page>
  );
}

function PropsTable({ label, rows }: { label: string; rows: Prop[] }) {
  return <Table label={label} rows={rows} rowKey={(p) => p.name} columns={[
    { key: 'name', wrap: true, header: '속성', width: 180, cell: (p) => <span className="flex flex-wrap items-center gap-space-6"><code className="font-mono text-body-medium wrap-anywhere">{p.name}</code>{p.required && <InfoTag size="xs" tone="danger">필수</InfoTag>}</span> },
    { key: 'type', wrap: true, header: '값', width: 240, cell: (p) => <code className="font-mono text-caption-regular wrap-anywhere text-neutral-2">{p.type}</code> },
    { key: 'default', wrap: true, header: '기본', width: 100, cell: (p) => (p.default ? <code className="font-mono text-caption-regular wrap-anywhere">{p.default}</code> : <span className="text-neutral-3">—</span>) },
    { key: 'desc', wrap: true, header: '뜻', cell: (p) => p.desc || <span className="text-neutral-3">—</span> },
  ]} />;
}

function Tokens({ slug }: { slug: string }) {
  const list = API.tokens[slug] ?? [];
  const color = new Map(COLORS.map((c) => [c.name, c])); const style = new Map(STYLES.map((s) => [`text-${s.name}`, s]));
  const path = (n: string) => (style.has(n) ? 'foundations/typography' : color.has(n) ? 'foundations/color' : n.includes('-layout-') ? 'foundations/layout' : 'foundations/shape');
  if (!list.length) return null;
  return <Part id="tokens" title="쓰는 토큰" note="코드에서 읽어 낸 것이다. 누르면 그 토큰의 값과 쓰는 곳이 나온다."><ul className="flex flex-wrap gap-space-8">{list.map((n) => <li key={n}><a href={`${to(path(n))}?find=${n}`} className="flex items-center gap-space-6 rounded-4 border border-neutral-2 px-space-8 py-space-4 font-mono text-caption-regular text-neutral-2 no-underline outline-none hover:bg-neutral-1-hover focus-visible:shadow-focus">{color.has(n) && <span className="size-space-12 flex-none rounded-2 border border-neutral-1" style={{ background: `var(--${n.startsWith('bg-') ? 'background' : n.split('-')[0]}-color-${n.slice(n.indexOf('-') + 1)})` }} />}{n}</a></li>)}</ul></Part>;
}

export function ComponentPage({ part }: { part: Item }) {
  const { play, Examples } = VIEWS[part.slug];
  const source = doc(`docs/components/${part.slug}.md`).replace(/^> .*\n/gm, '');
  const md = (names: string[]) => names.some((n) => source.includes(`## ${n}`));
  const at = PARTS.indexOf(part); const prev = PARTS[at - 1], next = PARTS[at + 1];
  const gallery = !play.single && Object.values(play.controls).some((c) => c.kind === 'select' || c.kind === 'flag');
  const spots: Spot[] = [
    { id: 'playground', label: '플레이그라운드' }, ...(gallery ? [{ id: 'variants', label: '옵션별 모양' }] : []), { id: 'examples', label: '예시' }, ...(md(['언제 쓰나', '쓰는 법', '규칙']) ? [{ id: 'usage', label: '쓰는 법과 규칙' }] : []),
    { id: 'props', label: '속성' }, ...(part.names.length > 1 ? part.names.map((n) => ({ id: `api-${n}`, label: n, level: 2 as const })) : []), ...(API.tokens[part.slug]?.length ? [{ id: 'tokens', label: '쓰는 토큰' }] : []),
  ];
  return (
    <Page key={part.slug} title={part.title} description={<><span className="text-body-medium text-neutral-2">{part.ko}</span> — {part.summary}</>} breadcrumb={<Breadcrumb label="문서 경로" items={[{ label: '컴포넌트', href: to('components') }, { label: part.group, href: `${to('components')}?find=g-${part.group.replace(/ /g, '')}` }]} />}>
      <WithToc items={spots}>
        <Part id="playground" title="플레이그라운드" note="옵션을 바꾸면 모양과 코드가 함께 바뀐다. 진짜 컴포넌트가 그대로 움직인다."><Playground spec={play} title={part.title} slug={part.slug} /></Part>
        {gallery && <Part id="variants" title="옵션별 모양"><Gallery spec={play} /></Part>}
        <Part id="examples" title="예시"><Examples /></Part>
        {md(['언제 쓰나', '쓰는 법', '규칙']) && <Part id="usage" title="쓰는 법과 규칙" note={<>AI가 읽는 지침 <code className="font-mono text-caption-regular">{`docs/components/${part.slug}.md`}</code>을 그대로 보여 준다.</>}><Md source={source} level={3} /></Part>}
        <Part id="props" title="속성" note={<>타입에서 뽑았다. 가져오기: <code className="font-mono text-caption-regular">{`import { ${part.names.join(', ')} } from 'kion-ds'`}</code></>}>
          {part.names.map((n) => { const c = API.components[n]; if (!c) return null; return (
            <section key={n} id={`api-${n}`} aria-label={`${n} 속성`} className="flex min-w-0 scroll-mt-space-16 flex-col gap-space-12 outline-none">
              <div><h3 className="font-mono text-heading-5-bold">{n}</h3>{c.desc && <p className="mt-space-4 text-neutral-2">{c.desc}</p>}</div>
              {c.props.length ? <PropsTable label={`${n} 속성`} rows={c.props} /> : <p className="text-neutral-3">따로 적을 속성이 없습니다.</p>}
              {(c.base || c.className) && <p className="text-caption-regular text-neutral-3">{[c.base && `그 밖에 ${c.base}의 속성도 받는다.`, c.className && 'className에는 자리(바깥 여백 · 폭)만 준다.'].filter(Boolean).join(' ')}</p>}
              {Object.entries(c.types ?? {}).map(([t, rows]) => <div key={t} className="flex min-w-0 flex-col gap-space-8"><h4 className="font-mono text-body-bold">{t}</h4><PropsTable label={`${n}의 ${t}`} rows={rows} /></div>)}
            </section>
          ); })}
        </Part>
        <Tokens slug={part.slug} />
        <nav aria-label="앞뒤 컴포넌트" className="flex flex-wrap justify-between gap-space-12 border-t border-neutral-2 pt-space-24">
          {prev ? <Button variant="ghost" render={<a href={to(`components/${prev.slug}`)} />}><ArrowLeft />{prev.title}</Button> : <span />}{next && <Button variant="ghost" render={<a href={to(`components/${next.slug}`)} />}>{next.title}<ArrowRight /></Button>}
        </nav>
      </WithToc>
    </Page>
  );
}
