'use client';
// 목록 · 표 — 목록 · 찾기
// 언제: 여러 항목을 같은 칸으로 견주고, 걸러서 찾고, 여럿을 골라 한꺼번에 다룬다
// 짜임: Page fill → Toolbar → Table → ActionBar → Pagination, 줄을 누르면 Panel
// 바꿀 것: Task와 TASKS, 열(columns), 저장 · 삭제가 하는 일
// 틀: AppShell 안에
import { useState } from 'react';
import { Inbox, Pencil, Plus, Trash2 } from 'lucide-react';
import {
  ActionBar, AlertDialog, Button, DateField, DateRangeField, DialogClose, Dropdown, EmptyState, Form, FormRow, IconButton, Page, Pagination, Panel,
  SearchField, StatusTag, Tab, Table, TabList, Tabs, TextArea, toast, Toolbar, UserProfile, type Column, type Sort,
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
