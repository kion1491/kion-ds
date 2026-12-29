import { useState, type ReactNode } from 'react';
import { ArrowRight, Copy } from 'lucide-react';
import { Breadcrumb, Button, Card, CardGrid, Dropdown, EmptyState, InfoTag, LinkButton, Page, SearchField, SegmentedControl, Table, toast } from 'kion-ds';
import { ICONS } from './icons.gen';
import { Code, Md, doc } from './md';
import { to } from './routes';
import { Part, WithToc, type Spot } from './toc';
import { COLOR_COUNT, COLORS, FONT, GRADIENTS, LAYOUT, MOTION, OPACITY, PRIMITIVES, SCALE, SCALE_ROLE, SHADOWS, STYLES, TOKEN_COUNT, groupBy, type ColorToken, type Shade, type SizeToken } from './tokens';

const copy = (what: string) => navigator.clipboard.writeText(what).then(() => toast(`${what} 복사했습니다`), () => toast('복사하지 못했습니다. 직접 골라 복사해 주세요', { error: true }));
/** 두 모드의 기본 면 — 한 화면에서 나란히 견주려고 값을 직접 쓴다 */
const GROUND = { light: COLORS[0].light.value, dark: COLORS[0].dark.value };
/** 진한 구별 색 면 위의 글자색 — 밝은 색 위에는 어두운 글자 */
const on = (hue: string, mode: 'light' | 'dark') => COLORS.find((t) => t.name === (hue === 'black' ? 'text-palette-on-black' : /orange|yellow|mint|sky|silver/.test(hue) ? 'text-palette-on-light' : 'text-inverse-1'))?.[mode].value;
/** 누르면 복사되는 이름 */
const Name = ({ children }: { children: string }) => <span data-find={children} className="inline-flex min-w-0"><LinkButton variant="neutral" className="min-w-0 wrap-anywhere" aria-label={`${children} 복사`} onClick={() => copy(children)}>{children}</LinkButton></span>;
const Chip2 = ({ shade, night }: { shade: Shade; night?: boolean }) => (
  <span className="flex min-w-0 items-center gap-space-8">
    <span className="flex-none rounded-4 p-space-2" style={{ background: GROUND[night ? 'dark' : 'light'] }}><span className="block size-space-24 rounded-2 border border-neutral-1" style={{ background: shade.value }} /></span>
    <span className="flex min-w-0 flex-col text-caption-regular"><span className="font-mono text-neutral-1">{shade.value}</span><span className="wrap-anywhere text-neutral-3">{shade.from}</span></span>
  </span>
);
const Dots = ({ t }: { t: ColorToken }) => (t.hover ? (
  <span className="flex flex-none gap-space-4">{([['hover', t.hover], ['pressed', t.pressed]] as const).map(([k, pair]) => pair && <span key={k} title={`${k} — ${pair[0].value} · ${pair[1].value}`} className="flex overflow-hidden rounded-4 border border-neutral-1"><span className="size-space-20" style={{ background: pair[0].value }} /><span className="size-space-20" style={{ background: pair[1].value }} /></span>)}</span>
) : <span className="text-neutral-3">없음</span>);

const crumb = <Breadcrumb label="문서 경로" items={[{ label: '파운데이션', href: to('foundations') }]} />;
function Found({ title, description, spots, children }: { title: string; description: ReactNode; spots: Spot[]; children: ReactNode }) {
  return <Page title={title} description={description} breadcrumb={crumb}><WithToc items={spots}>{children}</WithToc></Page>;
}
const Guide = ({ file }: { file: string }) => <Part id="guide" title="고르는 법" note={<>AI가 읽는 지침 <code className="font-mono text-caption-regular">{file}</code>을 그대로 보여 준다.</>}><Md source={doc(file)} /></Part>;

