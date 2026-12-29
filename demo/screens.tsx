// 완성된 화면 예 — 새 화면을 짤 때 이 짜임을 따라 한다
import { useState } from 'react';
import { Inbox, Pencil, Plus, Settings, Trash2 } from 'lucide-react';
import {
  ActionBar, AlertDialog, Button, Calendar, Card, CardGrid, Chart, Checkbox, CheckboxGroup, DateField, DateRangeField, DialogClose, Dropdown, EmptyState, Form, FormRow, GanttChart,
  IconButton, InlineBanner, InlineDropdown, List, ListItem, Meta, Page, Pagination, Panel, Radio, RadioGroup, SearchField, Section, Statistic, StatusTag, Tab, Table, TabList, Tabs, TextArea, TextField,
  Toggle, Toolbar, UserProfile, toast, type CalendarEvent, type Column, type GanttRow, type Sort,
} from 'kion-ds';

type Task = { id: string; name: string; status: '요청' | '진행' | '완료'; owner: string; due: string };
const COLOR = { 요청: 'sky', 진행: 'green', 완료: 'purple' } as const;
const NAMES = ['로그인 화면 문구 다듬기', '결제 실패 알림 추가하기', '모바일 메뉴 정리', '접근성 점검', '가격표 고치기', '온보딩 메일', '빈 화면 그림', '검색 속도', '권한 표', '도움말'];
const TASKS: Task[] = NAMES.map((name, i) => ({ id: String(i), name, status: (['요청', '진행', '완료'] as const)[i % 3], owner: ['김하늘', '이도윤', '박서준'][i % 3], due: `2026-12-${20 + i}` }));
const PEOPLE = ['김하늘', '이도윤', '박서준', '최지우', '정민서'].map((name) => ({ value: name, label: name }));
const STATUS = ['요청', '진행', '완료'].map((name) => ({ value: name, label: name }));

/** 목록 — 거르기, 표, 쪽 번호, 선택 막대, 옆에서 여는 상세 */
export function TaskList() {
  const [query, setQuery] = useState('');
  const [owner, setOwner] = useState<string | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [open, setOpen] = useState<Task | null>(null);
  const [sort, setSort] = useState<Sort | null>({ key: 'due', direction: 'asc' });
  const [page, setPage] = useState(1);
  const [asking, setAsking] = useState(false);

  const rows = TASKS.filter((t) => t.name.includes(query) && (!owner || t.owner === owner));
  if (sort) rows.sort((a, b) => a[sort.key as 'due'].localeCompare(b[sort.key as 'due'], 'ko') * (sort.direction === 'asc' ? 1 : -1));
  const columns: Column<Task>[] = [
    { key: 'name', header: '업무명', sortable: true, actions: (t) => <IconButton label={`${t.name} 이름 바꾸기`} variant="ghost"><Pencil /></IconButton> },
    { key: 'status', header: '상태', width: 110, align: 'center', cell: (t) => <StatusTag color={COLOR[t.status]}>{t.status}</StatusTag> },
    { key: 'owner', header: '담당자', width: 140, cell: (t) => <UserProfile name={t.owner} size="xs" /> },
    { key: 'due', header: '마감일', width: 140, align: 'center', sortable: true },
  ];

  return (
    <Page
      fill title="받은 업무"
      actions={<><Button variant="secondary">내보내기</Button><Button><Plus />업무 추가</Button></>}
      tabs={<Tabs defaultValue="all"><TabList label="보기"><Tab value="all" count={TASKS.length}>전체</Tab><Tab value="mine">내 업무</Tab></TabList></Tabs>}
    >
      <Toolbar>
        <SearchField label="업무 검색" value={query} onChange={(e) => setQuery(e.target.value)} />
        <Dropdown label="담당자" hideLabel options={PEOPLE} value={owner} onValueChange={setOwner} clearable />
        <DateRangeField label="마감 기간" hideLabel />
      </Toolbar>
      <Table
        label="업무" className="md:min-h-0 md:flex-1" columns={columns} rows={rows} rowKey={(t) => t.id}
        selected={picked} onSelectedChange={setPicked} sort={sort} onSortChange={setSort} current={open?.id} onRowClick={setOpen}
        empty={<EmptyState icon={<Inbox />} title="찾는 업무가 없습니다" actions={<Button variant="secondary" onClick={() => { setQuery(''); setOwner(null); }}>조건 지우기</Button>}>다른 말로 찾거나 조건을 지워 보세요.</EmptyState>}
      />
      <ActionBar count={picked.length} onClear={() => setPicked([])}>
        <Button variant="ghost">상태 변경</Button>
        <Button variant="ghost" onClick={() => setAsking(true)}><Trash2 />삭제</Button>
      </ActionBar>
      <div className="flex flex-none justify-center pt-space-16"><Pagination label="업무" page={page} total={12} onPageChange={setPage} /></div>

      <Panel open={open !== null} onOpenChange={(next) => { if (!next) setOpen(null); }} size="l" title={open?.name ?? '업무'} footer={<><DialogClose>닫기</DialogClose><Button onClick={() => { setOpen(null); toast('저장했습니다'); }}>저장</Button></>}>
        <Form>
          <FormRow><Dropdown label="상태" options={STATUS} defaultValue={open?.status} key={open?.id} /><DateField label="마감일" defaultValue={open?.due} /></FormRow>
          <TextArea label="설명" optional />
        </Form>
      </Panel>
      <AlertDialog open={asking} onOpenChange={setAsking} title={`업무 ${picked.length}개를 삭제할까요?`} description="삭제한 업무는 되돌릴 수 없습니다." confirmLabel="삭제" danger onConfirm={() => { setPicked([]); toast('삭제했습니다'); }} />
    </Page>
  );
}

