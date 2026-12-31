import { useEffect, useLayoutEffect, useState, useSyncExternalStore, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { Code, Monitor, Moon, Sun } from 'lucide-react';
import { Accordion, AppShell, EmptyState, IconButton, List, ListItem, Page, SegmentedControl, Toaster, useTheme } from 'kion-ds';
import { version } from '../package.json';
import { ComponentPage, ComponentsAll, ComponentsIndex } from './component-pages';
import { Foundations } from './foundations';
import { DocPage, RulesIndex, Start, Structure } from './pages';
import { FRAMES } from './parts';
import { ALIAS, FOUNDATIONS, GROUPS, GUIDE, MENU, PARTS, KINDS, RULES, SCREENS, to, type Link } from './routes';
import { Mark } from './logo';
import { Search } from './search';
import { PatternPage, PatternsGuide, PatternsIndex, screen } from './patterns';
import './app.css';

const read = () => { const raw = decodeURIComponent(location.hash.replace(/^#\/?/, '').split('?')[0]); return ALIAS[raw] ?? raw; };
/** 검색에서 온 자리 — #/foundations/icons?find=Bell */
const spot = () => new URLSearchParams(location.hash.split('?')[1] ?? '').get('find');
function arrive() {
  const name = spot();
  const el = name && [...document.querySelectorAll<HTMLElement>('#main [data-find]')].find((e) => e.dataset.find === name);
  const part = name && document.getElementById(name);
  if (part) { part.scrollIntoView({ block: 'start' }); return; }
  if (!el) return;
  el.scrollIntoView({ block: 'center' });
  (el.closest('tr') ?? el).animate([{ backgroundColor: 'var(--background-color-brand-selected)' }, { backgroundColor: 'var(--background-color-brand-selected)' }, { backgroundColor: 'transparent' }], 2400);
}
const usePath = () => useSyncExternalStore((go) => { addEventListener('hashchange', go); return () => removeEventListener('hashchange', go); }, read);

function View({ path }: { path: string }) {
  const part = PARTS.find((p) => `components/${p.slug}` === path);
  if (part) return <ComponentPage part={part} />;
  const one = SCREENS.find((s) => `patterns/${s.slug}` === path);
  if (one) return <PatternPage key={one.slug} s={one} />;
  switch (path) {
    case '': return <Start />;
    case 'guide/install': return <DocPage title="설치 지침 원본" file="docs/start.md" />;
    case 'guide/docs': return <Structure />;
    case 'guide/changes': return <DocPage title="바뀐 것" file="CHANGELOG.md" />;
    case 'foundations': return <Foundations.index />;
    case 'foundations/color': return <Foundations.color />;
    case 'foundations/primitives': return <Foundations.primitives />;
    case 'foundations/typography': return <Foundations.typography />;
    case 'foundations/shape': return <Foundations.shape />;
    case 'foundations/layout': return <Foundations.layout />;
    case 'foundations/icons': return <Foundations.icons />;
    case 'foundations/tokens': return <Foundations.tokens />;
    case 'components': return <ComponentsIndex />;
    case 'components/all': return <ComponentsAll />;
    case 'patterns': return <PatternsIndex />;
    case 'patterns/guide': return <PatternsGuide />;
    case 'rules': return <RulesIndex />;
    case 'rules/ui': return <DocPage title="화면 규칙" file="docs/ui-rules.md" crumb={{ label: '규칙', path: 'rules' }} />;
    case 'rules/check': return <DocPage title="검사기" file="docs/check.md" crumb={{ label: '규칙', path: 'rules' }} />;
    default: return <Page title="없는 화면"><EmptyState title="찾는 화면이 없습니다">주소가 바뀌었을 수 있습니다. 왼쪽 메뉴에서 다시 골라 주세요.</EmptyState></Page>;
  }
}

function Links({ label, links, path }: { label: string; links: Link[]; path: string }) {
  return <List label={label} padding="inset">{links.map((l) => <ListItem key={l.path} title={l.title} href={to(l.path)} current={l.path === path} />)}</List>;
}

/** 메뉴의 한 묶음 — 접어 둔 묶음의 화면으로 들어오면(검색 · 링크) 다시 펼친다 */
function Group({ title, count, here, children }: { title: string; count?: number; here: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(true);
  const path = usePath();
  useEffect(() => { if (here) setOpen(true); }, [here, path]);
  return <Accordion title={title} count={count} open={open} onOpenChange={setOpen}>{children}</Accordion>;
}

function Nav({ path }: { path: string }) {
  return (
    <>
      <a href={to('')} className="flex min-w-0 flex-col rounded-8 p-space-8 text-neutral-1 no-underline hover:bg-neutral-1-hover max-lg:hidden">
        <span className="text-body-bold">Kion DS</span><span className="truncate text-caption-regular text-neutral-3">{`v${version} · React · Tailwind`}</span>
      </a>
      <Group title="가이드" here={GUIDE.some((l) => l.path === path)}><Links label="가이드" links={GUIDE} path={path} /><div className="md:hidden"><List label="바깥 링크" padding="inset"><ListItem title="GitHub 저장소" href="https://github.com/kion1491/kion-ds" /></List></div></Group>
      <Group title="파운데이션" here={FOUNDATIONS.some((l) => l.path === path)}><Links label="파운데이션" links={FOUNDATIONS} path={path} /></Group>
      <Group title="컴포넌트" here={path.startsWith('components')} count={PARTS.length}>
        <Links label="컴포넌트" links={[{ path: 'components', title: '전체 보기' }, { path: 'components/all', title: '한 화면에 모두' }]} path={path} />
        {GROUPS.map((g) => (
          <div key={g.name}>
            <p className="flex items-baseline gap-space-6 px-space-12 pt-space-16 pb-space-4 text-caption-bold text-neutral-2">{g.name}<span className="text-caption-regular text-neutral-3">{g.parts.length}</span></p>
            <List label={g.name} padding="inset">{g.parts.map((p) => <ListItem key={p.slug} title={p.title} href={to(`components/${p.slug}`)} current={`components/${p.slug}` === path} trailing={<span className="text-caption-regular text-neutral-3">{p.ko}</span>} />)}</List>
          </div>
        ))}
      </Group>
      <Group title="패턴" here={path.startsWith('patterns')} count={SCREENS.length - 1}>
        <Links label="패턴" links={[{ path: 'patterns', title: '전체 보기' }, { path: 'patterns/guide', title: '쓰는 법' }, { path: 'patterns/frame', title: '서비스 틀' }]} path={path} />
        {KINDS.map((k) => (
          <div key={k.name}>
            <p className="px-space-12 pt-space-16 pb-space-4 text-caption-bold text-neutral-2">{k.name}</p>
            <Links label={k.name} links={k.screens.map((s) => ({ path: `patterns/${s.slug}`, title: s.title }))} path={path} />
          </div>
        ))}
      </Group>
      <Group title="규칙" here={RULES.some((l) => l.path === path)}><Links label="규칙" links={RULES} path={path} /></Group>
    </>
  );
}

function App() {
  const path = usePath();
  const { theme, setTheme } = useTheme();
  // 화면이 스스로 여는 자리(시간표의 지금 · 대화의 맨 아래)보다 먼저 맨 위로 되돌린다
  useLayoutEffect(() => { document.getElementById('main')?.scrollTo(0, 0); }, [path]);
  useEffect(() => { const go = () => requestAnimationFrame(arrive); go(); addEventListener('hashchange', go); return () => removeEventListener('hashchange', go); }, [path]);
  return (
    <AppShell
      width="max"
      navResizable
      brand={<a href={to('')} aria-label="Kion DS 처음으로" className="flex items-center gap-space-8 text-heading-4-bold text-neutral-1 no-underline"><Mark className="logo-ink h-space-28 w-auto" /><span className="lg:hidden">Kion DS</span></a>}
      menu={MENU.map((m) => ({ label: m.label, href: to(m.path), current: path === m.path || path.startsWith(`${m.path}/`) }))}
      header={<>
        <Search />
        <SegmentedControl label="모드" size="m" value={theme} onValueChange={setTheme} options={[{ value: 'light', label: '밝게', icon: <Sun /> }, { value: 'dark', label: '어둡게', icon: <Moon /> }, { value: 'system', label: '기기 설정', icon: <Monitor /> }]} />
        <IconButton label="GitHub 저장소" variant="ghost" className="max-md:hidden" render={<a href="https://github.com/kion1491/kion-ds" target="_blank" rel="noreferrer" />}><Code /></IconButton>
      </>}
      nav={<Nav path={path} />}
    >
      <View path={path} />
    </AppShell>
  );
}

/** 틀 전체를 쓰는 컴포넌트의 보기 — iframe이 ?frame=<이름>&theme=<모드>로 연다 */
const query = new URLSearchParams(location.search);
const frame = query.get('frame');
document.documentElement.dataset.theme = (frame && query.get('theme')) || (() => { try { return localStorage.getItem('theme'); } catch { return null; } })() || 'light';
const Alone = frame?.startsWith('screen-') ? () => screen(frame.slice(7), query.get('v')) : frame ? FRAMES[frame] : undefined;
createRoot(document.getElementById('root')!).render(<>{Alone ? <Alone /> : <App />}<Toaster /></>);
