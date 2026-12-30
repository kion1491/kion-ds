'use client';
// 요금제 — 소개 · 결제
// 언제: 몇 가지 가운데 하나를 권하며 고르게 한다
// 짜임: Hero → CardGrid → Card highlight
// 바꿀 것: PLANS, 권하는 것(best)
// 틀: AppShell 안에
import { useState } from 'react';
import { Check } from 'lucide-react';
import { Button, Card, CardGrid, Hero, Page, Section, SegmentedControl, Statistic } from 'kion-ds';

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
