// 완성된 화면 예(이어서) — 로그인 · 요금제 · 칸반 · 대화 · 주문 상세 · 회의실 예약 · 긴 양식. 필요한 화면의 함수만 찾아 읽는다
import { useState } from 'react';
import { Check, Reply, SmilePlus, Trash2 } from 'lucide-react';
import {
  AlertDialog, AnchorNav, Avatar, Board, Button, Card, CardGrid, CenterPage, Checkbox, DateField, DescriptionItem, DescriptionList, Dialog, DialogClose, Divider, Dropdown, Form, FormRow, Hero, IconButton,
  ImageGrid, InfoTag, Legend, LinkButton, MenuItem, Message, MessageField, MessageList, Meta, NumberField, Page, Section, SegmentedControl, Statistic, StatisticGrid, Steps, TextArea, TextField, Timetable, TypingIndicator, toast,
  type BoardColumn, type GridImage, type TimetableEvent,
} from 'kion-ds';

/** 로그인 — 틀이 없는 가운데 한 칸. 1024부터 왼쪽에 색 면 */
export function Login() {
  const [error, setError] = useState<string>();
  return (
    <CenterPage
      title="로그인" description="회사 계정으로 들어갑니다." footer={<>처음이신가요? <LinkButton render={<a href="#signup" />}>가입하기</LinkButton></>}
      aside={<Hero tone="gradient" eyebrow="서비스 이름" title="팀의 일을 한곳에서" description="업무 · 일정 · 파일을 한 화면에서 봅니다." />}
    >
      <Form
        onSubmit={(e) => { e.preventDefault(); const bad = !new FormData(e.currentTarget).get('email'); setError(bad ? '이메일을 적어 주세요.' : undefined); if (bad) e.currentTarget.querySelector('input')?.focus(); }}
        footer={<Button type="submit" size="xl" className="w-full">로그인</Button>}
      >
        <TextField label="이메일" name="email" type="email" autoComplete="email" size="xl" placeholder="name@company.com" error={error} onChange={() => setError(undefined)} />
        <TextField label="비밀번호" name="password" type="password" autoComplete="current-password" size="xl" />
        <Checkbox label="로그인 유지" />
      </Form>
      <Divider label="또는" />
      <Button variant="secondary" size="xl" className="w-full">회사 계정으로 계속하기</Button>
    </CenterPage>
  );
}

const PLANS = [
  { name: '기본', price: '0', note: '작게 시작하는 팀', features: ['사람 5명까지', '파일 1GB', '업무 · 일정'] },
  { name: '팀', price: '9,900', note: '함께 일하는 팀', features: ['사람 수 제한 없음', '파일 100GB', '보고서와 자동화', '이메일 문의'] },
  { name: '회사', price: '19,900', note: '여러 팀이 있는 회사', features: ['팀의 모든 기능', '파일 1TB', '권한과 기록', '전담 담당자'] },
];

/** 요금제 — 첫머리와, 하나를 권하는 카드. 휴대폰에서는 권하는 카드가 맨 위로 온다 */
export function Pricing() {
  const [term, setTerm] = useState('month');
  return (
    <Page title="요금제" actions={<SegmentedControl label="내는 방식" value={term} onValueChange={setTerm} options={[{ value: 'month', label: '달마다' }, { value: 'year', label: '해마다' }]} />}>
      <Hero eyebrow="14일 무료" title="팀에 맞는 만큼만 냅니다" description="언제든 바꾸거나 그만둘 수 있습니다." actions={<><Button size="l">무료로 시작하기</Button><Button size="l" variant="secondary">문의하기</Button></>} />
      <Section title="고르기">
        <CardGrid>
          {PLANS.map((p) => {
            const best = p.name === '팀';
            return (
              <Card key={p.name} title={p.name} highlight={best ? '추천' : undefined} className={best ? 'max-md:order-first' : undefined}>
                <div className="flex h-full flex-col gap-space-20">
                  <Statistic size="l" label={p.note} value={p.price} unit={term === 'month' ? '원 / 한 사람 · 달' : '원 / 한 사람 · 달(해마다)'} />
                  <ul className="flex flex-1 flex-col gap-space-8">{p.features.map((f) => <li key={f} className="flex items-start gap-space-gap-icon-m"><Check className="mt-space-2 size-space-16 flex-none text-brand-1" />{f}</li>)}</ul>
                  <Button variant={best ? 'primary' : 'secondary'} className="w-full">{p.name} 고르기</Button>
                </div>
              </Card>
            );
          })}
        </CardGrid>
      </Section>
    </Page>
  );
}

