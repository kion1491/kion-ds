import { useState, type ReactNode } from 'react';
import { Bell, CalendarDays, House, Inbox, Plus, Settings, Sparkles } from 'lucide-react';
import { AnchorNav, AppShell, Avatar, Button, Card, CardGrid, CenterPage, Checkbox, DateField, Dropdown, Form, FormRow, Hero, IconButton, InlineDropdown, LinkButton, List, ListItem, Meta, NumberField, Page, RadioGroup, Radio, ScrollArea, SearchField, Section, SegmentedControl, TextArea, TextField, Toolbar } from 'kion-ds';
import { Ex, Frame, type Frames, type Part } from '../kit';
import { flag, play, select, text } from '../play';
import { jsx } from '../jsx';
import { nothing, PEOPLE, PHOTOS, STATUS } from './sample';

const Line = ({ w }: { w: string }) => <span className={`h-space-6 rounded-full bg-neutral-4 ${w}`} />;
const ShellThumb = () => <div className="flex mock flex-col overflow-hidden rounded-6 border border-neutral-1 bg-neutral-1"><div className="flex h-space-16 items-center gap-space-6 border-b border-neutral-2 px-space-6"><span className="size-space-6 rounded-full bg-brand-1" /><Line w="w-space-32" /></div><div className="flex flex-1"><div className="flex w-space-40 flex-col gap-space-6 border-e border-neutral-2 bg-neutral-2 p-space-6"><Line w="w-full" /><Line w="w-3/4" /><Line w="w-full" /></div><div className="flex flex-1 flex-col gap-space-6 p-space-8"><Line w="w-1/2" /><div className="flex-1 rounded-4 bg-neutral-3" /></div></div></div>;
const PageThumb = () => <div className="flex mock flex-col gap-space-8 overflow-hidden rounded-6 border border-neutral-1 bg-neutral-1 p-space-10"><div className="flex items-center justify-between"><span className="text-caption-bold">받은 업무</span><span className="h-space-10 w-space-24 rounded-2 bg-brand-1" /></div><div className="grid flex-1 grid-cols-3 gap-space-6"><span className="rounded-4 bg-neutral-3" /><span className="rounded-4 bg-neutral-3" /><span className="rounded-4 bg-neutral-3" /></div><Line w="w-3/4" /></div>;
const CenterThumb = () => <div className="flex mock items-center justify-center overflow-hidden rounded-6 border border-neutral-1 bg-neutral-2"><div className="flex w-space-80 flex-col gap-space-6 rounded-4 border border-neutral-1 bg-neutral-1 p-space-8"><Line w="w-1/2" /><span className="h-space-10 rounded-2 border border-neutral-1" /><span className="h-space-10 rounded-2 border border-neutral-1" /><span className="h-space-10 rounded-2 bg-brand-1" /></div></div>;

const cards = (n: number) => Array.from({ length: n }, (_, i) => <Card key={i} title={['받은 업무', '맡긴 업무', '지난 업무', '오늘 일정'][i % 4]} size="s"><Meta>{['12건', '어제 고침']}</Meta></Card>);

