import { useState } from 'react';
import { Folder, Pencil, Plus } from 'lucide-react';
import { Avatar, Button, Calendar, Card, Chart, Checkbox, ColorBar, DragHandle, GanttChart, IconButton, InfoTag, LeadingTile, List, ListItem, Menu, MenuItem, Meta, NotificationBadge, RowAction, SegmentedControl, StatusTag, Table, Toggle, Tree, toast, type CalendarEvent, type GanttRow, type GanttScale, type Sort } from 'kion-ds';
import { Box, Row, Section } from './kit';

type Task = { id: string; name: string; status: '요청' | '진행' | '완료'; owner: string; due: string; cost: number; sub?: Task[] };
const TONE = { 요청: 'sky', 진행: 'green', 완료: 'purple' } as const;
const TASKS: Task[] = [
  { id: '1', name: '토큰 정리하기', status: '완료', owner: '김하늘', due: '2026-12-10', cost: 120000 },
  { id: '2', name: '컴포넌트 옮기기', status: '진행', owner: '이도윤', due: '2026-12-29', cost: 980000, sub: [{ id: '2-1', name: '표시 컴포넌트', status: '완료', owner: '이도윤', due: '2026-12-20', cost: 300000 }, { id: '2-2', name: '데이터 컴포넌트', status: '진행', owner: '박서준', due: '2026-12-29', cost: 680000 }] },
  { id: '3', name: '지침 다시 쓰기', status: '요청', owner: '최지우', due: '2027-01-05', cost: 45000 },
  { id: '4', name: '카탈로그 화면 만들기', status: '요청', owner: '김하늘', due: '2027-01-12', cost: 210000 },
];
const EVENTS: CalendarEvent[] = [
  { id: 'a', title: '디자인 시스템 스프린트', start: '2026-12-14', end: '2026-12-23', color: 'blue' },
  { id: 'b', title: '주간 회의', start: '2026-12-29', startTime: '10:00', endTime: '11:00', color: 'green' },
  { id: 'c', title: '컴포넌트 검토', start: '2026-12-29', startTime: '10:30', endTime: '12:00', color: 'purple' },
  { id: 'd', title: '송년회', start: '2026-12-30', startTime: '18:00', endTime: '20:00', color: 'orange', status: 'tentative' },
  { id: 'e', title: '연말 휴가', start: '2026-12-30', end: '2027-01-02', color: 'pink' },
  { id: 'f', title: '배포', start: '2026-12-29', color: 'red' },
  { id: 'g', title: '점검', start: '2026-12-29', color: 'gray' },
  { id: 'h', title: '외부 미팅', start: '2026-12-29', startTime: '15:00', endTime: '15:30', color: 'mint', status: 'declined' },
];
const PLAN: GanttRow[] = [
  { id: 'g1', name: '디자인', children: [{ id: 'g1a', name: '토큰 정리', start: '2026-12-14', end: '2026-12-18', color: 'purple' }, { id: 'g1b', name: '화면 그리기', start: '2026-12-17', end: '2026-12-28', color: 'green' }] },
  { id: 'g2', name: '개발', children: [{ id: 'g2a', name: '컴포넌트', start: '2026-12-21', end: '2027-01-05', color: 'green' }, { id: 'g2b', name: '검사', start: '2027-01-04', end: '2027-01-08', color: 'sky' }] },
];
const WEEKS = ['1주', '2주', '3주', '4주', '5주'];
const TWO = [{ name: '요청', values: [40, 62, 55, 71, 48] }, { name: '처리', values: [32, 50, 58, 64, 75] }];

