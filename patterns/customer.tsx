'use client';
// 거래처 상세 — 상세
// 언제: 고객 · 거래처 · 직원 한 곳의 요약과 지난 일을 갈래마다 본다
// 짜임: Page(breadcrumb) → StatisticGrid → Tabs → 활동 List · 거래 Table · 정보 DescriptionList
// 바꿀 것: 이름과 숫자, ACTS · DEALS, 탭의 갈래
// 틀: AppShell 안에
import { Mail, Pencil, Phone, Plus, Signature } from 'lucide-react';
import {
  Breadcrumb, Button, DescriptionItem, DescriptionList, LeadingTile, List, ListGroup, ListItem, Page, Statistic, StatisticGrid, StatusTag, Tab, Table,
  TabList, TabPanel, Tabs, toast, UserProfile,
} from 'kion-ds';

type Deal = { id: string; name: string; step: '제안' | '계약' | '완료'; price: number; date: string };
const COLOR = { 제안: 'sky', 계약: 'green', 완료: 'purple' } as const;
const DEALS: Deal[] = [
  { id: 'd1', name: '2027년 이용권 80명', step: '제안', price: 9_504_000, date: '2027-01-10' }, { id: 'd2', name: '교육 두 번', step: '계약', price: 1_800_000, date: '2026-12-18' }, { id: 'd3', name: '2026년 이용권 60명', step: '완료', price: 7_128_000, date: '2026-01-05' },
];
const ACTS = [
  { day: '오늘', items: [{ icon: <Phone />, title: '전화 12분', note: '사람을 20명 더 늘리고 싶어 한다. 견적을 다시 보내기로 함', time: '오전 9:20' }] },
  { day: '2026-12-18 (금)', items: [{ icon: <Signature />, title: '교육 계약서 서명', note: '1월 둘째 주에 두 번', time: '오후 4:05' }, { icon: <Mail />, title: '메일 보냄', note: '교육 일정과 준비할 것', time: '오전 11:30' }] },
];

/** 거래처 상세 — 요약 숫자는 늘 보이고 나머지는 탭으로 나눈다 */
export function CustomerDetail() {
  return (
    <Page
      title="한빛 상사" description="도매 · 서울 · 직원 80명" breadcrumb={<Breadcrumb items={[{ label: '거래처', href: '#customers' }]} />}
      actions={<><Button variant="secondary"><Pencil />정보 고치기</Button><Button onClick={() => toast('기록 창을 엽니다')}><Plus />기록 남기기</Button></>}
    >
      <StatisticGrid label="거래 요약">
        <Statistic label="지금까지 거래" value="1,843" unit="만 원" /><Statistic label="쓰는 사람" value={60} unit="명" delta={{ value: '8명', direction: 'up', tone: 'good', label: '지난해보다 8명 늘어남' }} /><Statistic label="다음 갱신" value={7} unit="일 뒤" description="2027-01-05" />
      </StatisticGrid>
      <Tabs defaultValue="act" className="mt-space-24">
        <TabList label="거래처 정보"><Tab value="act">활동</Tab><Tab value="deal" count={DEALS.length}>거래</Tab><Tab value="info">정보</Tab></TabList>
        <TabPanel value="act">
          <List label="활동" padding="none">{ACTS.map((g) => <ListGroup key={g.day} title={g.day}>{g.items.map((a) => <ListItem key={a.title} leading={<LeadingTile>{a.icon}</LeadingTile>} title={a.title} supporting={a.note} stack={{ top: a.time }} />)}</ListGroup>)}</List>
        </TabPanel>
        <TabPanel value="deal">
          <Table
            label="거래" rows={DEALS} rowKey={(d) => d.id} onRowClick={(d) => toast(`${d.name}을 열었습니다`)}
            columns={[
              { key: 'name', header: '거래' }, { key: 'step', header: '단계', width: 110, align: 'center', cell: (d) => <StatusTag color={COLOR[d.step]}>{d.step}</StatusTag> },
              { key: 'date', header: '날짜', width: 140, align: 'center' }, { key: 'price', header: '금액', width: 140, align: 'right', cell: (d) => `${d.price.toLocaleString('ko-KR')}원` },
            ]}
          />
        </TabPanel>
        <TabPanel value="info">
          <DescriptionList columns={2} divided>
            <DescriptionItem label="담당자"><UserProfile name="박서준" size="xs" /></DescriptionItem><DescriptionItem label="연락하는 사람">윤서아 과장</DescriptionItem><DescriptionItem label="전화">02-0000-0000</DescriptionItem>
            <DescriptionItem label="메일">contact@example.com</DescriptionItem><DescriptionItem label="주소">서울시 중구 세종대로 110</DescriptionItem><DescriptionItem label="사업자 번호">—</DescriptionItem>
          </DescriptionList>
        </TabPanel>
      </Tabs>
    </Page>
  );
}
