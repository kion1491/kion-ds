'use client';
// 상담 예약 — 일정 · 예약
// 언제: 손님이 진료 · 상담 · 미용처럼 한 자리의 날과 시간을 잡는다
// 짜임: Page width="post" → RadioGroup(무엇) → ChipGroup(날) → ChipGroup(시간) → 요약과 버튼 하나
// 바꿀 것: SERVICES, 고를 수 있는 날(DAYS), 찬 시간(FULL), 예약을 보내는 일(book)
// 틀: AppShell 안에
import { useState } from 'react';
import { CalendarDays, CalendarPlus } from 'lucide-react';
import { Button, ButtonGroup, Chip, ChipGroup, DescriptionItem, DescriptionList, Page, Radio, RadioGroup, Section, toast } from 'kion-ds';

const SERVICES = [{ value: 'first', label: '처음 상담', time: 30 }, { value: 'again', label: '다시 상담', time: 20 }, { value: 'long', label: '깊은 상담', time: 60 }];
const DAYS = [{ value: '2026-12-29', label: '오늘' }, { value: '2026-12-30', label: '30일 (수)' }, { value: '2026-12-31', label: '31일 (목)' }, { value: '2027-01-02', label: '2일 (토)' }, { value: '2027-01-04', label: '4일 (월)' }];
const TIMES = { 오전: ['09:30', '10:00', '10:30', '11:00', '11:30'], 오후: ['13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00'] };
const FULL: Record<string, string[]> = { '2026-12-29': ['09:30', '10:00', '10:30', '11:00', '13:00', '14:00'], '2026-12-30': ['10:00', '15:30'], '2026-12-31': ['13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00'] };

/** 날과 시간 고르기 — 날을 바꾸면 고른 시간은 풀린다 */
export function Booking() {
  const [service, setService] = useState('first');
  const [day, setDay] = useState('2026-12-30');
  const [time, setTime] = useState<string | null>(null);
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);
  const what = SERVICES.find((s) => s.value === service)!;
  const book = () => { setTried(true); if (time) setDone(true); };
  const summary = <DescriptionList divided><DescriptionItem label="상담">{`${what.label} (${what.time}분)`}</DescriptionItem><DescriptionItem label="날과 시간">{time ? `${day} ${time}` : '—'}</DescriptionItem><DescriptionItem label="곳">본점 2층</DescriptionItem></DescriptionList>;

  if (done) return (
    <Page title="예약했습니다" description="하루 전에 문자로 다시 알려 드립니다." width="post">
      <div className="flex flex-col gap-space-24">{summary}<ButtonGroup align="left"><Button onClick={() => toast('달력에 넣었습니다')}><CalendarPlus />달력에 넣기</Button><Button variant="secondary" onClick={() => { setDone(false); setTime(null); setTried(false); }}>시간 바꾸기</Button></ButtonGroup></div>
    </Page>
  );
  return (
    <Page title="상담 예약" width="post">
      <Section title="무엇을 상담할까요?"><RadioGroup label="상담" hideLabel value={service} onValueChange={setService}>{SERVICES.map((s) => <Radio key={s.value} value={s.value}>{`${s.label} (${s.time}분)`}</Radio>)}</RadioGroup></Section>
      <Section title="언제 오시나요?" description="1월 1일과 일요일은 쉽니다">
        <div className="flex flex-col gap-space-20">
          <ChipGroup label="날" value={day} onValueChange={(next) => { if (next) { setDay(next); setTime(null); } }}>{DAYS.map((d) => <Chip key={d.value} value={d.value} icon={<CalendarDays />}>{d.label}</Chip>)}</ChipGroup>
          {Object.entries(TIMES).map(([half, list]) => (
            <div key={half} className="flex flex-col gap-space-8">
              <h3 className="text-body-medium">{half}</h3>
              <ChipGroup label={`${half} 시간`} value={time ?? ''} onValueChange={(next) => setTime(next || null)}>{list.map((t) => <Chip key={t} value={t} disabled={FULL[day]?.includes(t)}>{t}</Chip>)}</ChipGroup>
            </div>
          ))}
          <p role="status" className={tried && !time ? 'text-danger-1' : 'text-caption-regular text-neutral-3'}>{tried && !time ? '시간을 고르지 않았습니다. 빈 시간 하나를 눌러 주세요.' : '흐린 시간은 이미 찼습니다.'}</p>
        </div>
      </Section>
      <Section title="확인"><div className="flex flex-col gap-space-24">{summary}<Button size="l" className="w-full" onClick={book}>예약하기</Button></div></Section>
    </Page>
  );
}