const PLAN: GanttRow[] = [{ id: '1', name: '디자인', start: '2026-12-20', end: '2026-12-30', color: 'green' }, { id: '2', name: '개발', start: '2026-12-28', end: '2027-01-08', color: 'sky' }];

/** 대시보드 — 섹션과 카드 격자 */
export function Dashboard() {
  const [plan, setPlan] = useState(PLAN);
  return (
    <Page title="홈">
      <InlineBanner tone="warning">저장 공간이 거의 찼습니다. 관리자에게 늘려 달라고 요청하세요.</InlineBanner>
      <Section title="오늘">
        <CardGrid>
          <Card title="처리량" control={<InlineDropdown label="기간" size="s" options={[{ value: 'week', label: '이번 주' }, { value: 'month', label: '이번 달' }]} defaultValue="week" />} actions={<IconButton label="처리량 설정" variant="ghost"><Settings /></IconButton>}>
            <Chart label="요일별 처리량" summary="목요일에 9건으로 가장 많이 처리했습니다" type="bar" size="s" categories={['월', '화', '수', '목', '금']} series={[{ name: '처리', values: [3, 5, 4, 9, 6] }]} />
          </Card>
          <Card title="상태">
            <Chart label="상태별 업무" summary="완료가 56%로 가장 많습니다" type="donut" size="s" categories={['요청', '진행', '완료']} colors={['sky', 'green', 'purple']} series={[{ name: '업무', values: [4, 3, 9] }]} />
          </Card>
          <Card title="받은 업무" count={TASKS.length}>
            <List label="받은 업무" padding="none">
              {TASKS.slice(0, 4).map((t) => <ListItem key={t.id} title={t.name} href="#업무" meta={<Meta>{[t.due, t.owner]}</Meta>} trailing={<StatusTag color={COLOR[t.status]}>{t.status}</StatusTag>} />)}
            </List>
          </Card>
          <Card title="멘션"><EmptyState icon={<Inbox />} title="멘션이 없습니다">누가 부르면 여기에 보입니다.</EmptyState></Card>
          <Card title="이번 달"><Statistic label="완료한 업무" value="1,284" unit="건" delta={{ value: '12%', direction: 'up', tone: 'good', label: '지난달보다' }} /></Card>
          <Card title="저장 공간"><Statistic label="사용량" value="9.4" unit="GB" meter={{ value: 94 }} description="10GB 중" /></Card>
        </CardGrid>
      </Section>
      <Section title="프로젝트 일정">
        <GanttChart label="프로젝트 일정" rows={plan} columns={[{ key: 'start', header: '시작일', width: 120 }]} onChange={(id, range) => setPlan(plan.map((r) => (r.id === id ? { ...r, ...range } : r)))} />
      </Section>
    </Page>
  );
}

