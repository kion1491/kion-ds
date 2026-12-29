import { useState } from 'react';
import { FileText, Folder, Pencil, Plus, Reply, SmilePlus } from 'lucide-react';
import { Avatar, Board, Button, Calendar, Card, Chart, Checkbox, ColorBar, DescriptionItem, DescriptionList, Divider, DragHandle, GanttChart, IconButton, InfoTag, LeadingTile, Legend, LinkButton, List, ListGroup, ListItem, Menu, MenuItem, Message, MessageField, MessageList, Meta, NotificationBadge, RowAction, ScrollArea, SegmentedControl, StatusTag, Table, Timetable, toast, Toggle, Tree, TypingIndicator, type GanttScale, type Sort } from 'kion-ds';
import { Box, Ex, type Part } from '../kit';
import { flag, play, select } from '../play';
import { fn, named } from '../jsx';
import { BOOKED, EVENTS, nothing, PLAN, ROOMS, TASKS, TONE, TWO, WEEKS, type Task } from './sample';

const ORG = named('ORG', [{ id: 'd1', label: '디자인팀', count: 3, children: [{ id: 'd2', label: 'UX 파트', children: [{ id: 'p1', label: '김하늘' }, { id: 'p2', label: '이도윤' }] }, { id: 'p3', label: '박서준', message: '이미 참여 중', disabled: true }] }, { id: 'd3', label: '개발팀', count: 1, children: [{ id: 'p4', label: '최지우' }] }, { id: 'd4', label: '새 조직', children: [] }]);
const status = fn('(t) => <StatusTag color={TONE[t.status]}>{t.status}</StatusTag>', (t: Task) => <StatusTag color={TONE[t.status]}>{t.status}</StatusTag>);
const id = fn('(t) => t.id', (t: { id: string }) => t.id);