type Deal = { id: string; name: string; step: string; owner: string; due: string; tag: string };
const STEPS: BoardColumn[] = [{ id: 'ask', title: '요청', color: 'sky' }, { id: 'doing', title: '진행', color: 'green' }, { id: 'review', title: '피드백', color: 'orange' }, { id: 'done', title: '완료', color: 'purple' }];
const DEALS: Deal[] = [
  { id: 'd1', name: '로그인 화면 문구 다듬기', step: 'ask', owner: '김하늘', due: '2026-12-30', tag: '디자인' }, { id: 'd2', name: '결제 실패 알림', step: 'ask', owner: '이도윤', due: '2027-01-04', tag: '개발' },
  { id: 'd3', name: '표에서 여럿 고르기', step: 'doing', owner: '박서준', due: '2026-12-31', tag: '개발' }, { id: 'd4', name: '접근성 점검', step: 'doing', owner: '최지우', due: '2027-01-08', tag: '검사' },
  { id: 'd5', name: '가격표 고치기', step: 'review', owner: '김하늘', due: '2026-12-29', tag: '디자인' },
];

/** 칸반 — 끌거나 카드의 메뉴로 옮긴다 */
export function Kanban() {
  const [deals, setDeals] = useState(DEALS);
  const [asking, setAsking] = useState<Deal | null>(null);
  const move = (id: string, step: string, index: number) => setDeals((all) => {
    const one = { ...all.find((d) => d.id === id)!, step }; const rest = all.filter((d) => d.id !== id);
    const next = rest.filter((d) => d.step === step)[index]; const at = next ? rest.indexOf(next) : rest.length;
    return [...rest.slice(0, at), one, ...rest.slice(at)];
  });
  return (
    <Page title="할 일 보드" description="단계마다 카드를 옮깁니다" actions={<Button>업무 추가</Button>}>
      <Board
        label="할 일" columns={STEPS} items={deals} itemKey={(d) => d.id} itemColumn={(d) => d.step} onMove={move}
        card={(d) => ({ title: d.name, onClick: () => toast(`${d.name}을 열었습니다`), children: <div className="flex items-center justify-between gap-space-8"><Meta>{[d.owner, d.due]}</Meta><InfoTag>{d.tag}</InfoTag></div> })}
        menu={(d) => <MenuItem icon={<Trash2 />} danger onClick={() => setAsking(d)}>삭제</MenuItem>}
      />
      <AlertDialog open={asking !== null} onOpenChange={(next) => { if (!next) setAsking(null); }} title={`${asking?.name ?? '업무'}를 삭제할까요?`} description="삭제한 업무는 되돌릴 수 없습니다." confirmLabel="삭제" danger onConfirm={() => { setDeals((all) => all.filter((d) => d.id !== asking?.id)); setAsking(null); toast('삭제했습니다'); }} />
    </Page>
  );
}

type Talk = { id: number; mine?: boolean; text: string; time: string; continued?: boolean; liked?: boolean };

/** 대화 — 입력창은 아래에 붙고 글만 스크롤된다 */
export function Chat() {
  const [talks, setTalks] = useState<Talk[]>([
    { id: 1, text: '표 안쪽 간격을 줄여 봤어요', time: '오전 9:12' }, { id: 2, text: '어떤가요?', time: '오전 9:12', continued: true },
    { id: 3, mine: true, text: '훨씬 낫네요. 이대로 가요', time: '오전 9:15' }, { id: 4, text: '그럼 오늘 안에 올려 둘게요', time: '오전 9:16' },
  ]);
  const like = (id: number) => setTalks((all) => all.map((t) => (t.id === id ? { ...t, liked: !t.liked } : t)));
  return (
    <Page title="이도윤" description="디자인팀" bottom={<MessageField label="메시지" onSend={(text) => setTalks((all) => [...all, { id: all.length + 1, mine: true, text, time: '방금' }])} />}>
      <MessageList label="이도윤과의 대화">
        <Divider label="12월 29일 화요일" />
        {talks.map((t) => (
          <Message
            key={t.id} author={t.mine ? '나' : '이도윤'} mine={t.mine} time={t.time} continued={t.continued} avatar={<Avatar size="m" />}
            reactions={t.liked ? [{ emoji: '👍', count: 1, mine: true }] : undefined} onReact={() => like(t.id)}
            actions={<><IconButton label="답글" variant="ghost" size="s"><Reply /></IconButton><IconButton label="좋아요" variant="ghost" size="s" onClick={() => like(t.id)}><SmilePlus /></IconButton></>}
          >{t.text}</Message>
        ))}
        <TypingIndicator name="이도윤" avatar={<Avatar size="m" />} />
      </MessageList>
    </Page>
  );
}