const page = <Page title="받은 업무" description="나에게 맡겨진 일" actions={<><Button variant="secondary">내보내기</Button><Button><Plus />업무 추가</Button></>}><Section title="이번 주"><CardGrid columns={3}>{cards(3)}</CardGrid></Section><Section title="다음 주" description="아직 시작하지 않은 일" actions={<Button variant="secondary">모두 보기</Button>}><CardGrid columns={3}>{cards(3)}</CardGrid></Section></Page>;
const shell = (
  <AppShell
    brand={<span className="text-heading-5-bold">서비스 이름</span>}
    menu={[{ label: '업무', href: '#', current: true }, { label: '보고서', href: '#' }]}
    header={<><IconButton label="알림" variant="ghost" badge={3}><Bell /></IconButton><Avatar name="김하늘" /></>}
    nav={<List label="메뉴" padding="inset"><ListItem title="홈" leading={<House />} href="#" /><ListItem title="받은 업무" leading={<Inbox />} href="#" current count={12} /><ListItem title="일정" leading={<CalendarDays />} href="#" /><ListItem title="설정" leading={<Settings />} href="#" /></List>}
  >
    {page}
  </AppShell>
);
const login = (
  <CenterPage brand={<span className="text-heading-4-bold text-brand-1">서비스 이름</span>} title="로그인" description="회사 계정으로 들어갑니다." footer={<>처음이신가요? <LinkButton>가입하기</LinkButton></>}>
    <Form footer={<Button type="submit" size="xl" className="w-full">로그인</Button>}>
      <TextField label="이메일" type="email" size="xl" placeholder="name@company.com" />
      <TextField label="비밀번호" type="password" size="xl" />
      <Checkbox label="로그인 유지" />
    </Form>
  </CenterPage>
);
const signup = (
  <CenterPage title="시작하기" description="30초면 끝납니다." aside={<Hero tone="gradient" level={2} eyebrow="새로 나왔습니다" title="팀의 일을 한곳에서" description="업무 · 일정 · 파일을 한 화면에서 봅니다." />}>
    <Form footer={<Button type="submit" size="xl" className="w-full">다음</Button>}><TextField label="회사 이름" size="xl" /><TextField label="이메일" type="email" size="xl" /></Form>
  </CenterPage>
);
const settings = (
  <Page title="프로젝트 설정" width="post">
    <Form saveBar="저장하지 않은 것이 있습니다" footer={<><Button variant="secondary">되돌리기</Button><Button type="submit">저장</Button></>}>
      <TextField label="프로젝트 이름" defaultValue="디자인 시스템" />
      <FormRow><Dropdown label="관리자" options={PEOPLE} defaultValue="김하늘" /><DateField label="시작일" defaultValue="2026-12-29" /></FormRow>
      <TextArea label="설명" optional maxLength={200} showCount />
      <RadioGroup label="공개 범위" defaultValue="team"><Radio value="team">팀만</Radio><Radio value="all">모두</Radio></RadioGroup>
      <TextArea label="알릴 글" optional /><TextArea label="그만두는 조건" optional />
      <Dropdown label="상태" options={STATUS} defaultValue="doing" />
    </Form>
  </Page>
);
/** 따로 띄우는 화면들 — main.tsx가 ?frame=<이름>으로 연다 */
export const FRAMES: Frames = { shell: () => shell, page: () => <AppShell brand={<span className="text-heading-5-bold">서비스 이름</span>}>{page}</AppShell>, login: () => login, signup: () => signup, settings: () => <AppShell brand={<span className="text-heading-5-bold">서비스 이름</span>}>{settings}</AppShell> };

const SECTIONS: { id: string; label: string; level?: 1 | 2; state?: 'done' | 'error'; fields: ReactNode }[] = [
  { id: 'nav-basic', label: '기본 정보', state: 'done', fields: <><TextField label="상품 이름" defaultValue="여름 티셔츠" /><TextArea label="설명" optional /></> },
  { id: 'nav-price', label: '가격', state: 'error', fields: <NumberField label="파는 값" unit="원" hideButtons error="파는 값을 적어 주세요." /> },
  { id: 'nav-price-sale', label: '할인', level: 2, fields: <FormRow><NumberField label="할인율" defaultValue={10} min={0} max={100} unit="%" /><DateField label="끝나는 날" defaultValue="2027-01-31" /></FormRow> },
  { id: 'nav-price-bulk', label: '여러 개 살 때', level: 2, fields: <FormRow><NumberField label="몇 개부터" defaultValue={3} min={2} unit="개" /><NumberField label="깎는 값" defaultValue={1000} step={500} unit="원" /></FormRow> },
  { id: 'nav-ship', label: '배송', fields: <><RadioGroup label="배송 방법" defaultValue="post"><Radio value="post">택배</Radio><Radio value="visit">직접 받기</Radio></RadioGroup><TextField label="보내는 곳" optional /></> },
];

