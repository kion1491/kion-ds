'use client';
// 지표 보고서 — 대시보드
// 언제: 기간을 정해 매출 · 방문 같은 숫자의 변화와 까닭을 읽는다
// 짜임: Page → Toolbar(기간) → StatisticGrid → CardGrid columns="2:1"의 Chart → Table
// 바꿀 것: DATA(기간마다의 값), CHANNELS, 내려받기가 하는 일
// 틀: AppShell 안에
import { useState } from 'react';
import { Download } from 'lucide-react';
import {
  Button, Card, CardGrid, Chart, Page, Section, SegmentedControl, Statistic, StatisticGrid, Table, toast, Toolbar, type Column, type Sort,
} from 'kion-ds';

type Channel = { name: string; visits: number; orders: number; sales: number };
const DATA = {
  week: { label: '지난 7일', x: ['23일', '24일', '25일', '26일', '27일', '28일', '29일'], now: [320, 410, 520, 480, 390, 450, 510], before: [300, 350, 420, 430, 400, 380, 410], sales: '3,080', up: '14%', orders: '642', rate: '3.2', refund: '12', kinds: [1417, 739, 554, 370] },
  month: { label: '지난 4주', x: ['첫째 주', '둘째 주', '셋째 주', '넷째 주'], now: [2100, 2480, 2760, 3080], before: [1980, 2050, 2300, 2690], sales: '10,420', up: '16%', orders: '2,310', rate: '3.0', refund: '41', kinds: [4793, 2501, 1876, 1250] },
};
const CHANNELS: Record<'week' | 'month', Channel[]> = {
  week: [  { name: '검색', visits: 8420, orders: 298, sales: 14_300_000 }, { name: '바로 들어옴', visits: 5130, orders: 187, sales: 8_970_000 }, { name: '소식지', visits: 2240, orders: 96, sales: 4_610_000 }, { name: '광고', visits: 4310, orders: 61, sales: 2_920_000 }],
  month: [{ name: '검색', visits: 31_900, orders: 1070, sales: 48_300_000 }, { name: '바로 들어옴', visits: 19_600, orders: 670, sales: 30_200_000 }, { name: '소식지', visits: 8500, orders: 340, sales: 15_600_000 }, { name: '광고', visits: 17_000, orders: 230, sales: 10_100_000 }],
};
const won = (n: number) => `${n.toLocaleString('ko-KR')}원`;

/** 지표 보고서 — 기간을 바꾸면 숫자와 차트가 함께 바뀐다 */
export function SalesReport() {
  const [term, setTerm] = useState<'week' | 'month'>('week');
  const [sort, setSort] = useState<Sort | null>({ key: 'sales', direction: 'desc' });
  const d = DATA[term];
  const rows = [...CHANNELS[term]];
  if (sort) rows.sort((a, b) => (a[sort.key as 'sales'] - b[sort.key as 'sales']) * (sort.direction === 'asc' ? 1 : -1));
  const columns: Column<Channel>[] = [
    { key: 'name', header: '들어온 길' },
    { key: 'visits', header: '방문', width: 120, align: 'right', sortable: true, cell: (c) => c.visits.toLocaleString('ko-KR') },
    { key: 'orders', header: '주문', width: 100, align: 'right', sortable: true, cell: (c) => c.orders.toLocaleString('ko-KR') },
    { key: 'rate', header: '산 비율', width: 100, align: 'right', cell: (c) => `${((c.orders / c.visits) * 100).toFixed(1)}%` },
    { key: 'sales', header: '매출', width: 140, align: 'right', sortable: true, cell: (c) => won(c.sales) },
  ];

  return (
    <Page title="매출 보고서" description="매일 오전 6시에 새로 셉니다" actions={<Button variant="secondary" onClick={() => toast('보고서를 내려받습니다')}><Download />내려받기</Button>}>
      <Toolbar label="기간">
        <SegmentedControl label="기간" value={term} onValueChange={setTerm} options={[{ value: 'week', label: '7일' }, { value: 'month', label: '4주' }]} />
        <span className="text-neutral-3">{d.label} · 바로 앞 기간과 견줌</span>
      </Toolbar>
      <StatisticGrid label={`${d.label} 요약`} lead>
        <Statistic label="매출" value={d.sales} unit="만 원" delta={{ value: d.up, direction: 'up', tone: 'good', label: `앞 기간보다 ${d.up} 늘어남` }} />
        <Statistic label="주문" value={d.orders} unit="건" delta={{ value: '9%', direction: 'up', tone: 'good', label: '앞 기간보다 9% 늘어남' }} />
        <Statistic label="산 비율" value={d.rate} unit="%" info="들어온 사람 가운데 주문한 사람" delta={{ value: '0.2%p', direction: 'down', tone: 'bad', label: '앞 기간보다 0.2%p 줄어듦' }} />
        <Statistic label="환불" value={d.refund} unit="건" delta={{ value: '3건', direction: 'down', tone: 'good', label: '앞 기간보다 3건 줄어듦' }} />
      </StatisticGrid>
      <div className="mt-space-layout-gutter">
        <CardGrid columns="2:1">
          <Card title="매출 변화" level={2}>
            <Chart label="매출 변화" summary={term === 'week' ? '25일에 520만 원으로 가장 많았고, 하루를 빼고 앞 기간보다 높습니다' : '4주 내내 늘어 넷째 주에 3,080만 원이 됐습니다'} type="line" categories={d.x} series={[{ name: '이번', values: d.now }, { name: '앞 기간', values: d.before, dashed: true }]} format={(v) => `${v.toLocaleString('ko-KR')}만 원`} />
          </Card>
          <Card title="상품 갈래" level={2}>
            <Chart label="상품 갈래별 매출" summary="옷이 절반 가까이를 차지합니다" type="donut" categories={['옷', '가방', '신발', '소품']} series={[{ name: '매출', values: d.kinds }]} format={(v) => `${v.toLocaleString('ko-KR')}만 원`} legend="bottom" />
          </Card>
        </CardGrid>
      </div>
      <Section title="들어온 길마다" description={d.label}><Table label="들어온 길마다의 매출" columns={columns} rows={rows} rowKey={(c) => c.name} sort={sort} onSortChange={setSort} /></Section>
    </Page>
  );
}