/** 주문 상세 — 지금 단계, 이름과 값, 금액 */
export function OrderDetail() {
  const [asking, setAsking] = useState(false);
  return (
    <Page title="주문 20261227-0142" description="2026-12-27 (일)" width="post" actions={<Button variant="secondary" onClick={() => setAsking(true)}>주문 취소</Button>}>
      <Section title="배송"><Steps label="배송 진행" current={2} steps={[{ title: '주문', description: '12월 27일' }, { title: '준비', description: '12월 28일' }, { title: '배송', description: '오늘 도착' }, { title: '완료' }]} /></Section>
      <Section title="받는 곳">
        <DescriptionList><DescriptionItem label="받는 사람">김하늘</DescriptionItem><DescriptionItem label="주소">서울시 중구 세종대로 110</DescriptionItem><DescriptionItem label="요청 사항">없음</DescriptionItem></DescriptionList>
      </Section>
      <Section title="결제">
        <DescriptionList align="between"><DescriptionItem label="상품 금액">48,000원</DescriptionItem><DescriptionItem label="배송비">3,000원</DescriptionItem><DescriptionItem label="할인" tone="danger">-5,000원</DescriptionItem><DescriptionItem label="결제 금액" strong>46,000원</DescriptionItem></DescriptionList>
      </Section>
      <AlertDialog open={asking} onOpenChange={setAsking} title="주문을 취소할까요?" description="결제한 금액은 3일 안에 돌려드립니다." confirmLabel="주문 취소" cancelLabel="그대로 두기" danger onConfirm={() => toast('주문을 취소했습니다')} />
    </Page>
  );
}

const ROOMS = [{ id: 'han', name: '한강', description: '8명 · 화상 회의' }, { id: 'nam', name: '남산', description: '4명' }, { id: 'buk', name: '북악', description: '12명 · 큰 화면' }];
const BOOKED: TimetableEvent[] = [{ id: 'r1', rowId: 'han', title: '주간 회의', start: '10:00', end: '11:00' }, { id: 'r2', rowId: 'han', title: '디자인 검토', start: '14:00', end: '15:30', mine: true }, { id: 'r3', rowId: 'nam', title: '면접', start: '11:00', end: '12:00' }, { id: 'r4', rowId: 'buk', title: '전사 공유', start: '09:30', end: '11:30' }];

/** 회의실 예약 — 숫자 상자, 시간표, 빈 칸을 누르면 여는 창 */
export function Rooms() {
  const [booked, setBooked] = useState(BOOKED);
  const [slot, setSlot] = useState<{ rowId: string; start: string; end: string } | null>(null);
  const [title, setTitle] = useState('');
  const [people, setPeople] = useState<number | null>(4);
  const room = ROOMS.find((r) => r.id === slot?.rowId);
  const save = () => { if (!slot) return; setBooked((all) => [...all, { id: String(all.length + 10), ...slot, title: title || '회의', mine: true }]); setSlot(null); setTitle(''); toast(`${room?.name} ${slot.start}에 잡았습니다`); };
  return (
    <Page title="회의실" description="2026-12-29 (화)">
      <StatisticGrid label="오늘 회의실" lead><Statistic label="지금 빈 곳" value={2} unit="곳" description="남산 · 북악" /><Statistic label="오늘 예약" value={booked.length} unit="건" /><Statistic label="내 예약" value={booked.filter((b) => b.mine).length} unit="건" /></StatisticGrid>
      <Section title="시간표" actions={<Legend items={[{ label: '내 예약', color: 'blue' }, { label: '다른 예약', color: 'gray' }]} />}>
        <Timetable label="12월 29일 회의실" date="2026-12-29" rows={ROOMS} events={booked} from="09:00" to="18:00" step={30} onSlotClick={setSlot} onEventClick={(e) => toast(`${e.title} ${e.start} ~ ${e.end}`)} />
      </Section>
      <Dialog open={slot !== null} onOpenChange={(next) => { if (!next) setSlot(null); }} size="s" title={`${room?.name ?? '회의실'} 잡기`} description={slot ? `${slot.start} ~ ${slot.end}` : undefined} footer={<><DialogClose>취소</DialogClose><Button onClick={save}>잡기</Button></>}>
        <Form><TextField label="회의 이름" value={title} onChange={(e) => setTitle(e.target.value)} /><NumberField label="인원" value={people} onValueChange={setPeople} min={1} max={12} unit="명" /></Form>
      </Dialog>
    </Page>
  );
}