function Lists() {
  const [alarm, setAlarm] = useState(true);
  const [order, setOrder] = useState(['토큰 정리', '컴포넌트 옮기기', '지침 쓰기', '검사하기']);
  return (
    <>
      <Ex title="메뉴처럼" note="줄이 둥글다 — padding=inset"><Box><List label="프로젝트" padding="inset"><ListItem title="디자인 시스템" current leading={<ColorBar color="blue" />} tag={<InfoTag>현재</InfoTag>} onClick={nothing} trailing={<IconButton label="이름 바꾸기" variant="ghost"><Pencil /></IconButton>} /><ListItem title="홈페이지 개편" leading={<ColorBar color="mint" />} count={4} onClick={nothing} handle={<DragHandle />} action={<Menu trigger={<RowAction />}><MenuItem>나가기</MenuItem></Menu>} /><ListItem title="쓸 수 없는 줄" leading={<Folder />} disabled /></List></Box></Ex>
      <Ex title="알림과 파일" block><List label="알림" outlined divided padding="inset"><ListItem actor="김하늘" title="댓글을 남겼습니다" strong leading={<Avatar size="l" />} supporting="간격이 조금 넓어 보여요. 표 안에서는 8로 줄이는 게 어떨까요?" meta={<Meta>{['디자인 시스템', '업무']}</Meta>} stack={{ top: '10분 전', bottom: <NotificationBadge>2</NotificationBadge> }} onClick={nothing} /><ListItem title="회의록.docx" leading={<LeadingTile><Folder /></LeadingTile>} meta={<Meta>{['1.2MB', '어제']}</Meta>} trailing={<Button variant="secondary">받기</Button>} /></List></Ex>
      <Ex title="끌어서 순서 바꾸기" note="onMove를 주면 손잡이가 붙는다. 손잡이에서 ↑↓ 키로도 옮긴다" block code={'<List label="할 일 순서" outlined divided onMove={(id, index) => move(id, index)}>\n  {order.map((t) => <ListItem key={t} id={t} title={t} />)}\n</List>'}><List label="할 일 순서" outlined divided onMove={(t, to) => { const rest = order.filter((x) => x !== t); setOrder([...rest.slice(0, to), t, ...rest.slice(to)]); }}>{order.map((t) => <ListItem key={t} id={t} title={t} />)}</List></Ex>
      <Ex title="날짜로 묶기" note="List Group — 오른쪽에 그 묶음의 합계" block><List label="내역" outlined><ListGroup title="12월 29일 화요일" end="-23,400원"><ListItem title="점심" supporting="식비" stack={{ top: '-9,000원' }} /><ListItem title="택시" supporting="교통" stack={{ top: '-14,400원' }} /></ListGroup><ListGroup title="12월 28일 월요일" end="+1,200,000원"><ListItem title="정산" supporting="수입" stack={{ top: '+1,200,000원' }} /></ListGroup></List></Ex>
      <Ex title="설정 줄 · 할 일" block><div className="grid gap-space-24 md:grid-cols-2"><List label="설정" padding="none"><ListItem title="데스크톱 알림" supporting="새 댓글이 달리면 알려 준다" toggle={<Toggle label="데스크톱 알림" checked={alarm} onCheckedChange={setAlarm} />} /><ListItem title="메일 알림" toggle={<Toggle label="메일 알림" />} /></List><List label="할 일" padding="inset"><ListItem title="토큰 정리하기" done checkbox={<Checkbox aria-label="토큰 정리하기" defaultChecked />} /><ListItem title="지침 다시 쓰기" checkbox={<Checkbox aria-label="지침 다시 쓰기" />} /></List></div></Ex>
    </>
  );
}
function Tables() {
  const [selected, setSelected] = useState<string[]>(['1']);
  const [sort, setSort] = useState<Sort | null>({ key: 'due', direction: 'asc' });
  const [now, setNow] = useState<string>();
  const rows = sort ? [...TASKS].sort((a, b) => String(a[sort.key as 'due']).localeCompare(String(b[sort.key as 'due']), 'ko', { numeric: true }) * (sort.direction === 'asc' ? 1 : -1)) : TASKS;
  return (
    <>
      <Ex title="고르기 · 정렬 · 펼치기 · 폭 바꾸기" note="머리 칸 경계를 끌면 폭이 바뀐다" block code={'<Table label="업무" rows={rows} rowKey={(t) => t.id} selected={selected} onSelectedChange={setSelected}\n  sort={sort} onSortChange={setSort} resizable childRows={(t) => t.sub} current={now} onRowClick={(t) => setNow(t.id)}\n  columns={[\n    { key: \'name\', header: \'업무명\', sticky: true, sortable: true, width: 280 },\n    { key: \'status\', header: \'상태\', align: \'center\', width: 100, cell: (t) => <StatusTag color={TONE[t.status]}>{t.status}</StatusTag> },\n    { key: \'due\', header: \'마감일\', sortable: true, align: \'center\', width: 140 },\n    { key: \'cost\', header: \'비용\', align: \'right\', cell: (t) => `${t.cost.toLocaleString(\'ko-KR\')}원` },\n  ]} />'}>
        <Table label="업무" rows={rows} rowKey={(t) => t.id} selected={selected} onSelectedChange={setSelected} sort={sort} onSortChange={setSort} resizable childRows={(t) => t.sub} defaultExpanded={['2']} current={now} onRowClick={(t) => setNow(t.id)} rowState={(t) => (t.status === '완료' ? 'done' : undefined)}
          columns={[{ key: 'name', header: '업무명', sticky: true, sortable: true, width: 280, actions: () => <><IconButton label="이름 바꾸기" variant="ghost"><Pencil /></IconButton><IconButton label="하위 업무 추가" variant="ghost"><Plus /></IconButton></> }, { key: 'status', header: '상태', align: 'center', width: 100, cell: (t) => <StatusTag color={TONE[t.status]}>{t.status}</StatusTag> }, { key: 'owner', header: '담당자', width: 120 }, { key: 'due', header: '마감일', sortable: true, align: 'center', width: 140 }, { key: 'cost', header: '비용', align: 'right', sortable: true, cell: (t) => `${t.cost.toLocaleString('ko-KR')}원` }]} />
      </Ex>
      <Ex title="묶음" block><Table label="상태별 업무" rowKey={id} groups={(['진행', '요청'] as const).map((s) => ({ key: s, label: s, rows: TASKS.filter((t) => t.status === s) }))} columns={[{ key: 'name', header: '업무명' }, { key: 'owner', header: '담당자', width: 120 }, { key: 'due', header: '마감일', width: 140 }]} /></Ex>
    </>
  );
}
function Trees() {
  const [node, setNode] = useState<string | null>('d2');
  const [checked, setChecked] = useState<string[]>(['p1']);
  return <><Ex title="하나 고르기"><Box><Tree label="조직도" nodes={ORG} selected={node} onSelect={setNode} defaultExpanded={['d1', 'd2']} menu={() => <MenuItem>이름 바꾸기</MenuItem>} /></Box></Ex><Ex title="여럿 고르기"><Box><Tree label="초대할 사람" nodes={ORG} checked={checked} onCheckedChange={setChecked} defaultExpanded={['d1', 'd2', 'd4']} /></Box></Ex></>;
}
function Gantts() {
  const [plan, setPlan] = useState(PLAN);
  const [scale, setScale] = useState<GanttScale>('day');
  return <Ex title="끌어서 옮기고 늘리기" note="막대에 포커스하고 화살표 키로도 된다" block code={'<SegmentedControl label="단위" value={scale} onValueChange={setScale} options={…} />\n<GanttChart label="프로젝트 일정" rows={plan} scale={scale} onChange={(id, range) => save(id, range)}\n  columns={[{ key: \'start\', header: \'시작일\', width: 120 }]} />'}><div className="mb-space-16"><SegmentedControl label="단위" value={scale} onValueChange={setScale} options={[{ value: 'day', label: '일' }, { value: 'week', label: '주' }, { value: 'month', label: '월' }, { value: 'quarter', label: '분기' }]} /></div><GanttChart label="프로젝트 일정" rows={plan} scale={scale} columns={[{ key: 'start', header: '시작일', width: 120 }]} onChange={(row, r) => setPlan(plan.map((g) => ({ ...g, children: g.children?.map((c) => (c.id === row ? { ...c, ...r } : c)) })))} /></Ex>;
}
type Deal = { id: string; title: string; owner: string; step: string; tag?: string };
const DEALS: Deal[] = named('cards', [{ id: 'k1', title: '검색 결과가 비었을 때 화면', owner: '김하늘', step: 'todo', tag: '디자인' }, { id: 'k2', title: '알림 설정 옮기기', owner: '이도윤', step: 'todo' }, { id: 'k3', title: '표에서 여럿 고르기', owner: '박서준', step: 'doing', tag: '개발' }, { id: 'k4', title: '지침 다듬기', owner: '최지우', step: 'doing' }, { id: 'k5', title: '색 정리', owner: '김하늘', step: 'done', tag: '디자인' }]);
const COLUMNS = named('COLUMNS', [{ id: 'todo', title: '할 일', color: 'sky' as const }, { id: 'doing', title: '하는 중', color: 'green' as const }, { id: 'review', title: '검토', color: 'orange' as const }, { id: 'done', title: '끝', color: 'purple' as const }]);
const card = fn('(c) => ({ title: c.title, children: <Meta>{[c.owner]}</Meta>, onClick: () => open(c) })', (c: Deal) => ({ title: c.title, children: <div className="flex items-center justify-between gap-space-8"><Meta>{[c.owner]}</Meta>{c.tag && <InfoTag>{c.tag}</InfoTag>}</div>, onClick: () => toast(c.title) }));
const step = fn('(c) => c.step', (c: Deal) => c.step);
function Kanban() {
  const [items, setItems] = useState(DEALS);
  const move = (key: string, column: string, index: number) => {
    const it = items.find((x) => x.id === key)!; const rest = items.filter((x) => x.id !== key); const there = rest.filter((x) => x.step === column);
    const at = index < there.length ? rest.indexOf(there[index]) : rest.length;
    setItems([...rest.slice(0, at), { ...it, step: column }, ...rest.slice(at)]);
  };
  return <Ex title="끌어 옮기기" note="카드를 잡고 끈다. 터치에서는 길게 누른다. 카드의 메뉴로도 옮긴다" block code={'<Board label="할 일" columns={COLUMNS} items={items} itemKey={(c) => c.id} itemColumn={(c) => c.step}\n  card={(c) => ({ title: c.title, children: <Meta>{[c.owner]}</Meta>, onClick: () => open(c) })}\n  onMove={(id, column, index) => move(id, column, index)} />'}><Board label="할 일" columns={COLUMNS} items={items} itemKey={id} itemColumn={step} card={card} onMove={move} menu={() => <MenuItem>이름 바꾸기</MenuItem>} /></Ex>;
}
function Rooms() {
  const [events, setEvents] = useState(BOOKED);
  return <Ex title="빈 칸 눌러 잡기" note="좁은 자리에서는 시간이 위에서 아래로 흐른다" block code={'<Timetable label="12월 29일 회의실" rows={ROOMS} events={events} date="2026-12-29"\n  onSlotClick={({ rowId, start, end }) => book(rowId, start, end)} onEventClick={open} />'}><Legend className="mb-space-12" items={[{ label: '내 예약', color: 'blue' }, { label: '다른 예약', color: 'gray' }]} /><Timetable label="12월 29일 회의실" rows={ROOMS} events={events.map((e) => ({ ...e, color: e.mine ? 'blue' : 'gray' }))} isSlotDisabled={({ start }) => start < '10:00'} onSlotClick={({ rowId, start, end }) => { setEvents([...events, { id: `n${events.length}`, rowId, title: '새 예약', start, end, mine: true }]); toast(`${start}에 잡았습니다`); }} onEventClick={(e) => toast(e.title)} /></Ex>;
}
function Talk() {
  const [log, setLog] = useState<{ text: string; time: string }[]>([]);
  const [liked, setLiked] = useState(true);
  const tools = <><IconButton label="답글" variant="ghost" size="xs"><Reply /></IconButton><IconButton label="반응" variant="ghost" size="xs"><SmilePlus /></IconButton></>;
  return (
    <Ex title="대화" note="맨 아래를 보고 있으면 새 글을 따라 내려간다" block code={'<Page title="디자인팀" bottom={<MessageField label="메시지" onSend={send} />}>\n  <MessageList label="디자인팀 대화">\n    <Divider label="12월 29일 화요일" />\n    <Message author="이도윤" time="오전 9:12" avatar={<Avatar />}>간격을 줄여 봤어요</Message>\n    <Message author="나" time="오전 9:15" mine reply={{ author: \'이도윤\', text: \'간격을 줄여 봤어요\' }}>훨씬 낫네요</Message>\n    <TypingIndicator name="이도윤" />\n  </MessageList>\n</Page>'}>
      <ScrollArea label="대화" className="mb-space-12 talk">
        <MessageList label="디자인팀 대화">
          <Divider label="12월 29일 화요일" />
          <Message author="이도윤" time="오전 9:12" avatar={<Avatar />} actions={tools}>표 안쪽 간격을 줄여 봤어요</Message>
          <Message author="이도윤" time="오전 9:12" avatar={<Avatar />} continued actions={tools} reactions={[{ emoji: '👍', count: liked ? 3 : 2, mine: liked }, { emoji: '🎉', count: 1 }]} onReact={() => setLiked(!liked)}>어떤가요?</Message>
          <Message author="나" time="오전 9:15" mine status="안 읽음 1" reply={{ author: '이도윤', text: '표 안쪽 간격을 줄여 봤어요' }} actions={tools}>훨씬 낫네요. 이대로 가요</Message>
          {log.map((m, i) => <Message key={i} author="나" time={m.time} mine continued={i > 0}>{m.text}</Message>)}
          <TypingIndicator name="이도윤" avatar={<Avatar />} />
        </MessageList>
      </ScrollArea>
      <MessageField label="메시지" onSend={(t) => setLog([...log, { text: t, time: '오전 9:20' }])} />
    </Ex>
  );
}
const chart = (type: 'bar' | 'line' | 'area' | 'horizontal-bar' | 'donut' | 'pie' | 'radar') => (type === 'donut' || type === 'pie' ? { categories: ['요청', '진행', '피드백', '완료', '보류'], colors: ['sky', 'green', 'orange', 'purple', 'gray'] as const, series: named('BY_STATUS', [{ name: '업무', values: [180, 320, 140, 494, 100] }]) } : { categories: WEEKS, series: TWO });

