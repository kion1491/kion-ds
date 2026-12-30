'use client';
// 서비스 소개 — 소개 · 결제
// 언제: 처음 온 사람에게 무엇인지, 왜 좋은지, 어떻게 시작하는지를 한 화면으로 보인다
// 짜임: AppShell(메뉴와 가입 버튼) → Hero level={1} → 특징 CardGrid → 숫자 → 자주 묻는 것 Accordion → 마지막 Hero
// 바꿀 것: 이름 · 글 · 그림, FEATURES · ASKS, 버튼이 갈 주소
// 틀: 혼자 쓴다
import { CalendarDays, ChartColumn, ListTodo } from 'lucide-react';
import { Accordion, AppShell, Button, Card, CardGrid, Hero, Meta, Section, Statistic, StatisticGrid } from 'kion-ds';

const FEATURES = [
  { icon: <ListTodo />, title: '할 일이 한곳에', text: '메신저와 메일에 흩어진 부탁을 업무 하나로 모읍니다.' }, { icon: <CalendarDays />, title: '일정이 저절로', text: '마감을 적으면 팀 달력에 함께 보입니다.' }, { icon: <ChartColumn />, title: '진행이 한눈에', text: '누가 무엇을 하는지 묻지 않아도 압니다.' },
];
const ASKS = [
  { q: '정말 무료인가요?', a: '다섯 명까지는 기한 없이 무료입니다. 카드를 적지 않아도 됩니다.' }, { q: '쓰던 자료를 옮길 수 있나요?', a: '표 파일(CSV · 엑셀)을 올리면 업무로 바꿔 드립니다.' }, { q: '그만두면 자료는 어떻게 되나요?', a: '30일 동안 내려받을 수 있고, 그 뒤에 모두 지웁니다.' },
];

/** 서비스 소개 — 버튼은 처음과 끝에 같은 것 하나 */
export function Landing() {
  const start = <Button render={<a href="#signup" />}>무료로 시작하기</Button>;
  return (
    <AppShell
      brand={<a href="#top" className="text-heading-5-bold text-neutral-1 no-underline">서비스 이름</a>} width="max"
      menu={[{ label: '소개', href: '#top', current: true }, { label: '요금제', href: '#pricing' }, { label: '도움말', href: '#help' }]}
      header={<Button variant="secondary" render={<a href="#login" />}>로그인</Button>}
    >
      <main id="main" tabIndex={-1} className="scroll-area min-w-0 flex-1 overflow-x-hidden px-space-layout-margin pt-space-layout-top pb-space-layout-section outline-none">
        <Hero level={1} tone="gradient" title="팀의 일을 한곳에서" description="업무 · 일정 · 파일을 한 화면에 모아, 묻고 찾는 시간을 줄입니다." actions={<>{start}<Button variant="secondary" render={<a href="#demo" />}>둘러보기</Button></>}>
          <p>5명까지 무료 · 카드 없이 시작</p>
        </Hero>
        <div className="mt-space-layout-section">
          <Section title="이렇게 달라집니다">
            <CardGrid>{FEATURES.map((f) => <Card key={f.title} icon={f.icon} title={f.title}><p className="text-neutral-2">{f.text}</p></Card>)}</CardGrid>
          </Section>
          <Section title="숫자로 보면">
            <StatisticGrid label="서비스 숫자"><Statistic size="l" label="함께 쓰는 팀" value="1,200" unit="곳" /><Statistic size="l" label="회의가 줄어든 시간" value={3} unit="시간 / 주" info="석 달 넘게 쓴 팀에 물은 값의 가운데" /><Statistic size="l" label="다음 해에도 씀" value={94} unit="%" /></StatisticGrid>
          </Section>
          <Section title="자주 묻는 것">
            <div className="flex flex-col gap-space-12">{ASKS.map((x, i) => <Accordion key={x.q} title={x.q} defaultOpen={i === 0} flush><p className="pb-space-12 text-neutral-2">{x.a}</p></Accordion>)}</div>
          </Section>
        </div>
        <Hero tone="soft" title="오늘 바로 시작해 보세요" description="가입하고 팀을 부르는 데 3분이면 됩니다." actions={start} className="mt-space-layout-section" />
        <footer className="mt-space-layout-section border-t border-neutral-2 pt-space-24 text-caption-regular text-neutral-3"><Meta>{['서비스 이름', '이용 약관', '개인정보 처리 방침']}</Meta></footer>
      </main>
    </AppShell>
  );
}
