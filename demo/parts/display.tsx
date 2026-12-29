import { useState } from 'react';
import { Bell, CalendarDays, Check, Inbox, Settings, TriangleAlert } from 'lucide-react';
import { Accordion, Avatar, AvatarGroup, Breadcrumb, Button, Card, CardGrid, Checkbox, ColorBar, COLORS, Count, Divider, Dot, EmptyState, IconButton, InfoTag, InlineBanner, LinkButton, List, ListItem, Menu, MenuItem, Meta, Meter, MeterBar, NotificationBadge, Pagination, Priority, ProgressBar, Skeleton, Spinner, Statistic, StatisticGrid, StatusChip, StatusTag, Steps, Tab, TabList, TabPanel, Tabs, UserProfile } from 'kion-ds';
import { Box, Ex, type Part } from '../kit';
import { flag, num, play, select, text } from '../play';
import { NAMES, nothing, STATUS } from './sample';

const ORDER = [{ title: '주문', description: '12월 27일' }, { title: '준비', description: '12월 28일' }, { title: '배송', description: '오늘 도착' }, { title: '완료' }];

function Plans() {
  return <Ex title="추천" note="highlight — 여럿 가운데 하나를 권할 때. 한 묶음에 하나" block><CardGrid columns={3}>{([['기본', '0원', undefined], ['팀', '9,900원', '추천'], ['회사', '문의', undefined]] as const).map(([t, price, h]) => <Card key={t} title={t} highlight={h}><div className="flex flex-col gap-space-16"><p className="text-heading-2-bold">{price}</p><ul className="flex flex-col gap-space-8 text-neutral-2">{['사람 수 제한 없음', '파일 100GB'].map((x) => <li key={x} className="flex items-center gap-space-6"><Check className="size-space-16 text-brand-1" />{x}</li>)}</ul><Button variant={h ? 'primary' : 'secondary'}>고르기</Button></div></Card>)}</CardGrid></Ex>;
}
function Flow() {
  const [now, setNow] = useState(1);
  return <Ex title="앞뒤로 옮기기" block><div className="flex flex-col gap-space-24"><Steps label="가입 단계" steps={[{ title: '계정' }, { title: '회사' }, { title: '초대' }]} current={now} /><div className="flex gap-space-8"><Button variant="secondary" disabled={now === 0} onClick={() => setNow(now - 1)}>이전</Button><Button disabled={now === 2} onClick={() => setNow(now + 1)}>다음</Button></div></div></Ex>;
}
function Pages() {
  const [page, setPage] = useState(6);
  return <Ex title="스무 쪽" note="옮겨도 폭이 바뀌지 않는다"><Pagination label="업무 목록" page={page} total={20} onPageChange={setPage} /></Ex>;
}
const Lines = () => <div className="flex mock-w flex-col gap-space-8 text-caption-regular"><span>위 내용</span><Divider /><span>아래 내용</span></div>;