function Follow() {
  return (
    <div className="flex gap-space-24 max-md:flex-col-reverse">
      <ScrollArea label="상품 등록" className="mock-tall min-w-0 flex-1 max-md:flex-none"><div className="flex flex-col gap-space-32 pe-space-16 pb-space-24">{SECTIONS.map((s) => <section key={s.id} id={s.id} className="flex flex-col gap-space-16 outline-none"><h4 className={s.level === 2 ? 'text-body-bold' : 'text-heading-5-bold'}>{s.label}</h4>{s.fields}</section>)}</div></ScrollArea>
      <AnchorNav label="상품 등록 목차" items={SECTIONS} className="flex-none md:w-space-120" />
    </div>
  );
}
function Filter() {
  const [view, setView] = useState('list');
  return <Toolbar end={<SegmentedControl label="보기" size="m" value={view} onValueChange={setView} options={[{ value: 'list', label: '목록' }, { value: 'board', label: '보드' }]} />}><SearchField label="업무 검색" /><Dropdown label="담당자" hideLabel clearable options={PEOPLE} /><Dropdown label="상태" hideLabel clearable options={STATUS} /></Toolbar>;
}

export const LAYOUT: Record<string, Part> = {
  'app-shell': {
    play: play({ frame: select(['shell', 'page'], 'shell', '보기') }, ({ frame }) => <Frame id={frame} title="앱 틀" />, { wide: true, single: true, code: ({ frame }) => jsx(frame === 'shell' ? shell : page) ?? '' }), thumb: <ShellThumb />,
    Examples: () => <><Ex title="데스크톱" note="헤더 메뉴와 왼쪽 메뉴가 늘 보인다" block code={jsx(shell) ?? undefined}><Frame id="shell" title="앱 틀 — 넓은 화면" /></Ex><Ex title="휴대폰" note="메뉴가 서랍으로 들어간다" block><Frame id="shell" title="앱 틀 — 휴대폰" phone /></Ex></>,
  },
  page: {
    play: play({ columns: select(['2', '3', '4', '2:1'], '3', '카드 격자 columns'), count: select([2, 3, 4, 6], 3, '카드 수') }, ({ columns, count }) => <CardGrid columns={columns === '2:1' ? columns : (Number(columns) as 2)}>{cards(count)}</CardGrid>, { wide: true, single: true }), thumb: <PageThumb />,
    Examples: () => <><Ex title="Page와 Section" note="제목(h1) · 덩어리 제목(h2) · 카드 제목(h3)이 차례로 붙는다" block code={jsx(page) ?? undefined}><Frame id="page" title="화면 하나" /></Ex>
      <Ex title="2:1" note="넓은 카드와 좁은 카드" block><CardGrid columns="2:1"><Card title="주별 처리 업무"><p className="text-neutral-2">넓은 자리 — 차트</p></Card><Card title="할 일"><p className="text-neutral-2">좁은 자리 — 목록</p></Card></CardGrid></Ex></>,
  },
  'center-page': {
    play: play({ frame: select(['login', 'signup'], 'login', '보기') }, ({ frame }) => <Frame id={frame} title="가운데 한 칸 화면" />, { wide: true, single: true, code: ({ frame }) => jsx(frame === 'login' ? login : signup) ?? '' }), thumb: <CenterThumb />,
    Examples: () => <><Ex title="로그인" block code={jsx(login) ?? undefined}><Frame id="login" title="로그인" /></Ex><Ex title="왼쪽을 채운 화면" note="aside에 Hero나 사진을 두면 넓은 화면에서 절반을 채운다" block code={jsx(signup) ?? undefined}><Frame id="signup" title="가입" /></Ex><Ex title="휴대폰" block><Frame id="signup" title="가입 — 휴대폰" phone /></Ex></>,
  },
  hero: {
    small: true,
    play: play({ tone: select(['solid', 'gradient', 'soft'], 'solid'), eyebrow: text('새로 나왔습니다'), title: text('하루의 일을 한 화면에서'), description: text('업무 · 일정 · 파일을 오가지 않아도 됩니다.'), actions: flag(true, '버튼') }, ({ actions, ...v }) => <Hero {...v} level={2} actions={actions ? <><Button size="l">무료로 시작하기</Button><Button size="l" variant="secondary">둘러보기</Button></> : undefined} />, { wide: true }),
    Examples: () => <><Ex title="그림과 함께" block><Hero level={2} tone="gradient" title="AI가 회의를 정리합니다" description="녹음만 하면 할 일까지 나눠 드립니다." actions={<Button size="l"><Sparkles />써 보기</Button>} media={<img alt="" src={PHOTOS[0].src} />} /></Ex><Ex title="옅은 면" note="화면 안의 한 덩어리로 둘 때" block><Hero level={2} tone="soft" title="이번 달 사용량" description="기준을 넘으면 알려 드립니다." actions={<Button>자세히 보기</Button>} /></Ex></>,
  },
  toolbar: {
    small: true,
    play: play({ search: flag(true, '검색'), filter: flag(true, '거르기'), end: flag(true, '정렬(end)') }, ({ search, filter, end }) => <Toolbar end={end ? <InlineDropdown label="정렬" options={[{ value: 'new', label: '최근 순' }, { value: 'name', label: '이름 순' }]} defaultValue="new" /> : undefined}>{search && <SearchField label="업무 검색" />}{filter && <Dropdown label="담당자" hideLabel clearable options={PEOPLE} />}</Toolbar>, { wide: true, single: true }),
    Examples: () => <Ex title="거르기 둘과 보기 방식" block code={'<Toolbar end={<SegmentedControl label="보기" size="m" … />}>\n  <SearchField label="업무 검색" />\n  <Dropdown label="담당자" hideLabel clearable options={PEOPLE} />\n  <Dropdown label="상태" hideLabel clearable options={STATUS} />\n</Toolbar>'}><Filter /></Ex>,
  },
  form: {
    small: true,
    play: play({ row: flag(true, '나란히(FormRow)'), footer: select(['저장 · 취소', '저장만'], '저장 · 취소', '끝내는 버튼') }, ({ row, footer }) => <Form onSubmit={nothing} footer={<>{footer === '저장 · 취소' && <Button variant="secondary">취소</Button>}<Button>저장</Button></>}><TextField label="프로젝트 이름" />{row ? <FormRow><Dropdown label="관리자" options={PEOPLE} /><DateField label="시작일" /></FormRow> : <Dropdown label="관리자" options={PEOPLE} />}</Form>, { wide: true, single: true }),
    Examples: () => <><Ex title="아래에 붙는 저장 줄" note="한 화면보다 긴 양식 — saveBar. 스크롤해도 저장 버튼이 보인다" block code={jsx(settings) ?? undefined}><Frame id="settings" title="저장 줄이 붙은 양식" /></Ex></>,
  },
  'anchor-nav': {
    play: play({ states: flag(true, '적은 상태'), level: flag(true, '딸린 항목') }, ({ states, level }) => <AnchorNav items={[{ id: 'a', label: '기본 정보', state: states ? 'done' : undefined }, { id: 'b', label: '가격', state: states ? 'error' : undefined }, { id: 'c', label: '할인', level: level ? 2 : undefined }, { id: 'e', label: '여러 개 살 때', level: level ? 2 : undefined }, { id: 'd', label: '배송' }]} />, { single: true }),
    Examples: () => <Ex title="긴 양식의 목차" note="왼쪽을 스크롤하면 지금 자리가 표시되고, 목차를 누르면 그 자리로 간다" block code={'<AnchorNav label="양식의 목차" items={[\n  { id: \'basic\', label: \'기본 정보\', state: \'done\' },\n  { id: \'price\', label: \'가격\', state: \'error\' },\n  { id: \'sale\', label: \'할인\', level: 2 },\n  { id: \'bulk\', label: \'여러 개 살 때\', level: 2 },\n  { id: \'ship\', label: \'배송\' },\n]} />'}><Follow /></Ex>,
  },
  'scroll-area': {
    play: play({ lines: select([3, 12, 30], 12, '줄 수') }, ({ lines }) => <div className="w-popover-m max-w-full rounded-8 border border-neutral-1 p-space-16"><ScrollArea label="이용 약관" className="thumb">{Array.from({ length: lines }, (_, i) => <p key={i} className="py-space-4">{i + 1}. 넘칠 때만 막대가 보입니다.</p>)}</ScrollArea></div>, { single: true }),
    Examples: () => <Ex title="가로로 넘치는 것" block><ScrollArea label="사람들" className="max-w-full"><div className="flex w-max gap-space-12 pb-space-8">{PEOPLE.concat(PEOPLE).map((p, i) => <Card key={i} title={p.label} size="s" className="mock-w"><Meta>디자인팀</Meta></Card>)}</div></ScrollArea></Ex>,
  },
};