function ColorTable({ label, rows }: { label: string; rows: ColorToken[] }) {
  return <Table label={label} rows={rows} rowKey={(t) => t.name} columns={[
    { key: 'name', wrap: true, header: '이름', width: 220, cell: (t) => <Name>{t.name}</Name> },
    { key: 'light', wrap: true, header: '밝은 화면', width: 170, cell: (t) => <Chip2 shade={t.light} /> },
    { key: 'dark', wrap: true, header: '어두운 화면', width: 190, cell: (t) => <Chip2 shade={t.dark} night /> },
    { key: 'more', wrap: true, header: 'hover · pressed', width: 130, cell: (t) => <Dots t={t} /> },
    { key: 'use', wrap: true, header: '쓰는 곳', cell: (t) => <span className="wrap-anywhere text-neutral-2">{t.use}</span> },
  ]} />;
}
const KINDS = [['bg', '면'], ['text', '글자 · 아이콘'], ['border', '선']] as const;
const FAMILY: [string, string][] = [['neutral', '기본'], ['inverse', '뒤집은 면 위'], ['brand', '대표색'], ['danger', '위험 · 오류'], ['warning', '주의'], ['success', '성공'], ['info', '안내']];

/** 쓰는 곳 → 뜻 → 세기를 고르면 이름이 나온다 */
function Builder() {
  const [kind, setKind] = useState<string>('bg');
  const [family, setFamily] = useState('neutral');
  const list = COLORS.filter((t) => t.kind === kind && t.family === family);
  const [step, setStep] = useState('bg-neutral-1');
  const t = list.find((x) => x.name === step) ?? list[0];
  const families = FAMILY.filter(([f]) => COLORS.some((x) => x.kind === kind && x.family === f));
  const change = (k: string, f: string) => { setKind(k); setFamily(COLORS.some((x) => x.kind === k && x.family === f) ? f : 'neutral'); };
  return (
    <div className="grid overflow-hidden rounded-12 border border-neutral-1 @min-[820px]:grid-cols-[280px_minmax(0,1fr)]">
      <div role="group" aria-label="색 이름 고르기" className="flex flex-col gap-space-16 bg-neutral-2 p-space-16">
        <div className="flex flex-col gap-space-4"><span className="text-caption-medium text-neutral-2">1. 어디에</span><SegmentedControl label="어디에" value={kind} onValueChange={(k) => change(k, family)} options={KINDS.map(([value, label]) => ({ value, label }))} /></div>
        <Dropdown label="2. 무슨 뜻으로" value={family} onValueChange={(f) => f && change(kind, f)} options={families.map(([value, label]) => ({ value, label: `${label} (${value})` }))} />
        <Dropdown label="3. 얼마나" value={t.name} onValueChange={(v) => v && setStep(v)} options={list.map((x) => ({ value: x.name, label: x.name }))} />
      </div>
      <div className="flex min-w-0 flex-col gap-space-16 p-space-24 max-md:p-space-16">
        <div className="flex flex-wrap items-center gap-space-12"><code className="font-mono text-heading-4-bold">{t.name}</code><Button variant="secondary" size="s" onClick={() => copy(t.name)}><Copy />복사</Button></div>
        <p className="text-neutral-2">{t.use}</p>
        <div className="grid grid-cols-2 gap-space-12">{([['밝은 화면', t.light, GROUND.light, '#111111'], ['어두운 화면', t.dark, GROUND.dark, '#e8e8e8']] as const).map(([label, s, ground, ink]) => (
          <div key={label} className="flex h-space-120 min-w-0 flex-col justify-between rounded-8 border border-neutral-1 p-space-12" style={{ background: t.kind === 'bg' ? s.value : ground, color: t.kind === 'text' ? s.value : t.kind === 'bg' ? undefined : ink, borderColor: t.kind === 'border' ? s.value : undefined }}>
            {t.kind === 'text' ? <span className="text-heading-4-bold">가나다 Aa</span> : <span />}<span className="w-fit rounded-4 bg-neutral-1 px-space-6 text-caption-medium text-neutral-1">{label} {s.value}</span>
          </div>
        ))}</div>
      </div>
    </div>
  );
}

