import { useEffect, useSyncExternalStore } from 'react';
import { createRoot } from 'react-dom/client';
import { Code, Monitor, Moon, Sun } from 'lucide-react';
import { Accordion, AppShell, EmptyState, IconButton, InfoTag, List, ListItem, Page, SegmentedControl, Toaster, useTheme } from 'kion-ds';
import { version } from '../package.json';
import { ComponentPage, ComponentsAll, ComponentsIndex, DocPage, Foundations, PatternsIndex, RulesIndex, Start, Structure } from './pages';
import { ALIAS, FOUNDATIONS, GROUPS, GUIDE, MENU, PARTS, PATTERNS, RULES, to, type Link } from './routes';
import { Search } from './search';
import { Dashboard, ProjectSettings, Schedule, TaskList } from './screens';
import './app.css';

const read = () => { const raw = decodeURIComponent(location.hash.replace(/^#\/?/, '').split('?')[0]); return ALIAS[raw] ?? raw; };
/** 검색에서 온 자리 — #/foundations/icons?find=Bell */
const spot = () => new URLSearchParams(location.hash.split('?')[1] ?? '').get('find');
function arrive() {
  const name = spot();
  const el = name && [...document.querySelectorAll<HTMLElement>('#main [data-find]')].find((e) => e.dataset.find === name);
  if (!el) { document.getElementById('main')?.scrollTo(0, 0); return; }
  el.scrollIntoView({ block: 'center' });
  (el.closest('tr') ?? el).animate([{ backgroundColor: 'var(--background-color-brand-selected)' }, { backgroundColor: 'var(--background-color-brand-selected)' }, { backgroundColor: 'transparent' }], 2400);
}
const usePath = () => useSyncExternalStore((go) => { addEventListener('hashchange', go); return () => removeEventListener('hashchange', go); }, read);

function View({ path }: { path: string }) {
  const part = PARTS.find((p) => `components/${p.slug}` === path);
  if (part) return <ComponentPage part={part} />;
  switch (path) {
    case '': return <Start />;
    case 'guide/install': return <DocPage title="설치 지침 원본" file="docs/start.md" />;
    case 'guide/docs': return <Structure />;
    case 'foundations': return <Foundations.index />;
    case 'foundations/color': return <Foundations.color />;
    case 'foundations/typography': return <Foundations.typography />;
    case 'foundations/shape': return <Foundations.shape />;
    case 'foundations/layout': return <Foundations.layout />;
    case 'foundations/icons': return <Foundations.icons />;
    case 'foundations/tokens': return <Foundations.tokens />;
    case 'components': return <ComponentsIndex />;
    case 'components/all': return <ComponentsAll />;
    case 'patterns': return <PatternsIndex />;
    case 'patterns/tasks': return <TaskList />;
    case 'patterns/dashboard': return <Dashboard />;
    case 'patterns/settings': return <ProjectSettings />;
    case 'patterns/schedule': return <Schedule />;
    case 'rules': return <RulesIndex />;
    case 'rules/ui': return <DocPage title="화면 규칙" file="docs/ui-rules.md" crumb={{ label: '규칙', path: 'rules' }} />;
    case 'rules/check': return <DocPage title="검사기" file="docs/check.md" crumb={{ label: '규칙', path: 'rules' }} />;
    default: return <Page title="없는 화면"><EmptyState title="찾는 화면이 없습니다">주소가 바뀌었을 수 있습니다. 왼쪽 메뉴에서 다시 골라 주세요.</EmptyState></Page>;
  }
}

function Links({ label, links, path }: { label: string; links: Link[]; path: string }) {
  return <List label={label} padding="inset">{links.map((l) => <ListItem key={l.path} title={l.title} href={to(l.path)} current={l.path === path} />)}</List>;
}

function Nav({ path }: { path: string }) {
  return (
    <>
      <Accordion title="가이드"><Links label="가이드" links={GUIDE} path={path} /><div className="md:hidden"><List label="바깥 링크" padding="inset"><ListItem title="GitHub 저장소" href="https://github.com/kion1491/kion-ds" /></List></div></Accordion>
      <Accordion title="파운데이션"><Links label="파운데이션" links={FOUNDATIONS} path={path} /></Accordion>
      <Accordion title="컴포넌트" count={PARTS.length}>
        <Links label="컴포넌트" links={[{ path: 'components', title: '전체 보기' }, { path: 'components/all', title: '한 화면에 모두' }]} path={path} />
        {GROUPS.map((g) => (
          <div key={g.name}>
            <p className="px-space-12 pt-space-12 pb-space-4 text-caption-medium text-neutral-3">{g.name}</p>
            <Links label={g.name} links={g.parts.map((p) => ({ path: `components/${p.slug}`, title: p.title }))} path={path} />
          </div>
        ))}
      </Accordion>
      <Accordion title="패턴"><Links label="패턴" links={PATTERNS} path={path} /></Accordion>
      <Accordion title="규칙"><Links label="규칙" links={RULES} path={path} /></Accordion>
    </>
  );
}

function App() {
  const path = usePath();
  const { theme, setTheme } = useTheme();
  useEffect(() => { const go = () => requestAnimationFrame(arrive); go(); addEventListener('hashchange', go); return () => removeEventListener('hashchange', go); }, [path]);
  return (
    <AppShell
      width="max"
      navResizable
      brand={<a href={to('')} className="flex items-center gap-space-8 text-heading-5-bold text-neutral-1 no-underline"><span className="size-space-8 rounded-full bg-palette-yellow-1" aria-hidden="true" />Kion DS<InfoTag size="xs" className="max-md:hidden">{`v${version}`}</InfoTag></a>}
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

document.documentElement.dataset.theme ??= 'light';
createRoot(document.getElementById('root')!).render(<><App /><Toaster /></>);