export const DISPLAY: Record<string, Part> = {
  card: {
    play: play({ size: select(['s', 'm'], 'm'), title: text('받은 업무', 'title'), icon: flag(true, '아이콘'), count: flag(true, '개수'), highlight: flag(false, '추천(highlight)'), current: flag(), disabled: flag(), press: flag(false, '누르는 카드') }, ({ icon, count, highlight, press, ...v }) => <Card {...v} icon={icon ? <Inbox /> : undefined} count={count ? 12 : undefined} highlight={highlight ? '추천' : undefined} onClick={press ? nothing : undefined} className="w-popover-s max-w-full"><p className="text-neutral-2">나에게 맡겨진 일을 모아 보여 줍니다.</p></Card>),
    Examples: () => (
      <>
        <Ex title="위젯 · 작은 카드 · 지금 보는 것" block><div className="grid gap-space-16 md:grid-cols-3"><Card title="받은 업무" icon={<Inbox />} count={12} actions={<IconButton label="설정" variant="ghost"><Settings /></IconButton>}><p className="text-neutral-2">위젯 카드의 본문입니다.</p></Card><Card title="디자인 시스템" size="s" onClick={nothing} checkbox={<Checkbox aria-label="디자인 시스템 선택" />}><Meta>{['참여자 8명', '어제 고침']}</Meta></Card><Card title="지금 보는 카드" size="s" current onClick={nothing}><Meta>선택된 모양</Meta></Card></div></Ex>
        <Plans />
      </>
    ),
  },
  statistic: {
    play: play({ size: select(['m', 'l'], 'm'), value: text('1,284', 'value'), unit: text('건', 'unit'), delta: select(['up', 'down', '없음'], 'up', '변화'), tone: select(['good', 'bad', 'neutral'], 'good', '변화의 뜻'), info: flag(false, '세는 법') }, ({ delta, tone, info, ...v }) => <Statistic label="완료한 업무" {...v} delta={delta === '없음' ? undefined : { value: '12%', direction: delta, tone, label: '지난주보다 12% 달라짐' }} info={info ? '이번 주에 끝난 업무' : undefined} />),
    Examples: () => (
      <>
        <Ex title="여럿을 한 상자로" note="Statistic Grid — lead를 주면 첫 숫자가 크다" block><StatisticGrid label="이번 달" lead><Statistic label="매출" value="1,284" unit="만원" delta={{ value: '12%', direction: 'up', tone: 'good', label: '지난달보다 12% 늘어남' }} /><Statistic label="주문" value={342} unit="건" /><Statistic label="취소" value={7} unit="건" delta={{ value: '3건', direction: 'up', tone: 'bad', label: '지난달보다 3건 늘어남' }} /></StatisticGrid></Ex>
        <Ex title="카드 안에" block><div className="grid gap-space-16 md:grid-cols-3"><Card title="이번 주" size="s"><Statistic label="처리한 업무" value={128} unit="건" delta={{ value: '12%', direction: 'up', tone: 'good', label: '지난주보다' }} /></Card><Card title="지연" size="s"><Statistic label="기한이 지난 업무" value={7} unit="건" delta={{ value: '3건', direction: 'up', tone: 'bad', label: '지난주보다' }} info="마감일이 지났는데 끝나지 않은 업무" /></Card><Card title="저장 공간" size="s"><Statistic label="사용량" value="6.4" unit="GB" meter={{ value: 64 }} description="10GB 중" /></Card></div></Ex>
      </>
    ),
  },
  meter: {
    small: true,
    play: play({ value: num(64, 0, 100, 'value', 4), color: select(['brand', ...COLORS], 'brand'), size: select(['s', 'm'], 'm'), showPercent: flag(true), dot: flag(), inline: flag() }, (v) => <Meter label="진행률" {...v} />, { wide: true }),
    Examples: () => <Ex title="Meter와 Meter Bar"><Box><div className="flex flex-col gap-space-16"><Meter label="진행률" value={64} showPercent /><Meter label="완료" value={12} max={20} valueText="12건" color="purple" dot /><MeterBar value={30} aria-label="저장 공간" size="s" color="brand" /></div></Box></Ex>,
  },
  steps: {
    small: true,
    play: play({ current: num(2, 0, 4, 'current'), vertical: flag(), error: flag() }, (v) => <Steps label="배송 단계" steps={ORDER} {...v} />, { wide: true }),
    Examples: () => <><Ex title="배송" block><Steps label="배송 단계" steps={ORDER} current={2} /></Ex><Ex title="세로" note="설명이 길거나 자리가 좁을 때"><Steps label="승인 단계" vertical current={1} error steps={[{ title: '신청', description: '김하늘 · 12월 27일' }, { title: '팀장 승인', description: '반려됨 — 증빙이 빠졌습니다' }, { title: '재무 확인' }]} /></Ex><Flow /></>,
  },
  avatar: {
    play: play({ size: select(['xs', 's', 'm', 'l', 'xl'], 'l'), presence: select(['없음', 'online', 'away', 'busy', 'offline'], 'online'), project: flag(false, '프로젝트') }, ({ size, presence, project }) => <Avatar name={project ? '디자인 시스템' : '김하늘'} size={size} project={project ? 'blue' : undefined} presence={presence === '없음' || project ? undefined : presence} />),
    Examples: () => <><Ex title="크기">{(['xs', 's', 'm', 'l', 'xl'] as const).map((s) => <Avatar key={s} size={s} name="김하늘" />)}</Ex><Ex title="접속 상태"><Avatar name="김하늘" presence="online" /><Avatar name="이도윤" presence="away" /><Avatar name="박서준" presence="busy" /><Avatar name="최지우" presence="offline" /></Ex><Ex title="프로젝트">{COLORS.map((c) => <Avatar key={c} project={c} name={`프로젝트 ${c}`} />)}</Ex><Ex title="Avatar Group" note="넘치면 +수로 접는다"><AvatarGroup people={NAMES.map((name) => ({ name }))} /></Ex></>,
  },
  'user-profile': {
    play: play({ size: select(['xs', 's', 'm', 'l', 'xl'], 'm'), title: text('팀장', 'title'), sub: text('디자인팀', 'sub'), time: flag(false, '시각') }, ({ time, ...v }) => <UserProfile name="김하늘" {...v} time={time ? '오전 9:12' : undefined} />),
    Examples: () => <><Ex title="쓰는 자리마다"><UserProfile name="김하늘" title="팀장" size="xs" /><UserProfile name="김하늘" title="팀장" sub="디자인팀" /><UserProfile name="이도윤" time="오전 9:12" sub="개발팀" size="l" presence="online" /></Ex><Ex title="Meta" note="가는 세로선으로 이어진다"><Meta>{['2026-12-29', '김하늘', '조회 12']}</Meta><Meta icon={<CalendarDays />}>12월 31일까지</Meta></Ex></>,
  },
  tag: {
    play: play({ tone: select(['neutral', 'info', 'warning', 'danger'], 'neutral'), size: select(['xs', 's'], 's'), children: text('공개', '글자'), icon: flag(false, '아이콘') }, ({ icon, children, ...v }) => <InfoTag {...v} icon={icon ? <TriangleAlert /> : undefined}>{children}</InfoTag>),
    Examples: () => <><Ex title="뜻마다"><InfoTag>공개</InfoTag><InfoTag tone="info">새 기능</InfoTag><InfoTag tone="warning">곧 마감</InfoTag><InfoTag tone="danger">지연</InfoTag></Ex><Ex title="이름과 값"><InfoTag value={660736}>업무번호</InfoTag><InfoTag size="xs">작게</InfoTag></Ex></>,
  },
  status: {
    play: play({ color: select(COLORS, 'green'), kind: select(['StatusTag', 'StatusChip'], 'StatusTag', '종류'), children: text('진행', '글자') }, ({ kind, children, color }) => (kind === 'StatusTag' ? <StatusTag color={color}>{children}</StatusTag> : <StatusChip color={color}>{children}</StatusChip>)),
    Examples: () => (
      <>
        <Ex title="Status Chip" note="눌러서 바꾼다 — Menu의 trigger로"><Menu trigger={<StatusChip color="green">진행</StatusChip>}>{STATUS.map((s) => <MenuItem key={s.value}>{s.label}</MenuItem>)}</Menu><StatusChip color="sky">요청</StatusChip><StatusChip color="orange">피드백</StatusChip><StatusChip color="purple">완료</StatusChip><StatusChip color="gray">보류</StatusChip></Ex>
        <Ex title="Status Tag" note="보기만 한다">{COLORS.map((c) => <StatusTag key={c} color={c}>상태</StatusTag>)}</Ex>
        <Ex title="Priority"><Priority value="urgent" /><Priority value="high" /><Priority value="medium" /><Priority value="low" /></Ex>
        <Ex title="Dot · Color Bar" note="옆에 글을 함께 둔다"><span className="flex items-center gap-space-6"><Dot color="green" />진행</span><span className="flex items-center gap-space-6"><Dot color="red" size="l" />지연</span><span className="flex h-space-20 items-center gap-space-6"><ColorBar color="mint" />홈페이지 개편</span></Ex>
      </>
    ),
  },
  badge: {
    play: play({ value: num(7, 1, 1200, '수'), size: select(['s', 'm'], 's') }, ({ value, size }) => <NotificationBadge size={size}>{value}</NotificationBadge>),
    Examples: () => <><Ex title="Notification Badge" note="999를 넘으면 999+"><NotificationBadge>7</NotificationBadge><NotificationBadge>{1200}</NotificationBadge><NotificationBadge size="m">N</NotificationBadge><IconButton label="알림" badge={3}><Bell /></IconButton></Ex><Ex title="Count"><span className="flex items-center gap-space-4">받은 업무 <Count>12</Count></span><span className="flex items-center gap-space-4">읽지 않음 <Count unread>4</Count></span></Ex></>,
  },
  banner: {
    small: true,
    play: play({ tone: select(['info', 'warning'], 'info'), children: text('이 프로젝트는 보관되어 고칠 수 없습니다.', '글'), action: flag(false, '행동'), close: flag(false, '닫기') }, ({ action, close, children, tone }) => <InlineBanner tone={tone} action={action ? <LinkButton>보관 풀기</LinkButton> : undefined} onClose={close ? nothing : undefined}>{children}</InlineBanner>, { wide: true }),
    Examples: () => <Ex title="알아 둘 것 · 주의할 것" block><div className="flex flex-col gap-space-12"><InlineBanner>이 프로젝트는 보관되어 고칠 수 없습니다.</InlineBanner><InlineBanner tone="warning" onClose={nothing} action={<LinkButton>저장 공간 늘리기</LinkButton>}>저장 공간이 거의 찼습니다.</InlineBanner></div></Ex>,
  },
  'empty-state': {
    play: play({ size: select(['s', 'm', 'l'], 'm'), title: text('받은 업무가 없습니다', 'title'), icon: flag(true, '아이콘'), actions: flag(true, '행동') }, ({ icon, actions, ...v }) => <EmptyState {...v} icon={icon ? <Inbox /> : undefined} actions={actions ? <Button variant="secondary">업무 추가</Button> : undefined}>누군가 업무를 맡기면 여기에 보입니다.</EmptyState>),
    Examples: () => <><Ex title="처음부터 비었음"><Box><EmptyState icon={<Inbox />} title="받은 업무가 없습니다" actions={<Button variant="secondary">업무 추가</Button>}>누군가 업무를 맡기면 여기에 보입니다.</EmptyState></Box></Ex><Ex title="불러오지 못함"><Box><EmptyState icon={<TriangleAlert />} title="업무를 불러오지 못했습니다" actions={<Button variant="secondary">다시 시도</Button>}>인터넷 연결을 확인해 주세요.</EmptyState></Box></Ex><Ex title="목록 안 한 줄"><EmptyState size="s">검색 결과가 없습니다.</EmptyState></Ex></>,
  },
  loading: {
    play: play({ kind: select(['Spinner', 'Skeleton', 'ProgressBar'], 'Spinner', '종류'), value: num(64, 0, 100, 'ProgressBar value', 4) }, ({ kind, value }) => (kind === 'Spinner' ? <Spinner showLabel /> : kind === 'Skeleton' ? <div aria-busy="true" className="flex w-popover-s max-w-full flex-col gap-space-8"><Skeleton /><Skeleton className="w-1/2" /><Skeleton shape="rect" className="h-space-80" /></div> : <div className="w-popover-s max-w-full"><ProgressBar label="올리는 중" value={value} /></div>)),
    Examples: () => <><Ex title="Spinner" note="모양을 모를 때"><Spinner size="s" /><Spinner /><Spinner size="l" /><Spinner showLabel /></Ex><Ex title="Skeleton" note="올 내용의 모양대로"><Box><div className="flex flex-col gap-space-8"><Skeleton /><Skeleton className="w-1/2" /><Skeleton shape="rect" className="h-space-80" /></div></Box></Ex><Ex title="Progress Bar" note="얼마나 됐는지 알 때"><Box><div className="flex flex-col gap-space-12"><ProgressBar label="올리는 중" value={64} /><ProgressBar label="정리하는 중" /><ProgressBar label="올리지 못함" value={30} error /></div></Box></Ex></>,
  },
  tabs: {
    play: play({ size: select(['m', 'l'], 'l'), fill: flag(), vertical: flag(), count: flag(true, '개수') }, ({ count, ...v }) => <Tabs defaultValue="task" {...v}><TabList label="프로젝트"><Tab value="task" count={count ? 12 : undefined}>업무</Tab><Tab value="file">파일</Tab><Tab value="cal">일정</Tab></TabList></Tabs>),
    Examples: () => <><Ex title="내용과 함께" block><Tabs defaultValue="task"><TabList label="프로젝트"><Tab value="task" count={12}>업무</Tab><Tab value="file">파일</Tab><Tab value="cal">일정</Tab></TabList><TabPanel value="task"><p className="py-space-16">업무 내용</p></TabPanel><TabPanel value="file"><p className="py-space-16">파일 내용</p></TabPanel><TabPanel value="cal"><p className="py-space-16">일정 내용</p></TabPanel></Tabs></Ex><Ex title="폭 채우기"><Box><Tabs defaultValue="a" size="m" fill><TabList label="정보"><Tab value="a">정보</Tab><Tab value="b">활동</Tab></TabList></Tabs></Box></Ex></>,
  },
  breadcrumb: {
    play: play({ count: select([1, 2, 3, 4], 3, '단계 수'), color: flag(true, '프로젝트 색') }, ({ count, color }) => <Breadcrumb items={[{ label: '전체 프로젝트', href: '#/components/breadcrumb' }, { label: '디자인 시스템 개편', color: color ? 'blue' as const : undefined, href: '#/components/breadcrumb' }, { label: '상반기 작업 모음', href: '#/components/breadcrumb' }, { label: '컴포넌트 옮기기', href: '#/components/breadcrumb' }].slice(0, count)} />, { single: true }),
    Examples: () => <><Ex title="상위 경로"><Breadcrumb items={[{ label: '전체 프로젝트', onClick: nothing }, { label: '디자인 시스템', color: 'blue', onClick: nothing }, { label: '컴포넌트', onClick: nothing }]} /></Ex><Ex title="좁은 자리" note="가운데를 …으로 줄인다"><Box><Breadcrumb label="좁은 경로" items={[{ label: '전체 프로젝트', onClick: nothing }, { label: '디자인 시스템 개편', color: 'blue', onClick: nothing }, { label: '상반기 작업 모음', onClick: nothing }, { label: '컴포넌트 옮기기', onClick: nothing }]} /></Box></Ex></>,
  },
  pagination: {
    play: play({ page: num(6, 1, 20, 'page'), total: num(20, 1, 40, 'total') }, (v) => <Pagination label="쪽" {...v} onPageChange={nothing} />, { single: true }),
    Examples: () => <Pages />,
  },
  accordion: {
    small: true,
    play: play({ title: text('즐겨찾기', 'title'), count: flag(true, '개수'), add: flag(false, '더하기 버튼'), defaultOpen: flag(true) }, ({ count, add, defaultOpen, title }) => <Accordion key={String(defaultOpen)} title={title} count={count ? 2 : undefined} onAdd={add ? nothing : undefined} defaultOpen={defaultOpen}><List label="즐겨찾기" padding="inset"><ListItem title="디자인 시스템" onClick={nothing} /><ListItem title="홈페이지 개편" onClick={nothing} /></List></Accordion>, { wide: true }),
    Examples: () => <Ex title="여럿을 쌓기"><Box><Accordion title="즐겨찾기" count={2} onAdd={nothing}><p className="px-space-8 pb-space-8 text-neutral-2">디자인 시스템, 홈페이지 개편</p></Accordion><Divider /><Accordion title="참여 중" defaultOpen={false}><p className="px-space-8 pb-space-8 text-neutral-2">접혀 있던 내용</p></Accordion></Box></Ex>,
  },
  divider: {
    thumb: <Lines />,
    play: play({ variant: select(['subtle', 'strong', 'brand'], 'subtle'), label: text('', 'label') }, ({ label, variant }) => <Divider variant={variant} label={label || undefined} />, { wide: true }),
    Examples: () => <><Ex title="글이 있는 선" note="로그인 방법 사이 · 대화의 날짜" block><Divider label="또는" /></Ex><Ex title="세로"><span className="flex h-space-20 items-center gap-space-12">왼쪽<Divider vertical />오른쪽</span></Ex></>,
  },
};
