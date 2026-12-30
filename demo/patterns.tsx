import { useState, type ComponentType, type ReactElement } from 'react';
import { Monitor, Smartphone } from 'lucide-react';
import { Breadcrumb, Button, CardGrid, DescriptionItem, DescriptionList, Dropdown, Page, SearchField, Section, SegmentedControl, Toolbar, EmptyState, useTheme } from 'kion-ds';
import { ServiceFrame } from '../patterns/frame';
import { Frame } from './kit';
import { Code, Md, doc } from './md';
import { KINDS, PARTS, SCREENS, to, type Screen } from './routes';

// 패턴의 코드는 patterns/*.tsx 하나뿐이다 — 보이는 화면도, 복사하는 글도 같은 파일에서 온다
const FILES = import.meta.glob<Record<string, ComponentType>>('../patterns/*.tsx', { eager: true });
const TEXT = import.meta.glob<string>('../patterns/*.tsx', { query: '?raw', import: 'default', eager: true });

/** 상태가 여럿인 패턴 — 주소의 v로 고른다. 첫째가 기본 */
const VIEWS: Record<string, { prop: string; label: string; of: [string, string][] }> = {
  states: { prop: 'state', label: '상태', of: [['loading', '불러오는 중'], ['empty', '비었음'], ['error', '불러오지 못함'], ['ready', '다 불러옴']] },
  'not-found': { prop: 'kind', label: '까닭', of: [['missing', '찾는 화면 없음'], ['locked', '권한 없음'], ['broken', '서버 오류']] },
  'quick-add': { prop: 'defaultOpen', label: '창', of: [['', '닫힘'], ['open', '열림']] },
};
/** 서비스 틀의 어느 메뉴가 켜지나 */
const WHERE: Record<string, string> = { dashboard: 'home', 'my-day': 'home', projects: 'projects', tasks: 'tasks', 'task-detail': 'tasks', 'quick-add': 'tasks', board: 'tasks', roadmap: 'projects', schedule: 'calendar', rooms: 'calendar', chat: 'chat', report: 'reports', settings: 'projects', members: 'members' };

/** iframe이 ?frame=screen-<이름>으로 여는 화면 */
export function screen(id: string, view: string | null): ReactElement | null {
  const s = SCREENS.find((x) => x.slug === id); const Body = s && FILES[`../patterns/${id}.tsx`]?.[s.name] as ComponentType<Record<string, unknown>> | undefined;
  if (!s || !Body) return null;
  if (id === 'frame') return <ServiceFrame current="home"><Page title="홈"><EmptyState size="l" title="화면이 들어가는 자리">나머지 패턴을 여기에 하나씩 넣습니다.</EmptyState></Page></ServiceFrame>;
  const v = VIEWS[id]; const body = <Body {...(v && view ? { [v.prop]: id === 'quick-add' ? true : view } : {})} />;
  return s.alone ? body : <ServiceFrame current={WHERE[id]}>{body}</ServiceFrame>;
}

const ask = (s: Screen) => `kion-ds의 "${s.title}" 패턴으로 [만들 화면]을 만들어 줘.

1. node_modules/kion-ds/CLAUDE.md 를 읽고 따라 줘.
2. node_modules/kion-ds/patterns/${s.slug}.tsx 를 프로젝트에 복사해 줘. 처음부터 새로 짜지 말고 이 파일에서 시작해 줘.
3. 맨 위에 적힌 "바꿀 것"만 [내 데이터]에 맞게 고치고, 나머지 짜임은 그대로 둬 줘.
4. 끝나면 무엇을 바꿨는지 알려 줘.`;

