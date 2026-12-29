import type { CalendarEvent, GanttRow, TimetableEvent } from 'kion-ds';
import { fn, named } from '../jsx';

// 예시가 함께 쓰는 값. 코드에는 이름으로 적힌다
export const nothing = fn('() => {…}', () => undefined);
export const NAMES = ['김하늘', '이도윤', '박서준', '최지우', '정민서', '한유진', '오지호'];
export const PEOPLE = named('PEOPLE', NAMES.map((label) => ({ value: label, label })));
export const STATUS = named('STATUS', [{ value: 'todo', label: '요청' }, { value: 'doing', label: '진행' }, { value: 'done', label: '완료' }]);

export type Task = { id: string; name: string; status: '요청' | '진행' | '완료'; owner: string; due: string; cost: number; sub?: Task[] };
export const TONE = { 요청: 'sky', 진행: 'green', 완료: 'purple' } as const;
export const TASKS: Task[] = named('TASKS', [
  { id: '1', name: '토큰 정리하기', status: '완료', owner: '김하늘', due: '2026-12-10', cost: 120000 },
  { id: '2', name: '컴포넌트 옮기기', status: '진행', owner: '이도윤', due: '2026-12-29', cost: 980000, sub: [{ id: '2-1', name: '표시 컴포넌트', status: '완료', owner: '이도윤', due: '2026-12-20', cost: 300000 }, { id: '2-2', name: '데이터 컴포넌트', status: '진행', owner: '박서준', due: '2026-12-29', cost: 680000 }] },
  { id: '3', name: '지침 다시 쓰기', status: '요청', owner: '최지우', due: '2027-01-05', cost: 45000 },
  { id: '4', name: '카탈로그 화면 만들기', status: '요청', owner: '김하늘', due: '2027-01-12', cost: 210000 },
]);
export const EVENTS: CalendarEvent[] = named('EVENTS', [
  { id: 'a', title: '디자인 시스템 스프린트', start: '2026-12-14', end: '2026-12-23', color: 'blue' },
  { id: 'b', title: '주간 회의', start: '2026-12-29', startTime: '10:00', endTime: '11:00', color: 'green' },
  { id: 'c', title: '컴포넌트 검토', start: '2026-12-29', startTime: '10:30', endTime: '12:00', color: 'purple' },
  { id: 'd', title: '송년회', start: '2026-12-30', startTime: '18:00', endTime: '20:00', color: 'orange', status: 'tentative' },
  { id: 'e', title: '연말 휴가', start: '2026-12-30', end: '2027-01-02', color: 'pink' },
  { id: 'f', title: '배포', start: '2026-12-29', color: 'red' },
  { id: 'g', title: '점검', start: '2026-12-29', color: 'gray' },
  { id: 'h', title: '외부 미팅', start: '2026-12-29', startTime: '15:00', endTime: '15:30', color: 'mint', status: 'declined' },
]);
export const PLAN: GanttRow[] = named('PLAN', [
  { id: 'g1', name: '디자인', children: [{ id: 'g1a', name: '토큰 정리', start: '2026-12-14', end: '2026-12-18', color: 'purple', progress: 100 }, { id: 'g1b', name: '화면 그리기', start: '2026-12-17', end: '2026-12-28', color: 'green', progress: 70, late: true, note: '이틀 늦음' }] },
  { id: 'g2', name: '개발', children: [{ id: 'g2a', name: '컴포넌트', start: '2026-12-21', end: '2027-01-05', color: 'green', progress: 40 }, { id: 'g2b', name: '검사', start: '2027-01-04', end: '2027-01-08', color: 'sky', progress: 0 }] },
]);
export const ROOMS = named('ROOMS', [{ id: 'han', name: '한강', description: '8명 · 화상 회의' }, { id: 'nam', name: '남산', description: '4명' }, { id: 'buk', name: '북악', description: '12명 · 큰 화면' }]);
export const BOOKED: TimetableEvent[] = named('BOOKED', [
  { id: 'r1', rowId: 'han', title: '주간 회의', start: '10:00', end: '11:00' }, { id: 'r2', rowId: 'han', title: '디자인 검토', start: '14:00', end: '15:30', mine: true },
  { id: 'r3', rowId: 'nam', title: '면접', start: '11:00', end: '12:00' }, { id: 'r4', rowId: 'buk', title: '전사 공유', start: '09:30', end: '11:30' }, { id: 'r5', rowId: 'buk', title: '고객 미팅', start: '15:00', end: '16:00' },
]);
export const WEEKS = ['1주', '2주', '3주', '4주', '5주'];
export const TWO = named('SERIES', [{ name: '요청', values: [40, 62, 55, 71, 48] }, { name: '처리', values: [32, 50, 58, 64, 75] }]);
/** 색 면으로 만든 작은 그림 — 사진 자리 */
const shot = (a: string, b: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320"><rect width="320" height="320" fill="${a}"/><circle cx="110" cy="120" r="46" fill="${b}"/><path d="M0 320 130 190l70 70 50-46 70 70v36z" fill="${b}"/></svg>`)}`;
export const PHOTOS = named('photos', [['p1', '앞모습', '#dbe7f6', '#7ea6d9'], ['p2', '옆모습', '#dff1e4', '#7fbf95'], ['p3', '뒷모습', '#fbe9d6', '#e2a66a'], ['p4', '상자', '#eee3f7', '#a986cf']].map(([id, name, a, b]) => ({ id, name, src: shot(a, b) })));
