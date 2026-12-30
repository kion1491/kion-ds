'use client';
// 일정 — 일정 · 예약
// 언제: 날짜 위에서 일정을 보고 만든다
// 짜임: Page fill → Calendar
// 바꿀 것: EVENTS, defaultDate(지우면 오늘), 일정을 눌렀을 때 하는 일
// 틀: AppShell 안에
import { Plus } from 'lucide-react';
import { Button, Calendar, Page, toast, type CalendarEvent } from 'kion-ds';

const EVENTS: CalendarEvent[] = [
  { id: '1', title: '스프린트', start: '2026-12-14', end: '2026-12-23', color: 'blue' }, { id: '2', title: '배포', start: '2026-12-29', color: 'red' },
  { id: '3', title: '주간 회의', start: '2026-12-29', startTime: '10:00', endTime: '11:00', color: 'green' }, { id: '4', title: '송년회', start: '2026-12-30', startTime: '18:00', endTime: '20:00', color: 'orange', status: 'tentative' },
  { id: '5', title: '연말 휴가', start: '2026-12-30', end: '2027-01-02', color: 'pink' },
];

/** 일정 — 화면을 채우는 달력 */
export function Schedule() {
  return <Page title="일정" fill><Calendar label="팀 일정" className="md:min-h-0 md:flex-1" events={EVENTS} defaultDate="2026-12-29" onEventClick={(e) => toast(e.title)} onSlotClick={(date) => toast(`${date}에 일정을 만듭니다`)} actions={<Button><Plus />일정 추가</Button>} /></Page>;
}
