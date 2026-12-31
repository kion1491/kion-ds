'use client';
// 기간 계획 — 업무 진행
// 언제: 여러 일이 언제 시작해 언제 끝나는지, 무엇이 늦는지를 한 시간 축에서 본다
// 짜임: Page → Toolbar(단위) → GanttChart → 줄을 누르면 Panel
// 바꿀 것: PLAN(기간의 end는 그날까지), 막대를 옮겼을 때 저장하는 일(move)
// 틀: AppShell 안에
import { useState } from 'react';
import { Plus } from 'lucide-react';
import {
  Button, DescriptionItem, DescriptionList, GanttChart, InlineBanner, Legend, List, ListItem, Meta, Meter, Page, Panel, SegmentedControl, toast,
  Toolbar, type GanttRow,
} from 'kion-ds';

const PLAN: GanttRow[] = [
  { id: 'a', name: '기획', color: 'sky', progress: 100, children: [{ id: 'a1', name: '쓰는 사람 만나기', start: '2026-12-07', end: '2026-12-11', color: 'sky', progress: 100 }, { id: 'a2', name: '화면 흐름', start: '2026-12-14', end: '2026-12-18', color: 'sky', progress: 100 }] },
  { id: 'b', name: '디자인', color: 'purple', children: [{ id: 'b1', name: '첫 화면', start: '2026-12-16', end: '2026-12-26', color: 'purple', progress: 80, note: '3일 늦음', late: true }, { id: 'b2', name: '결제 화면', start: '2026-12-24', end: '2027-01-06', color: 'purple', progress: 40 }] },
  { id: 'c', name: '개발', color: 'green', children: [{ id: 'c1', name: '로그인 · 가입', start: '2026-12-21', end: '2027-01-05', color: 'green', progress: 55 }, { id: 'c2', name: '결제 연결', start: '2027-01-04', end: '2027-01-20', color: 'green', progress: 0 }] },
  { id: 'd', name: '공개', start: '2027-01-25', end: '2027-01-29', color: 'orange', progress: 0 },
];
/** 아래에 든 일로 셈한 기간과 진행 — 묶음에는 날짜를 적지 않는다 */
const sum = (r: GanttRow) => { const all = flat([r]).filter((x) => !x.children); return { start: all.map((x) => x.start ?? '').sort()[0], end: all.map((x) => x.end ?? '').sort().at(-1), done: Math.round(all.reduce((n, x) => n + (x.progress ?? 0), 0) / all.length), late: all.find((x) => x.late) }; };
const flat = (rows: GanttRow[]): GanttRow[] => rows.flatMap((r) => [r, ...flat(r.children ?? [])]);

/** 기간 계획 — 막대를 끌거나 화살표 키로 옮긴다 */
export function Roadmap() {
  const [plan, setPlan] = useState(PLAN);
  const [scale, setScale] = useState<'day' | 'week' | 'month'>('day');
  const [open, setOpen] = useState<string | null>(null);
  const row = flat(plan).find((r) => r.id === open);
  const total = row && sum(row);
  const late = flat(plan).filter((r) => r.late);
  const move = (id: string, range: { start: string; end: string }) => {
    const change = (rows: GanttRow[]): GanttRow[] => rows.map((r) => (r.id === id ? { ...r, ...range } : r.children ? { ...r, children: change(r.children) } : r));
    setPlan(change(plan)); toast('기간을 바꿨습니다', { action: { label: '실행 취소', onClick: () => setPlan(plan) } });
  };

  return (
    <Page title="앱 개편 계획" description="2026-12-07 ~ 2027-01-29" actions={<Button><Plus />일 추가</Button>}>
      {late.length > 0 && <InlineBanner tone="warning">{`늦은 일이 ${late.length}개 있습니다: ${late.map((r) => r.name).join(' · ')}`}</InlineBanner>}
      <div className="mt-space-16">
        <Toolbar label="보기" end={<SegmentedControl label="단위" value={scale} onValueChange={setScale} options={[{ value: 'day', label: '일' }, { value: 'week', label: '주' }, { value: 'month', label: '달' }]} />}>
          <Legend items={[{ label: '기획', color: 'sky' }, { label: '디자인', color: 'purple' }, { label: '개발', color: 'green' }, { label: '공개', color: 'orange' }]} />
        </Toolbar>
        <GanttChart label="앱 개편 계획" rows={plan} scale={scale} onChange={move} onRowClick={(r) => setOpen(r.id)} />
      </div>
      <Panel open={row !== undefined} onOpenChange={(next) => { if (!next) setOpen(null); }} title={row?.name ?? '일'}>
        <div className="flex flex-col gap-space-24">
          <DescriptionList><DescriptionItem label="시작">{total?.start}</DescriptionItem><DescriptionItem label="끝">{total?.end}</DescriptionItem><DescriptionItem label="늦음" tone={total?.late ? 'danger' : 'default'}>{total?.late?.note ?? '없음'}</DescriptionItem></DescriptionList>
          <Meter label="진행" value={total?.done ?? 0} valueText={`${total?.done ?? 0}%`} />
          {row?.children && <List label="안에 든 일" padding="none">{row.children.map((r) => <ListItem key={r.id} title={r.name} meta={<Meta>{[r.start, r.end]}</Meta>} onClick={() => setOpen(r.id)} />)}</List>}
        </div>
      </Panel>
    </Page>
  );
}