export function PatternPage({ s }: { s: Screen }) {
  const [on, setOn] = useState<'pc' | 'phone'>('pc');
  const views = VIEWS[s.slug]; const [view, setView] = useState<string>(views?.of[0][0] ?? '');
  const used = s.parts.map((slug) => PARTS.find((p) => p.slug === slug)!);
  return (
    <Page title={s.title} description={s.when} breadcrumb={<Breadcrumb label="패턴 경로" items={[{ label: '패턴', href: to('patterns') }]} />}>
      <Toolbar
        label="보기" end={<SegmentedControl label="폭" value={on} onValueChange={setOn} options={[{ value: 'pc', label: '데스크톱', icon: <Monitor /> }, { value: 'phone', label: '휴대폰', icon: <Smartphone /> }]} />}
      >{views ? <Dropdown label={views.label} hideLabel options={views.of.map(([value, label]) => ({ value: value || 'none', label }))} value={view || 'none'} onValueChange={(next) => setView(!next || next === 'none' ? '' : next)} /> : <span className="text-neutral-3">눌러 보면 실제로 움직인다</span>}</Toolbar>
      <Frame id={`screen-${s.slug}`} view={view} title={`${s.title} 화면`} phone={on === 'phone'} tall />
      <Section title="AI에게 이렇게 부탁한다" description="[ ] 안만 바꿔 붙여 넣는다."><Code label="부탁하는 말 복사">{ask(s)}</Code></Section>
      <Section title="알아 둘 것">
        <DescriptionList divided>
          <DescriptionItem label="짜임">{s.shape}</DescriptionItem>
          <DescriptionItem label="바꿀 것">{s.swap}</DescriptionItem>
          <DescriptionItem label="두는 자리">{s.alone ? '틀 없이 혼자 쓴다' : '서비스 틀(AppShell) 안에 넣는다'}</DescriptionItem>
          <DescriptionItem label="쓴 컴포넌트"><div className="flex flex-wrap gap-space-6">{used.map((p) => <Button key={p.slug} variant="secondary" size="xs" render={<a href={to(`components/${p.slug}`)} />}>{p.title}</Button>)}</div></DescriptionItem>
        </DescriptionList>
      </Section>
      <Section title="코드" description={`patterns/${s.slug}.tsx — 이 파일 하나면 된다`}><div className="scroll-area code-tall overflow-y-auto rounded-8" tabIndex={0} role="region" aria-label="코드"><Code label="코드 복사">{TEXT[`../patterns/${s.slug}.tsx`]}</Code></div></Section>
    </Page>
  );
}

function Shot({ s }: { s: Screen }) {
  const { theme } = useTheme();
  const dark = theme === 'dark' || (theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  return (
    <a href={to(`patterns/${s.slug}`)} className="group flex min-w-0 flex-col gap-space-12 text-neutral-1 no-underline">
      <img src={`shots/${s.slug}-${dark ? 'dark' : 'light'}.jpg`} alt="" loading="lazy" className="shot w-full rounded-8 border border-neutral-1 bg-neutral-2 object-cover object-top group-hover:border-neutral-3" />
      <span className="flex min-w-0 flex-col gap-space-4"><span className="text-body-bold">{s.title}</span><span className="text-neutral-3">{s.when}</span></span>
    </a>
  );
}

export function PatternsIndex() {
  const [query, setQuery] = useState('');
  const words = query.trim().toLowerCase();
  const hit = (s: Screen) => [s.title, s.when, s.group, s.slug].join(' ').toLowerCase().includes(words);
  const kinds = KINDS.map((k) => ({ ...k, list: SCREENS.filter((s) => s.group === k.name && hit(s)) })).filter((k) => k.list.length);
  const frame = SCREENS.find((s) => s.slug === 'frame')!;
  return (
    <Page title="패턴" description={`가져다 쓰는 화면 ${SCREENS.length - 1}가지. 가까운 것을 골라 데이터만 바꾼다.`}>
      <Toolbar label="패턴 찾기"><SearchField label="패턴 찾기" placeholder="예: 예약, 결재, 가입" value={query} onChange={(e) => setQuery(e.target.value)} /></Toolbar>
      {!kinds.length && <EmptyState title="맞는 패턴이 없습니다" actions={<Button variant="secondary" onClick={() => setQuery('')}>검색어 지우기</Button>}>다른 말로 찾아 보세요.</EmptyState>}
      {kinds.map((k) => <Section key={k.name} title={k.name} description={k.note}><CardGrid>{k.list.map((s) => <Shot key={s.slug} s={s} />)}</CardGrid></Section>)}
      {!words && <Section title="서비스 틀" description="새 서비스에서 한 번만 둔다. 위의 화면이 이 안에 들어간다"><CardGrid><Shot s={frame} /></CardGrid></Section>}
    </Page>
  );
}

export const PatternsGuide = () => (
  <Page title="패턴 쓰는 법" description={<>AI가 읽는 지침 <code className="font-mono text-caption-regular">docs/patterns.md</code>를 그대로 보여 준다.</>} breadcrumb={<Breadcrumb label="문서 경로" items={[{ label: '패턴', href: to('patterns') }]} />}><Md source={doc('docs/patterns.md')} /></Page>
);