const HUES = ['red', 'orange', 'yellow', 'green', 'mint', 'sky', 'blue', 'purple', 'pink', 'silver', 'gray', 'black'];
function Color() {
  const rest = (k: string) => COLORS.filter((t) => t.kind === k && !t.family.startsWith('palette'));
  return (
    <Found title="색" description={`역할 색 ${COLOR_COUNT}개. 이름 하나로 밝은 화면과 어두운 화면이 함께 맞는다. 이름을 누르면 복사된다.`} spots={[{ id: 'builder', label: '색 이름 찾기' }, { id: 'bg', label: '면' }, { id: 'text', label: '글자 · 아이콘' }, { id: 'border', label: '선' }, { id: 'palette', label: '구별하는 색' }, { id: 'guide', label: '고르는 법' }]}>
      <Part id="builder" title="색 이름 찾기" note="셋을 고르면 이름이 나온다."><Builder /></Part>
      {KINDS.map(([k, label]) => <Part key={k} id={k} title={label} note={`${k}-… 로 쓴다`} end={<InfoTag>{`${rest(k).reduce((n, t) => n + 1 + (t.hover ? 1 : 0) + (t.pressed ? 1 : 0), 0)}개`}</InfoTag>}><ColorTable label={`${label} 색`} rows={rest(k)} /></Part>)}
      <Part id="palette" title="구별하는 색" note="상태 · 프로젝트 · 차트처럼 서로를 구별할 때만. 컴포넌트에는 color 속성으로 준다. 1은 진한 면, 2는 옅은 면.">
        <div className="grid gap-space-16 @min-[640px]:grid-cols-2 @min-[960px]:grid-cols-3">
          {HUES.map((h) => {
            const list = COLORS.filter((t) => t.family === `palette-${h}` && !/on-/.test(t.name));
            return (
              <div key={h} className="flex min-w-0 flex-col overflow-hidden rounded-8 border border-neutral-1">
                <div className="grid grid-cols-2">{(['light', 'dark'] as const).map((mode) => { const get = (n: string) => list.find((t) => t.name === n)?.[mode].value; return <div key={mode} data-sample={mode} className="flex flex-col gap-space-8 p-space-12" style={{ background: GROUND[mode] }}><span className="rounded-4 px-space-8 py-space-4 text-caption-bold" style={{ background: get(`bg-palette-${h}-1`), color: on(h, mode) }}>{h}</span><span className="rounded-4 px-space-8 py-space-4 text-caption-bold" style={{ background: get(`bg-palette-${h}-2`), color: get(`text-palette-${h}-2`) }}>{h}</span></div>; })}</div>
                <ul className="flex flex-col border-t border-neutral-2 px-space-12 py-space-8 text-caption-regular">{list.map((t) => <li key={t.name} className="flex min-w-0 items-center gap-space-8 py-space-2"><span className="size-space-12 flex-none rounded-2 border border-neutral-1" style={{ background: t.light.value }} /><span className="min-w-0 flex-1"><Name>{t.name}</Name></span></li>)}</ul>
              </div>
            );
          })}
        </div>
        <ColorTable label="구별하는 색 위의 글자" rows={COLORS.filter((t) => /palette-on/.test(t.name))} />
      </Part>
      <Guide file="docs/color.md" />
    </Found>
  );
}

const PRIM_KO: Record<string, string> = { gray: '회색', dark: '어두운 화면의 회색', brand: '대표색', red: '빨강', orange: '주황', yellow: '노랑', green: '초록', mint: '민트', sky: '하늘', blue: '파랑', purple: '보라', pink: '분홍', 'black-alpha': '투명한 검정' };
function Primitives() {
  return (
    <Found title="원색" description={`역할 색이 가리키는 값 ${PRIMITIVES.reduce((n, [, l]) => n + l.length, 0)}개. 화면에서는 쓰지 않는다 — 역할 색을 쓴다. 대표색을 바꿀 때 brand 줄을 바꾼다.`} spots={PRIMITIVES.map(([g]) => ({ id: `p-${g}`, label: PRIM_KO[g] ?? g }))}>
      {PRIMITIVES.map(([g, list]) => (
        <Part key={g} id={`p-${g}`} title={PRIM_KO[g] ?? g} note={`${g} · ${list.length}단계`}>
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(88px,1fr))] gap-space-8">{[...list].sort((a, b) => { const n = (x: string) => (x.endsWith('white') ? -1 : x.endsWith('black') ? 9999 : Number(x.split('-').at(-1))); return n(a.name) - n(b.name); }).map((t) => <li key={t.name} data-find={t.name} className="flex min-w-0 flex-col gap-space-4"><span className="h-space-48 rounded-8 border border-neutral-1" style={{ background: t.value }} /><span className="text-caption-medium">{t.name}</span><span className="font-mono text-caption-regular text-neutral-3">{t.value.replace('rgba(0, 0, 0, ', '검정 ').replace(')', '')}</span></li>)}</ul>
        </Part>
      ))}
    </Found>
  );
}

