'use client';
// 대시보드 — 대시보드
// 언제: 여러 지표와 목록을 위젯으로 한눈에 본다
// 짜임: Page → Section → CardGrid → Card
// 바꿀 것: 카드의 내용, PLAN
// 틀: AppShell 안에
import { useState } from 'react';
import { Inbox, Settings } from 'lucide-react';
import {
  Card, CardGrid, Chart, EmptyState, GanttChart, IconButton, InlineBanner, InlineDropdown, List, ListItem, Meta, Page, Section, Statistic, StatusTag,
  type GanttRow,
} from 'kion-ds';

type Task = { id: string; name: string; status: '요청' | '진행' | '완료'; owner: string; due: string };
const COLOR = { 요청: 'sky', 진행: 'green', 완료: 'purple' } as const;
const NAMES = ['로그인 화면 문구 다듬기', '결제 실패 알림 추가하기', '모바일 메뉴 정리', '접근성 점검', '가격표 고치기', '온보딩 메일', '빈 화면 그림', '검색 속도', '권한 표', '도움말'];
const TASKS: Task[] = NAMES.map((name, i) => ({ id: String(i), name, status: (['요청', '진행', '완료'] as const)[i % 3], owner: ['김하늘', '이도윤', '박서준'][i % 3], due: `2026-12-${20 + i}` }));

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
