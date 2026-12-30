'use client';
// 회의실 예약 — 일정 · 예약
// 언제: 여러 회의실 · 장비 · 사람의 하루에서 빈 시간을 잡는다
// 짜임: StatisticGrid → Legend + Timetable → Dialog
// 바꿀 것: ROOMS, BOOKED, date, 예약을 저장하는 일(save)
// 틀: AppShell 안에
import { useState } from 'react';
import {
  Button, Dialog, DialogClose, Form, Legend, NumberField, Page, Section, Statistic, StatisticGrid, TextField, Timetable, toast, type TimetableEvent,
} from 'kion-ds';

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