function Typography() {
  const read = (v: string) => { const m = v.match(/\{font-weight-(\w+)\} \{font-size-(\d+)\}\/\{line-height-(\d+)\}/); return m ? { weight: { bold: '700', medium: '500', regular: '400' }[m[1]]!, size: m[2], line: m[3] } : { weight: '', size: '', line: '' }; };
  const groups = groupBy(STYLES, (t) => t.name.replace(/-(bold|medium|regular|link|strikethrough|underline).*$/, ''));
  return (
    <Found title="글자" description={`텍스트 스타일 ${STYLES.length}개. 크기 · 굵기 · 행간이 묶인 이름 하나로 준다.`} spots={[...groups.map(([g]) => ({ id: g, label: g })), { id: 'font', label: '글꼴 · 크기 · 굵기' }, { id: 'guide', label: '고르는 법' }]}>
      {groups.map(([g, list]) => { const { size, line } = read(list[0].value); return (
        <Part key={g} id={g} title={g} note={`${size}px / ${line}px`}>
          <ul className="flex flex-col divide-y divide-neutral-2 rounded-8 border border-neutral-1">{list.map((t) => <li key={t.name} className="flex min-w-0 flex-wrap items-center gap-x-space-24 gap-y-space-4 px-space-16 py-space-12"><span className={`min-w-0 flex-1 basis-[280px] text-neutral-1 text-${t.name}`}>디자인 시스템 Aa 1,284</span><span className="flex w-popover-s min-w-0 max-w-full flex-col"><Name>{`text-${t.name}`}</Name><span className="text-caption-regular text-neutral-3">{read(t.value).weight} · {t.use}</span></span></li>)}</ul>
        </Part>
      ); })}
      <Part id="font" title="글꼴 · 크기 · 굵기" note="스타일이 가리키는 값. 화면에서는 스타일을 쓴다."><Table label="글꼴 값" rows={FONT} rowKey={(t) => t.name} columns={[{ key: 'name', wrap: true, header: '이름', width: 200, cell: (t) => <Name>{t.name}</Name> }, { key: 'value', wrap: true, header: '값', width: 220, cell: (t) => <span className="font-mono text-caption-regular wrap-anywhere">{t.value}</span> }, { key: 'use', wrap: true, header: '쓰는 곳' }]} /></Part>
      <Guide file="docs/typography.md" />
    </Found>
  );
}