export const DATA: Record<string, Part> = {
  list: {
    small: true,
    play: play({ padding: select(['container', 'inset', 'none'], 'inset'), outlined: flag(), divided: flag(), leading: flag(true, '앞 그림'), supporting: flag(false, '아래 글'), trailing: flag(false, '뒤 버튼') }, ({ leading, supporting, trailing, ...v }) => <List label="프로젝트" {...v}>{(['디자인 시스템', '홈페이지 개편', '고객 조사'] as const).map((t, i) => <ListItem key={t} title={t} current={i === 0} count={i === 1 ? 4 : undefined} onClick={nothing} leading={leading ? <ColorBar color={(['blue', 'mint', 'orange'] as const)[i]} /> : undefined} supporting={supporting ? '마지막으로 고친 날 12월 28일' : undefined} trailing={trailing ? <IconButton label={`${t} 이름 바꾸기`} variant="ghost"><Pencil /></IconButton> : undefined} />)}</List>, { wide: true }),
    Examples: () => <Lists />,
  },
  table: {
    small: true,
    play: play({ select: flag(true, '여럿 고르기'), sort: flag(true, '정렬'), resizable: flag(), narrow: select(['list', 'scroll'], 'list'), empty: flag(false, '비었을 때') }, ({ select: pick, sort, resizable, narrow, empty }) => <Table label="업무" rows={empty ? [] : TASKS} rowKey={id} narrow={narrow} resizable={resizable} selected={pick ? ['1'] : undefined} onSelectedChange={pick ? nothing : undefined} sort={sort ? { key: 'due', direction: 'asc' } : undefined} onSortChange={sort ? nothing : undefined} columns={[{ key: 'name', header: '업무명', width: 220 }, { key: 'status', header: '상태', width: 100, cell: status }, { key: 'owner', header: '담당자', width: 120 }, { key: 'due', header: '마감일', sortable: sort || undefined, width: 140 }]} />, { wide: true, single: true }),
    Examples: () => <Tables />,
  },
  tree: {
    play: play({ mode: select(['고르기 하나', '여럿 고르기'], '고르기 하나', '방식'), menu: flag(false, '줄마다 메뉴') }, ({ mode, menu }) => <Box>{mode === '여럿 고르기' ? <Tree key="m" label="초대할 사람" nodes={ORG} checked={['p1']} onCheckedChange={nothing} defaultExpanded={['d1', 'd2']} /> : <Tree key="s" label="조직도" nodes={ORG} selected="d2" onSelect={nothing} defaultExpanded={['d1', 'd2']} menu={menu ? () => <MenuItem>이름 바꾸기</MenuItem> : undefined} />}</Box>, { single: true }),
    Examples: () => <Trees />,
  },
  board: {
    small: true,
    play: play({ columns: select([2, 3, 4], 3, '열 수'), move: flag(true, '끌어 옮기기') }, ({ columns, move }) => <Board label="할 일" columns={COLUMNS.slice(0, columns)} items={DEALS} itemKey={id} itemColumn={step} card={card} onMove={move ? nothing : undefined} />, { wide: true, single: true }),
    Examples: () => <Kanban />,
  },
  calendar: {
    small: true,
    play: play({ defaultView: select(['month', 'week', 'day'], 'month'), actions: flag(true, '만들기 버튼') }, ({ defaultView, actions }) => <Calendar key={defaultView} label="팀 일정" events={EVENTS} defaultDate="2026-12-29" defaultView={defaultView} actions={actions ? <Button><Plus />일정 추가</Button> : undefined} onEventClick={nothing} />, { wide: true, single: true }),
    Examples: () => <Ex title="월 · 주 · 일" note="일정을 누르거나 빈 칸을 누른다" block><Calendar label="팀 일정" events={EVENTS} defaultDate="2026-12-29" onEventClick={(e) => toast(e.title)} onSlotClick={(d, t) => toast(`${d} ${t ?? ''}에 만들기`)} actions={<Button><Plus />일정 추가</Button>} /></Ex>,
  },
  timetable: {
    small: true,
    play: play({ step: select([15, 30, 60], 30), from: select(['08:00', '09:00', '10:00'], '09:00'), to: select(['16:00', '18:00', '20:00'], '18:00'), slots: flag(true, '빈 칸 누르기') }, ({ slots, ...v }) => <Timetable label="12월 29일 회의실" rows={ROOMS} events={BOOKED} {...v} onSlotClick={slots ? nothing : undefined} />, { wide: true, single: true }),
    Examples: () => <Rooms />,
  },
  'gantt-chart': {
    small: true,
    play: play({ scale: select(['day', 'week', 'month', 'quarter'], 'day'), column: flag(false, '시작일 열'), move: flag(true, '끌어 옮기기') }, ({ scale, column, move }) => <GanttChart label="프로젝트 일정" rows={PLAN} scale={scale} columns={column ? [{ key: 'start', header: '시작일', width: 120 }] : undefined} onChange={move ? nothing : undefined} />, { wide: true, single: true }),
    Examples: () => <Gantts />,
  },
  chart: {
    small: true,
    play: play({ type: select(['bar', 'horizontal-bar', 'line', 'area', 'donut', 'pie', 'radar'], 'bar'), size: select(['s', 'm', 'l'], 's'), stacked: flag(), legend: select(['bottom', 'right'], 'bottom'), reference: flag(false, '기준선') }, ({ type, reference, ...v }) => { const { colors, ...rest } = chart(type) as { colors?: ('sky' | 'green')[]; categories: string[]; series: typeof TWO }; return <Chart label="주별 업무" summary="5주에 75건으로 가장 많이 처리했습니다" type={type} {...v} colors={colors} {...rest} reference={reference ? { value: 60, label: '목표 60' } : undefined} />; }, { wide: true }),
    Examples: () => (
      <>
        <Ex title="막대" block><div className="grid gap-space-16 md:grid-cols-2"><Card title="묶은 막대"><Chart label="주별 업무" summary="5주에 75건으로 가장 많이 처리했습니다" type="bar" categories={WEEKS} series={TWO} size="s" reference={{ value: 60, label: '목표 60' }} /></Card><Card title="쌓은 막대"><Chart label="주별 업무 합계" summary="4주에 합계가 가장 많습니다" type="bar" stacked categories={WEEKS} series={TWO} size="s" /></Card><Card title="가로 막대"><Chart label="팀별 업무" summary="디자인팀이 가장 많습니다" type="horizontal-bar" categories={['디자인팀', '플랫폼 개발팀', '경영지원팀', '영업팀']} series={[{ name: '업무', values: [84, 62, 31, 47] }]} size="s" /></Card><Card title="갈리는 막대"><Chart label="늘고 준 회원" summary="3주에 순증이 가장 큽니다" type="bar" stacked categories={WEEKS} series={[{ name: '가입', values: [30, 42, 51, 38, 44] }, { name: '탈퇴', values: [-12, -18, -9, -20, -15] }]} size="s" /></Card></div></Ex>
        <Ex title="선과 면" block><div className="grid gap-space-16 md:grid-cols-2"><Card title="선"><Chart label="방문자" summary="12월에 방문자가 가장 많습니다" type="line" categories={['7월', '8월', '9월', '10월', '11월', '12월']} series={[{ name: '올해', values: [12000, 18000, 16500, 24000, 28000, 36000] }, { name: '작년', values: [9000, 11000, null, 15000, 17000, 21000], dashed: true, color: 'gray' }]} size="s" /></Card><Card title="면"><Chart label="누적 완료" summary="완료한 업무가 꾸준히 늘었습니다" type="area" stacked categories={WEEKS} series={TWO} size="s" /></Card></div></Ex>
        <Ex title="도넛과 레이더" block><div className="grid gap-space-16 md:grid-cols-2"><Card title="도넛"><Chart label="상태별 업무" summary="완료가 40%로 가장 많습니다" type="donut" categories={['요청', '진행', '피드백', '완료', '보류']} colors={['sky', 'green', 'orange', 'purple', 'gray']} series={[{ name: '업무', values: [180, 320, 140, 494, 100] }]} size="s" /></Card><Card title="레이더"><Chart label="역량" summary="협업이 가장 높습니다" type="radar" categories={['협업', '속도', '품질', '문서', '소통']} series={[{ name: '올해', values: [90, 70, 80, 60, 75] }, { name: '작년', values: [70, 65, 60, 55, 60] }]} size="s" /></Card></div></Ex>
      </>
    ),
  },
  legend: {
    play: play({ count: select([2, 3, 4], 3, '색 수') }, ({ count }) => <Legend items={[{ label: '내 예약', color: 'brand' as const }, { label: '다른 예약', color: 'gray' as const }, { label: '점검', color: 'orange' as const }, { label: '휴무', color: 'red' as const }].slice(0, count)} />, { single: true }),
    Examples: () => <Ex title="달력 위에"><Legend items={[{ label: '회의', color: 'green' }, { label: '마감', color: 'red' }, { label: '휴가', color: 'pink' }]} /></Ex>,
  },
  'description-list': {
    small: true,
    play: play({ align: select(['start', 'between', 'stack'], 'start'), columns: select([1, 2, 3], 1), divided: flag() }, (v) => <DescriptionList {...v}><DescriptionItem label="담당자">김하늘</DescriptionItem><DescriptionItem label="마감일">2026-12-31</DescriptionItem><DescriptionItem label="상태"><StatusTag color="green">진행</StatusTag></DescriptionItem></DescriptionList>, { wide: true }),
    Examples: () => <><Ex title="주문 금액" note="양 끝으로 벌리고 합계를 굵게"><Box><DescriptionList align="between"><DescriptionItem label="상품 2개">48,000원</DescriptionItem><DescriptionItem label="배송비">3,000원</DescriptionItem><DescriptionItem label="할인" tone="danger">-5,000원</DescriptionItem></DescriptionList><Divider className="my-space-12" /><DescriptionList align="between"><DescriptionItem label="결제 금액" strong>46,000원</DescriptionItem></DescriptionList></Box></Ex><Ex title="상세 정보" note="위아래로 쌓아 세 칸" block><DescriptionList align="stack" columns={3}><DescriptionItem label="회사">가나다상사</DescriptionItem><DescriptionItem label="담당자">이도윤</DescriptionItem><DescriptionItem label="계약 기간">2026-01-01 ~ 2026-12-31</DescriptionItem><DescriptionItem label="홈페이지"><LinkButton>example.com</LinkButton></DescriptionItem><DescriptionItem label="청구">매달 1일</DescriptionItem><DescriptionItem label="비고">—</DescriptionItem></DescriptionList></Ex></>,
  },
  message: {
    small: true,
    play: play({ mine: flag(false), continued: flag(), reply: flag(false, '답글'), reactions: flag(true, '반응'), status: flag(false, '상태') }, ({ reply, reactions, status: read, ...v }) => <Message author="이도윤" time="오전 9:12" avatar={<Avatar />} {...v} reply={reply ? { author: '김하늘', text: '표 간격이 넓어 보여요' } : undefined} reactions={reactions ? [{ emoji: '👍', count: 3, mine: true }] : undefined} status={read ? '안 읽음 2' : undefined}>간격을 줄여 봤어요. 어떤가요?</Message>, { wide: true }),
    Examples: () => <><Talk /><Ex title="파일이 붙은 글" block><MessageList label="파일"><Message author="이도윤" time="오전 9:30" avatar={<Avatar />} attachments={<Box><Card title="회의록.docx" size="s" icon={<FileText />} onClick={nothing}><Meta>{['1.2MB', '어제']}</Meta></Card></Box>}>정리해 두었어요</Message></MessageList></Ex></>,
  },
};