export function Data() {
  const [selected, setSelected] = useState<string[]>(['1']);
  const [sort, setSort] = useState<Sort | null>({ key: 'due', direction: 'asc' });
  const [now, setNow] = useState<string>();
  const [node, setNode] = useState<string | null>('d2');
  const [checked, setChecked] = useState<string[]>(['p1']);
  const [plan, setPlan] = useState(PLAN);
  const [scale, setScale] = useState<GanttScale>('day');
  const [alarm, setAlarm] = useState(true);
  const rows = sort ? [...TASKS].sort((a, b) => String(a[sort.key as 'due']).localeCompare(String(b[sort.key as 'due']), 'ko', { numeric: true }) * (sort.direction === 'asc' ? 1 : -1)) : TASKS;
  const org = [{ id: 'd1', label: '디자인팀', count: 3, children: [{ id: 'd2', label: 'UX 파트', children: [{ id: 'p1', label: '김하늘' }, { id: 'p2', label: '이도윤' }] }, { id: 'p3', label: '박서준', message: '이미 참여 중', disabled: true }] }, { id: 'd3', label: '개발팀', count: 1, children: [{ id: 'p4', label: '최지우' }] }, { id: 'd4', label: '새 조직', children: [] }];
  return (
    <>
      <Section title="List" note="항목마다 볼 것이 하나둘일 때.">
        <div className="grid gap-space-24 md:grid-cols-2">
          <List label="프로젝트" padding="inset">
            <ListItem title="디자인 시스템" current leading={<ColorBar color="blue" />} tag={<InfoTag>현재</InfoTag>} onClick={() => undefined} trailing={<IconButton label="이름 바꾸기" variant="ghost"><Pencil /></IconButton>} />
            <ListItem title="홈페이지 개편" leading={<ColorBar color="mint" />} count={4} onClick={() => undefined} handle={<DragHandle />} action={<Menu trigger={<RowAction />}><MenuItem>나가기</MenuItem></Menu>} />
            <ListItem title="쓸 수 없는 줄" leading={<Folder />} disabled />
          </List>
          <List label="알림" outlined divided padding="inset">
            <ListItem actor="김하늘" title="댓글을 남겼습니다" strong leading={<Avatar size="l" />} supporting="간격이 조금 넓어 보여요. 표 안에서는 8로 줄이는 게 어떨까요?" meta={<Meta>{['디자인 시스템', '업무']}</Meta>} stack={{ top: '10분 전', bottom: <NotificationBadge>2</NotificationBadge> }} onClick={() => undefined} />
            <ListItem title="회의록.docx" leading={<LeadingTile><Folder /></LeadingTile>} meta={<Meta>{['1.2MB', '어제']}</Meta>} trailing={<Button variant="secondary">받기</Button>} />
          </List>
          <List label="설정" padding="none">
            <ListItem title="데스크톱 알림" supporting="새 댓글이 달리면 알려 준다" toggle={<Toggle label="데스크톱 알림" checked={alarm} onCheckedChange={setAlarm} />} />
            <ListItem title="메일 알림" toggle={<Toggle label="메일 알림" />} />
          </List>
          <List label="할 일" padding="inset">
            <ListItem title="토큰 정리하기" done checkbox={<Checkbox aria-label="토큰 정리하기" defaultChecked />} />
            <ListItem title="지침 다시 쓰기" checkbox={<Checkbox aria-label="지침 다시 쓰기" />} />
          </List>
        </div>
      </Section>

      <Section title="Table" note="여러 항목을 같은 칸으로 견준다. 머리 칸 경계를 끌면 폭이 바뀐다.">
        <Table label="업무" rows={rows} rowKey={(t) => t.id} selected={selected} onSelectedChange={setSelected} sort={sort} onSortChange={setSort} resizable childRows={(t) => t.sub} defaultExpanded={['2']} current={now} onRowClick={(t) => setNow(t.id)} rowState={(t) => (t.status === '완료' ? 'done' : undefined)}
          columns={[{ key: 'name', header: '업무명', sticky: true, sortable: true, width: 280, actions: () => <><IconButton label="이름 바꾸기" variant="ghost"><Pencil /></IconButton><IconButton label="하위 업무 추가" variant="ghost"><Plus /></IconButton></> }, { key: 'status', header: '상태', align: 'center', width: 100, cell: (t) => <StatusTag color={TONE[t.status]}>{t.status}</StatusTag> }, { key: 'owner', header: '담당자', width: 120 }, { key: 'due', header: '마감일', sortable: true, align: 'center', width: 140 }, { key: 'cost', header: '비용', align: 'right', sortable: true, cell: (t) => `${t.cost.toLocaleString('ko-KR')}원` }]} />
        <Table label="상태별 업무" rowKey={(t) => t.id} groups={(['진행', '요청'] as const).map((s) => ({ key: s, label: s, rows: TASKS.filter((t) => t.status === s) }))} columns={[{ key: 'name', header: '업무명' }, { key: 'owner', header: '담당자', width: 120 }, { key: 'due', header: '마감일', width: 140 }]} />
      </Section>

      <Section title="Tree" note="층이 있는 목록. 화살표 키로 펼치고 접는다.">
        <Row name="하나 고르기"><Box><Tree label="조직도" nodes={org} selected={node} onSelect={setNode} defaultExpanded={['d1', 'd2']} menu={() => <MenuItem>이름 바꾸기</MenuItem>} /></Box></Row>
        <Row name="여럿 고르기"><Box><Tree label="초대할 사람" nodes={org} checked={checked} onCheckedChange={setChecked} defaultExpanded={['d1', 'd2', 'd4']} /></Box></Row>
      </Section>

      <Section title="Calendar" note="날짜 위에 놓인 일정.">
        <Calendar label="팀 일정" events={EVENTS} defaultDate="2026-12-29" onEventClick={(e) => toast(e.title)} onSlotClick={(d, t) => toast(`${d} ${t ?? ''}에 만들기`)} actions={<Button><Plus />일정 추가</Button>} />
      </Section>

      <Section title="Gantt Chart" note="막대를 끌어 옮기고 끝을 끌어 늘린다. 막대에 포커스하고 화살표 키로도 된다.">
        <div><SegmentedControl label="단위" value={scale} onValueChange={setScale} options={[{ value: 'day', label: '일' }, { value: 'week', label: '주' }, { value: 'month', label: '월' }, { value: 'quarter', label: '분기' }]} /></div>
        <GanttChart label="프로젝트 일정" rows={plan} scale={scale} columns={[{ key: 'start', header: '시작일', width: 120 }]} onChange={(id, r) => setPlan(plan.map((g) => ({ ...g, children: g.children?.map((c) => (c.id === id ? { ...c, ...r } : c)) })))} />
      </Section>

      <Section title="Chart" note="같은 값의 표가 화면 낭독기용으로 함께 들어 있다.">
        <div className="grid gap-space-16 md:grid-cols-2">
          <Card title="묶은 막대"><Chart label="주별 업무" summary="5주에 75건으로 가장 많이 처리했습니다" type="bar" categories={WEEKS} series={TWO} size="s" reference={{ value: 60, label: '목표 60' }} /></Card>
          <Card title="쌓은 막대"><Chart label="주별 업무 합계" summary="4주에 합계가 가장 많습니다" type="bar" stacked categories={WEEKS} series={TWO} size="s" /></Card>
          <Card title="선"><Chart label="방문자" summary="12월에 방문자가 가장 많습니다" type="line" categories={['7월', '8월', '9월', '10월', '11월', '12월']} series={[{ name: '올해', values: [12000, 18000, 16500, 24000, 28000, 36000] }, { name: '작년', values: [9000, 11000, null, 15000, 17000, 21000], dashed: true, color: 'gray' }]} size="s" /></Card>
          <Card title="면"><Chart label="누적 완료" summary="완료한 업무가 꾸준히 늘었습니다" type="area" stacked categories={WEEKS} series={TWO} size="s" /></Card>
          <Card title="가로 막대"><Chart label="팀별 업무" summary="디자인팀이 가장 많습니다" type="horizontal-bar" categories={['디자인팀', '플랫폼 개발팀', '경영지원팀', '영업팀']} series={[{ name: '업무', values: [84, 62, 31, 47] }]} size="s" /></Card>
          <Card title="갈리는 막대"><Chart label="늘고 준 회원" summary="3주에 순증이 가장 큽니다" type="bar" stacked categories={WEEKS} series={[{ name: '가입', values: [30, 42, 51, 38, 44] }, { name: '탈퇴', values: [-12, -18, -9, -20, -15] }]} size="s" /></Card>
          <Card title="도넛"><Chart label="상태별 업무" summary="완료가 40%로 가장 많습니다" type="donut" categories={['요청', '진행', '피드백', '완료', '보류']} colors={['sky', 'green', 'orange', 'purple', 'gray']} series={[{ name: '업무', values: [180, 320, 140, 494, 100] }]} size="s" /></Card>
          <Card title="레이더"><Chart label="역량" summary="협업이 가장 높습니다" type="radar" categories={['협업', '속도', '품질', '문서', '소통']} series={[{ name: '올해', values: [90, 70, 80, 60, 75] }, { name: '작년', values: [70, 65, 60, 55, 60] }]} size="s" /></Card>
        </div>
      </Section>
    </>
  );
}
