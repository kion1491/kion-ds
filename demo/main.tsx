import { useSyncExternalStore } from 'react';
import { createRoot } from 'react-dom/client';
import { Bell, CalendarDays, ChartColumn, Inbox, LayoutGrid, Monitor, Moon, Settings, Sun } from 'lucide-react';
import { Accordion, AppShell, Avatar, IconButton, List, ListItem, Page, SegmentedControl, Toaster, useTheme } from 'kion-ds';
import { Basic } from './basic';
import { Data } from './data';
import { Input } from './input';
import { Overlay } from './overlay';
import { Dashboard, ProjectSettings, Schedule, TaskList } from './screens';
import { Show } from './show';
import './app.css';

const PARTS = ['Button', 'Text Field', 'Dialog', 'Split Button · Floating Button · Action Bar', 'Avatar', 'Tag · Status · Badge', 'Banner · Empty · Loading', 'Meter · Statistic', 'Card', 'Accordion · Divider', 'Breadcrumb · Pagination', 'Color Picker · File Upload', 'Tooltip', 'Text Area · Search · Message', 'Checkbox · Radio · Toggle', 'Chip', 'Dropdown', 'Date · Time', 'Menu', 'Popover', 'Panel · 단계가 있는 창', 'Toast', 'Tabs', 'List', 'Table', 'Tree', 'Calendar', 'Gantt Chart', 'Chart'];
const SCREENS = [{ name: '업무', icon: <Inbox />, Screen: TaskList }, { name: '대시보드', icon: <ChartColumn />, Screen: Dashboard }, { name: '일정', icon: <CalendarDays />, Screen: Schedule }, { name: '설정', icon: <Settings />, Screen: ProjectSettings }];

const useHash = () => useSyncExternalStore((go) => { addEventListener('hashchange', go); return () => removeEventListener('hashchange', go); }, () => decodeURIComponent(location.hash.slice(1)));

function Catalog() {
  return (
    <Page title="Kion DS" description="왼쪽에서 컴포넌트를 고르거나 예시 화면을 본다. 창 폭을 줄이고 모드를 바꿔 보라.">
      <div className="flex min-w-0 flex-col gap-space-48"><Basic /><Show /><Input /><Overlay /><Data /></div>
    </Page>
  );
}

function App() {
  const hash = useHash();
  const { theme, setTheme } = useTheme();
  const Screen = SCREENS.find((s) => s.name === hash)?.Screen;
  const go = (id: string) => { if (Screen) location.hash = ''; setTimeout(() => document.getElementById(id)?.scrollIntoView(), 50); };
  return (
    <AppShell
      brand={<span className="flex items-center gap-space-8 text-heading-5-bold"><span className="size-space-8 rounded-full bg-palette-yellow-1" aria-hidden="true" />Kion DS</span>}
      header={<><SegmentedControl label="모드" size="m" value={theme} onValueChange={setTheme} options={[{ value: 'light', label: '밝게', icon: <Sun /> }, { value: 'dark', label: '어둡게', icon: <Moon /> }, { value: 'system', label: '기기 설정', icon: <Monitor /> }]} /><IconButton label="알림" variant="ghost" badge={3}><Bell /></IconButton><Avatar name="김하늘" /></>}
      nav={<>
        <List label="예시 화면" padding="inset"><ListItem title="컴포넌트" leading={<LayoutGrid />} href="#" current={!Screen} />{SCREENS.map((s) => <ListItem key={s.name} title={s.name} leading={s.icon} href={`#${s.name}`} current={hash === s.name} />)}</List>
        <Accordion title="컴포넌트" count={PARTS.length}><List label="컴포넌트" padding="inset">{PARTS.map((n) => <ListItem key={n} title={n} onClick={() => go(n)} />)}</List></Accordion>
      </>}
    >
      {Screen ? <Screen /> : <Catalog />}
    </AppShell>
  );
}

document.documentElement.dataset.theme ??= 'light';
createRoot(document.getElementById('root')!).render(<><App /><Toaster /></>);