function SizeTable({ label, rows, full }: { label: string; rows: SizeToken[]; full?: boolean }) {
  const has = (k: 'tablet' | 'phone' | 'touch') => rows.some((r) => r[k]);
  const col = (key: 'tablet' | 'phone' | 'touch', header: string) => (has(key) ? [{ key, wrap: true, header, width: 110, cell: (t: SizeToken) => (t[key] ? <span className="font-mono">{t[key]}</span> : <span className="text-neutral-3">같음</span>) }] : []);
  return <Table label={label} rows={rows} rowKey={(t) => t.name} columns={[
    { key: 'name', wrap: true, header: '이름', width: 230, cell: (t) => <Name>{t.name}</Name> },
    { key: 'value', wrap: true, header: '값', width: 90, cell: (t) => <span className="font-mono">{t.value}</span> },
    ...col('tablet', '1024 미만'), ...col('phone', '768 미만'), ...col('touch', '터치'),
    ...(full ? [] : [{ key: 'look', wrap: true, header: '보기', width: 160, cell: (t: SizeToken) => (t.name.startsWith('rounded') ? <span className="block size-space-40 border border-neutral-3 bg-neutral-2" style={{ borderRadius: t.value }} /> : <span className="block h-space-12 max-w-full rounded-2 bg-brand-1" style={{ width: t.value }} />) }]),
    { key: 'use', wrap: true, header: '쓰는 곳', cell: (t) => <span className="text-neutral-2">{t.use}</span> },
  ]} />;
}
function Shape() {
  return (
    <Found title="모양 · 크기" description="컨트롤 크기, 간격, 둥글기, 그림자, 번지는 색, 움직임." spots={[{ id: 'control', label: '컨트롤 크기' }, { id: 'space', label: '간격' }, { id: 'radius', label: '둥글기 · 선 굵기' }, { id: 'shadow', label: '그림자' }, { id: 'gradient', label: '번지는 색' }, { id: 'motion', label: '움직임 · 투명도' }, { id: 'guide', label: '고르는 법' }]}>
      <Part id="control" title="컨트롤 크기와 안쪽 여백" note="자리 이름. 간격을 줄 때 이 이름을 먼저 찾는다."><SizeTable label="컨트롤 크기" rows={SCALE_ROLE} /></Part>
      <Part id="space" title="간격" note="맞는 자리 이름이 없을 때만 숫자 이름을 쓴다."><SizeTable label="간격" rows={SCALE.filter((t) => t.name.startsWith('space'))} /></Part>
      <Part id="radius" title="둥글기 · 선 굵기"><SizeTable label="둥글기" rows={SCALE.filter((t) => !t.name.startsWith('space'))} /></Part>
      <Part id="shadow" title="그림자"><div className="grid gap-space-24 rounded-8 bg-neutral-2 p-space-24 @min-[640px]:grid-cols-3">{SHADOWS.map((t) => <div key={t.name} className={`surface-raised flex min-w-0 flex-col gap-space-8 rounded-8 bg-neutral-1 p-space-16 ${t.name}`}><Name>{t.name}</Name><span className="text-caption-regular text-neutral-2">{t.use}</span></div>)}</div></Part>
      <Part id="gradient" title="번지는 색" note="AI와 대표색을 알리는 자리에만. 넓은 면에는 Hero의 tone을 쓴다."><div className="grid gap-space-16 @min-[640px]:grid-cols-2">{GRADIENTS.map((t) => <div key={t.name} className="flex min-w-0 flex-col gap-space-8"><span className="h-space-80 rounded-8 border border-neutral-2" style={{ backgroundImage: `var(--background-image-${t.name})` }} /><Name>{`bg-${t.name}`}</Name><span className="text-caption-regular text-neutral-3">{t.use}</span></div>)}</div></Part>
      <Part id="motion" title="움직임 · 투명도"><Table label="움직임과 투명도" rows={[...MOTION, ...OPACITY]} rowKey={(t) => t.name} columns={[{ key: 'name', wrap: true, header: '이름', width: 240, cell: (t) => <Name>{t.name}</Name> }, { key: 'value', wrap: true, header: '값', width: 100, cell: (t) => <span className="font-mono">{t.value}</span> }, { key: 'use', wrap: true, header: '쓰는 곳' }]} /></Part>
      <Guide file="docs/shape.md" />
    </Found>
  );
}
function Layouts() {
  return (
    <Found title="배치" description="화면 틀의 폭과 여백. 창이 좁아지면 값이 저절로 바뀐다." spots={[{ id: 'layout', label: '틀 · 여백 토큰' }, { id: 'frames', label: '틀이 되는 컴포넌트' }, { id: 'guide', label: '짜는 법' }]}>
      <Part id="layout" title="틀 · 여백 토큰"><SizeTable label="배치 토큰" rows={LAYOUT} full /></Part>
      <Part id="frames" title="틀이 되는 컴포넌트" note="여백을 직접 재지 않고 이것으로 짠다."><CardGrid>{([['app-shell', 'App Shell', '헤더와 왼쪽 메뉴가 있는 앱'], ['page', 'Page', '제목 줄과 덩어리'], ['center-page', 'Center Page', '로그인 · 가입 · 끝남'], ['hero', 'Hero', '첫인상을 주는 색 면'], ['toolbar', 'Toolbar', '검색 · 거르기 · 정렬'], ['form', 'Form', '입력과 저장 줄']] as const).map(([s, t, d]) => <Card key={s} title={t} size="s" href={to(`components/${s}`)}><p className="text-neutral-2">{d}</p></Card>)}</CardGrid></Part>
      <Guide file="docs/layout.md" />
    </Found>
  );
}