const shot = (n: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9"><rect width="9" height="9" fill="hsl(${n} 60% 88%)"/><circle cx="4.5" cy="4.5" r="2.5" fill="hsl(${n} 45% 62%)"/></svg>`)}`;

/** 긴 양식 — 옆의 목차, 사진 순서, 아래에 붙는 저장 줄 */
export function ProductForm() {
  const [photos, setPhotos] = useState<GridImage[]>([{ id: 'p1', src: shot(210), name: '앞모습' }, { id: 'p2', src: shot(140), name: '옆모습' }, { id: 'p3', src: shot(30), name: '상자' }]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState<number | null>(null);
  const [tried, setTried] = useState(false);
  const missing = [!name && '상품 이름', price === null && '가격'].filter(Boolean);
  const save = () => {
    setTried(true);
    if (missing.length) { (document.querySelector(`#${name ? 'price' : 'basic'} input:not([type=file])`) as HTMLElement | null)?.focus(); return; }
    toast('상품을 등록했습니다');
  };
  return (
    <Page title="상품 등록">
      <div className="flex gap-space-48">
        <div className="min-w-0 flex-1"><Form onSubmit={(e) => { e.preventDefault(); save(); }} saveBar={missing.length ? `빠진 곳: ${missing.join(' · ')}` : '모두 적었습니다'} footer={<><Button variant="secondary">임시 저장</Button><Button type="submit">등록</Button></>}>
          <section id="photo" className="scroll-mt-space-16"><Section title="사진" description="첫 사진이 대표로 보입니다"><ImageGrid label="상품 사진" images={photos} max={8} onReorder={setPhotos} onRemove={(p) => setPhotos((all) => all.filter((x) => x.id !== p.id))} onAdd={(files) => setPhotos((all) => [...all, ...files.map((f, i) => ({ id: `n${all.length + i}`, src: URL.createObjectURL(f), name: f.name }))])} /></Section></section>
          <section id="basic" className="scroll-mt-space-16"><Section title="기본 정보"><div className="flex flex-col gap-space-layout-group"><TextField label="상품 이름" value={name} onChange={(e) => setName(e.target.value)} error={tried && !name ? '상품 이름을 적어 주세요.' : undefined} /><Dropdown label="갈래" options={['옷', '가방', '신발', '소품', '문구'].map((v) => ({ value: v, label: v }))} /><TextArea label="설명" optional maxLength={500} showCount /></div></Section></section>
          <section id="price" className="scroll-mt-space-16"><Section title="가격"><FormRow><NumberField label="파는 값" hideButtons unit="원" step={100} min={0} value={price} onValueChange={setPrice} error={tried && price === null ? '파는 값을 적어 주세요.' : undefined} /><NumberField label="재고" defaultValue={10} min={0} unit="개" /></FormRow></Section></section>
          <section id="ship" className="scroll-mt-space-16"><Section title="배송"><FormRow><NumberField label="배송비" hideButtons unit="원" defaultValue={3000} min={0} /><DateField label="보내기 시작하는 날" optional /></FormRow></Section></section>
        </Form></div>
        <AnchorNav label="상품 등록 목차" className="sticky top-0 w-space-120 flex-none self-start max-lg:hidden" items={[{ id: 'photo', label: '사진', state: photos.length ? 'done' : undefined }, { id: 'basic', label: '기본 정보', state: name ? 'done' : tried ? 'error' : undefined }, { id: 'price', label: '가격', state: price !== null ? 'done' : tried ? 'error' : undefined }, { id: 'ship', label: '배송', state: 'done' }]} />
      </div>
    </Page>
  );
}