/** 설정 — 폼과, 따로 떼어 둔 없애는 일 */
export function ProjectSettings() {
  const [name, setName] = useState('디자인 시스템');
  const [tried, setTried] = useState(false);
  const [asking, setAsking] = useState(false);
  const error = tried && !name.trim() ? '이름이 비어 있습니다. 한 글자 이상 적어 주세요' : undefined;
  return (
    <Page title="프로젝트 설정" width="post">
      <Form onSubmit={(e) => { e.preventDefault(); setTried(true); if (name.trim()) toast('저장했습니다'); }} footer={<><Button variant="secondary">취소</Button><Button type="submit">저장</Button></>}>
        <TextField label="프로젝트 이름" value={name} onChange={(e) => setName(e.target.value)} maxLength={30} showCount error={error} />
        <TextArea label="설명" optional />
        <FormRow><Dropdown label="관리자" options={PEOPLE} defaultValue="김하늘" /><DateField label="시작일" defaultValue="2026-12-29" required /></FormRow>
        <RadioGroup label="공개 범위" defaultValue="team" help="나중에 바꿀 수 있습니다"><Radio value="team">참여자만</Radio><Radio value="all">회사 모두</Radio></RadioGroup>
        <CheckboxGroup label="알림" defaultValue={['comment']}><Checkbox label="댓글" value="comment" /><Checkbox label="마감" value="due" /></CheckboxGroup>
        <List label="권한" padding="none"><ListItem title="댓글 허용" supporting="참여자가 아닌 사람도 댓글을 단다" toggle={<Toggle label="댓글 허용" />} /></List>
      </Form>
      <Section title="프로젝트 삭제" description="업무와 파일이 모두 사라지고 되돌릴 수 없습니다.">
        <Button variant="secondary" onClick={() => setAsking(true)}><Trash2 />프로젝트 삭제</Button>
      </Section>
      <AlertDialog open={asking} onOpenChange={setAsking} title="프로젝트를 삭제할까요?" description="업무와 파일이 모두 사라지고 되돌릴 수 없습니다." confirmLabel="삭제" danger onConfirm={() => { toast('삭제했습니다'); }} />
    </Page>
  );
}

const EVENTS: CalendarEvent[] = [
  { id: '1', title: '스프린트', start: '2026-12-14', end: '2026-12-23', color: 'blue' }, { id: '2', title: '배포', start: '2026-12-29', color: 'red' },
  { id: '3', title: '주간 회의', start: '2026-12-29', startTime: '10:00', endTime: '11:00', color: 'green' }, { id: '4', title: '송년회', start: '2026-12-30', startTime: '18:00', endTime: '20:00', color: 'orange', status: 'tentative' },
  { id: '5', title: '연말 휴가', start: '2026-12-30', end: '2027-01-02', color: 'pink' },
];

/** 일정 — 화면을 채우는 달력 */
export function Schedule() {
  return <Page title="일정" fill><Calendar label="팀 일정" className="md:min-h-0 md:flex-1" events={EVENTS} defaultDate="2026-12-29" onEventClick={(e) => toast(e.title)} onSlotClick={(date) => toast(`${date}에 일정을 만듭니다`)} actions={<Button><Plus />일정 추가</Button>} /></Page>;
}