const GROUPS = [...new Set(ICONS.map((i) => i[3]))];
function Icons() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const hit = ICONS.filter(([n, , use]) => !q || n.toLowerCase().includes(q) || use.includes(q));
  const groups = GROUPS.map((g) => [g, hit.filter((i) => i[3] === g)] as const).filter(([, l]) => l.length);
  return (
    <Found title="아이콘" description={`뜻을 정해 둔 아이콘 ${ICONS.length}개. 누르면 이름이 복사된다. 그림은 lucide-react에서 가져온다.`} spots={[{ id: 'icons', label: '모든 아이콘' }, ...groups.map(([g]) => ({ id: `i-${g}`, label: g, level: 2 as const })), { id: 'guide', label: '쓰는 법' }]}>
      <Part id="icons" title={`아이콘 ${hit.length}개`} end={<SearchField label="아이콘 찾기" placeholder="이름이나 뜻" value={query} onChange={(e) => setQuery(e.target.value)} className="w-popover-s max-w-full" />}>
        {groups.length ? groups.map(([g, list]) => (
          <section key={g} id={`i-${g}`} aria-label={g} className="flex scroll-mt-space-16 flex-col gap-space-12 outline-none">
            <h3 className="text-body-bold">{g} <span className="text-body-regular text-neutral-3">{list.length}</span></h3>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(168px,1fr))] gap-space-8">
              {list.map(([name, Icon, use]) => <li key={name} data-find={name} className="min-w-0"><Card size="s" title={name} onClick={() => copy(name)} className="h-full" media={<span className="flex h-space-80 items-center justify-center bg-neutral-2 text-neutral-1"><Icon className="size-space-24" /></span>}><p className="text-caption-regular text-neutral-2">{use}</p></Card></li>)}
            </ul>
          </section>
        )) : <EmptyState size="s">맞는 아이콘이 없습니다. 다른 낱말로 찾아 보세요.</EmptyState>}
      </Part>
      <Part id="guide" title="쓰는 법" note="AI가 읽는 지침 docs/icons.md"><Md source={doc('docs/icons.md').replace(/<!-- 이름표 시작 -->[\s\S]*<!-- 이름표 끝 -->/, '')} /></Part>
    </Found>
  );
}

function Peek({ path, title, count, children, look }: { path: string; title: string; count?: string; children: ReactNode; look: ReactNode }) {
  return <Card title={title} size="s" href={to(path)}><div className="flex flex-col gap-space-12"><span aria-hidden="true" className="flex h-space-80 items-center justify-center overflow-hidden rounded-8 bg-neutral-2">{look}</span><p className="text-neutral-2">{children}</p>{count && <InfoTag className="self-start">{count}</InfoTag>}</div></Card>;
}
function Index() {
  const text = COLORS.filter((t) => t.kind === 'bg' && /^(brand|danger|warning|success|info)$/.test(t.family) && t.name.endsWith('-1'));
  return (
    <Page title="파운데이션" description={`컴포넌트가 딛고 선 값 — 토큰 ${TOKEN_COUNT}개와 아이콘 ${ICONS.length}개. 컴포넌트에 없는 것을 직접 짤 때 이 이름으로만 쓴다.`}>
      <CardGrid>
        <Peek path="foundations/color" title="색" count={`역할 색 ${COLOR_COUNT}개`} look={<span className="flex gap-space-6">{text.map((t) => <span key={t.name} className="size-space-32 rounded-full" style={{ background: `var(--background-color-${t.name.slice(3)})` }} />)}</span>}>뜻으로 고른다. 밝은 화면과 어두운 화면이 함께 맞는다</Peek>
        <Peek path="foundations/primitives" title="원색" count={`${PRIMITIVES.length}갈래 ${PRIMITIVES.reduce((n, [, l]) => n + l.length, 0)}개`} look={<span className="flex">{PRIMITIVES.find(([g]) => g === 'brand')![1].slice(0, 10).map((t) => <span key={t.name} className="h-space-40 w-space-16" style={{ background: t.value }} />)}</span>}>역할 색이 가리키는 값. 대표색을 바꿀 때 본다</Peek>
        <Peek path="foundations/typography" title="글자" count={`스타일 ${STYLES.length}개`} look={<span className="text-heading-1-bold">가나다 Aa</span>}>크기 · 굵기 · 행간이 묶인 이름 하나로 준다</Peek>
        <Peek path="foundations/shape" title="모양 · 크기" count={`${SCALE.length + SCALE_ROLE.length + SHADOWS.length + GRADIENTS.length + MOTION.length + OPACITY.length}개`} look={<span className="flex items-end gap-space-12">{['rounded-4', 'rounded-8', 'rounded-16', 'rounded-full'].map((r) => <span key={r} className={`size-space-40 border border-neutral-3 bg-neutral-1 ${r}`} />)}</span>}>컨트롤 크기 · 간격 · 둥글기 · 그림자 · 움직임</Peek>
        <Peek path="foundations/layout" title="배치" count={`${LAYOUT.length}개`} look={<span className="flex h-space-48 w-space-96 overflow-hidden rounded-4 border border-neutral-1 bg-neutral-1"><span className="w-space-24 border-e border-neutral-1 bg-neutral-3" /></span>}>화면 틀의 폭과 여백, 폭에 따른 변화</Peek>
        <Peek path="foundations/icons" title="아이콘" count={`${ICONS.length}개`} look={<span className="flex gap-space-12">{ICONS.slice(24, 30).map(([n, Icon]) => <Icon key={n} className="size-space-24" />)}</span>}>같은 뜻에 같은 그림을 쓴다</Peek>
      </CardGrid>
      <div className="mt-space-layout-section grid min-w-0 gap-space-24 lg:grid-cols-2">
        <Card title="토큰을 쓰는 법"><div className="flex flex-col gap-space-12"><p className="text-neutral-2">이름이 그대로 Tailwind 클래스다. 토큰은 <strong>값 → 역할</strong> 두 층이고, 화면에서는 역할 이름만 쓴다.</p><Code>{'<div className="rounded-8 border border-neutral-1 bg-neutral-1 p-space-24">\n  <p className="text-body-regular text-neutral-2">…</p>\n</div>'}</Code></div></Card>
        <Card title="하지 않는 것"><Md source={'- Tailwind 기본 색 · 간격 · 글자 크기는 꺼져 있다. `p-4` · `text-sm` · `bg-gray-100`은 아무 모양도 내지 않는다.\n- 임의 값(`p-[13px]`), `style`의 숫자와 색, `dark:` 색, `z-` 숫자를 쓰지 않는다.\n- 토큰 이름을 지어내지 않는다. 없으면 없는 것이다.\n- 컴포넌트가 정하는 것(안쪽 여백 · 높이 · 색)을 화면에서 다시 주지 않는다.'} /></Card>
      </div>
      <p className="mt-space-24"><LinkButton render={<a href={to('foundations/tokens')} />}>AI가 읽는 토큰 표 전체 <ArrowRight /></LinkButton></p>
    </Page>
  );
}
const Tokens = () => <Page title="토큰 표" description={<>AI가 읽는 <code className="font-mono text-caption-regular">docs/tokens.md</code> — 클래스 이름 전체</>} breadcrumb={crumb}><Md source={doc('docs/tokens.md')} samples /></Page>;

export const Foundations = { index: Index, color: Color, primitives: Primitives, typography: Typography, shape: Shape, layout: Layouts, icons: Icons, tokens: Tokens };
