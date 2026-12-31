'use client';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button, IconButton } from './button.js';
import { cn } from './cn.js';
import * as D from './date.js';
import { Popover } from './popover.js';
import { SegmentedControl } from './segmented-control.js';
import { FOCUS, INK, LINE, ON, SOLID, SOLID_HOVER, type Color } from './styles.js';
import { useNow } from './use-now.js';
import { useNarrow } from './use-width.js';

export type CalendarEvent = {
  id: string;
  title: string;
  /** 'YYYY-MM-DD' */
  start: string;
  /** 마지막 날(그날까지). 하루면 비운다 */
  end?: string;
  /** 'HH:mm'. 없으면 종일 */
  startTime?: string;
  endTime?: string;
  color?: Color;
  /** tentative 아직 답하지 않음 · declined 참석 안 함 */
  status?: 'tentative' | 'declined';
};

export type CalendarView = 'month' | 'week' | 'day';

export type CalendarProps = {
  /** 무엇의 달력인지 */
  label: string;
  events: CalendarEvent[];
  view?: CalendarView;
  defaultView?: CalendarView;
  onViewChange?: (view: CalendarView) => void;
  /** 보고 있는 날. 이 날이 든 달 · 주를 보인다 */
  date?: string;
  defaultDate?: string;
  onDateChange?: (date: string) => void;
  onEventClick?: (event: CalendarEvent) => void;
  /** 날짜 칸을 누르면(일정 만들기). 시간표에서는 시각도 준다 */
  onSlotClick?: (date: string, time?: string) => void;
  /** 도구 막대 오른쪽 끝 */
  actions?: ReactNode;
  /** 높이를 준다(h-…). 적지 않으면 내용만큼 */
  className?: string;
};

const HOUR = 48;
const last = (e: CalendarEvent) => (e.end && e.end > e.start ? e.end : e.start);
const inDay = (e: CalendarEvent) => Boolean(e.startTime) && last(e) === e.start;
const until = (e: CalendarEvent) => Math.max(D.minutes(e.startTime!) + 30, e.endTime ? D.minutes(e.endTime) : D.minutes(e.startTime!) + 60);
const CELL = 'min-w-0 flex-1 border-neutral-2';

/** 날짜 위에 놓인 일정을 본다. 좁은 자리의 월 보기는 점으로 줄고, 고른 날의 일정이 아래에 나온다. 날짜를 고르는 것은 DateField, 기간을 견주는 것은 GanttChart */
export function Calendar({ label, events, view, defaultView = 'month', onViewChange, date, defaultDate, onDateChange, onEventClick, onSlotClick, actions, className }: CalendarProps) {
  const now = useNow();
  const [box, small] = useNarrow<HTMLElement>(560);
  const [ownView, setOwnView] = useState(defaultView);
  const [ownDate, setOwnDate] = useState(() => defaultDate ?? D.today());
  const shown = view ?? ownView, at = date ?? ownDate;
  const setDate = (d: string) => { setOwnDate(d); onDateChange?.(d); };
  const move = (n: number) => setDate(shown === 'month' ? D.addMonths(at, n) : D.addDays(at, n * (shown === 'week' ? 7 : 1)));
  const unit = { month: '달', week: '주', day: '날' }[shown];
  const from = D.startOfWeek(at);
  const title = shown === 'day' ? D.readDate(at) : shown === 'week' && D.month(from) !== D.month(D.addDays(from, 6)) ? `${D.year(from)}년 ${D.month(from)}월 – ${D.month(D.addDays(from, 6))}월` : `${D.year(at)}년 ${D.month(at)}월`;
  const shared = { events, today: now.today, onEventClick, onSlotClick };
  return (
    <section ref={box} data-kion="calendar" aria-label={label} className={cn('flex min-w-0 flex-col gap-space-16', className)}>
      <div className="flex flex-none flex-wrap items-center gap-space-8">
        <IconButton label={`이전 ${unit}`} size="s" onClick={() => move(-1)}><ChevronLeft /></IconButton>
        <h2 aria-live="polite" className="text-heading-4-bold text-neutral-1">{title}</h2>
        <IconButton label={`다음 ${unit}`} size="s" onClick={() => move(1)}><ChevronRight /></IconButton>
        <div className="ms-auto flex flex-wrap items-center gap-space-gap-control-m">
          <SegmentedControl label="보기" size="m" options={[{ value: 'month', label: '월' }, { value: 'week', label: '주' }, { value: 'day', label: '일' }]} value={shown} onValueChange={(next) => { setOwnView(next); onViewChange?.(next); }} />
          <Button variant="secondary" onClick={() => setDate(D.today())}>오늘</Button>
          {actions}
        </div>
      </div>
      {shown === 'month' && small ? <CompactMonth at={at} onDate={setDate} {...shared} /> : shown === 'month' ? <Month at={at} {...shared} /> : <TimeGrid dates={shown === 'week' ? D.days(from, 7) : [at]} minutes={now.minutes} {...shared} />}
    </section>
  );
}

type Shared = { events: CalendarEvent[]; today: string; onEventClick?: (event: CalendarEvent) => void; onSlotClick?: (date: string, time?: string) => void };

/** 한 주(또는 하루)에 걸친 일정을 겹치지 않는 줄에 놓는다 */
function lanes(events: CalendarEvent[], dates: string[]) {
  const first = dates[0], end = dates[dates.length - 1];
  const taken: string[] = [];
  return events
    .filter((e) => e.start <= end && last(e) >= first)
    .sort((a, b) => a.start.localeCompare(b.start) || last(b).localeCompare(last(a)) || (a.startTime ?? '').localeCompare(b.startTime ?? ''))
    .map((event) => {
      const s = event.start < first ? first : event.start, e = last(event) > end ? end : last(event);
      let lane = taken.findIndex((until) => until < s);
      if (lane < 0) lane = taken.length;
      taken[lane] = e;
      return { event, lane, col: D.diffDays(first, s), span: D.diffDays(s, e) + 1, before: event.start < first, after: last(event) > end };
    });
}

const tone = (d: string) => ['text-palette-red-2', '', '', '', '', '', 'text-palette-blue-1'][D.weekday(d)];

function DateMark({ date, today, dim }: { date: string; today: string; dim?: boolean }) {
  return <time dateTime={date} className={cn('inline-flex size-space-24 flex-none items-center justify-center rounded-full text-body-regular text-neutral-1', tone(date), dim && 'text-neutral-3', date === today && 'bg-brand-1 text-body-medium text-inverse-1 forced-color-adjust-none')}>{D.day(date)}</time>;
}

function Month({ at, events, today, onEventClick, onSlotClick }: Shared & { at: string }) {
  const first = D.startOfWeek(D.startOfMonth(at));
  const rows = Math.ceil((D.weekday(D.startOfMonth(at)) + D.lastDay(D.year(at), D.month(at))) / 7);
  const weeks = Array.from({ length: rows }, (_, w) => D.days(D.addDays(first, w * 7), 7));
  const body = useRef<HTMLDivElement>(null);
  const [fits, setFits] = useState(3);
  useEffect(() => {
    const row = body.current!.querySelector<HTMLElement>('[data-week]')!;
    const read = () => setFits(Math.max(1, Math.floor((row.clientHeight - 36) / 22)));
    read();
    const size = new ResizeObserver(read);
    size.observe(row);
    return () => size.disconnect();
  }, [rows]);
  return (
    <div ref={body} className="scroll-area flex min-h-0 flex-1 flex-col rounded-8 border border-neutral-2 bg-neutral-1">
      <div className="box-border flex h-space-32 min-w-[560px] flex-none border-b border-neutral-1">
        {weeks[0].map((d) => <span key={d} className={cn('flex flex-1 items-center justify-center text-caption-medium text-neutral-3', tone(d))}>{D.WEEKDAYS[D.weekday(d)]}</span>)}
      </div>
      {weeks.map((dates) => {
        const placed = lanes(events, dates);
        return (
          <div key={dates[0]} data-week="" className="relative flex min-h-[122px] min-w-[560px] flex-1 border-neutral-2 not-last:border-b">
            {dates.map((d, i) => {
              const here = placed.filter((p) => p.col <= i && p.col + p.span > i);
              const over = Math.max(-1, ...here.map((p) => p.lane)) >= fits;
              const hidden = over ? here.filter((p) => p.lane >= fits - 1) : [];
              return (
                <div key={d} onClick={onSlotClick && ((e) => { if (e.target === e.currentTarget) onSlotClick(d); })} className={cn(CELL, 'flex flex-col items-start justify-between p-space-4 not-last:border-e', [0, 6].includes(D.weekday(d)) && 'bg-neutral-2', d === today && 'bg-brand-3', onSlotClick && 'cursor-pointer')}>
                  {onSlotClick ? <button type="button" aria-label={`${D.readDate(d)}에 일정 만들기`} onClick={() => onSlotClick(d)} className={cn('cursor-pointer rounded-full', FOCUS)}><DateMark date={d} today={today} dim={D.month(d) !== D.month(at)} /></button> : <DateMark date={d} today={today} dim={D.month(d) !== D.month(at)} />}
                  {hidden.length > 0 && (
                    <Popover title={D.formatDate(d)} closable trigger={<button type="button" aria-label={`${D.readDate(d)} 일정 ${hidden.length}개 더 보기`} className={cn('relative z-1 cursor-pointer rounded-4 px-space-4 text-caption-regular text-neutral-2 hover:bg-neutral-1-hover active:bg-neutral-1-pressed', FOCUS)}>+{hidden.length}</button>}>
                      <div className="flex flex-col gap-space-2">{here.map((p) => <Event key={p.event.id} event={p.event} onClick={onEventClick} className="mx-0" />)}</div>
                    </Popover>
                  )}
                </div>
              );
            })}
            <div className="pointer-events-none absolute inset-x-0 top-space-32 grid auto-rows-[20px] grid-cols-7 gap-y-space-2">
              {placed.filter((p) => {
                for (let i = p.col; i < p.col + p.span; i += 1) {
                  const over = Math.max(...placed.filter((q) => q.col <= i && q.col + q.span > i).map((q) => q.lane)) >= fits;
                  if (p.lane >= (over ? fits - 1 : fits)) return false;
                }
                return true;
              }).map((p) => <Event key={p.event.id} event={p.event} before={p.before} after={p.after} onClick={onEventClick} className="pointer-events-auto" style={{ gridColumn: `${p.col + 1} / span ${p.span}`, gridRow: p.lane + 1 }} />)}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** 좁은 자리의 한 달 — 날짜 아래 점, 고른 날의 일정은 아래 목록 */
function CompactMonth({ at, onDate, events, today, onEventClick, onSlotClick }: Shared & { at: string; onDate: (date: string) => void }) {
  const first = D.startOfWeek(D.startOfMonth(at));
  const rows = Math.ceil((D.weekday(D.startOfMonth(at)) + D.lastDay(D.year(at), D.month(at))) / 7);
  const on = (d: string) => events.filter((e) => e.start <= d && last(e) >= d).sort((a, b) => (a.startTime ?? '').localeCompare(b.startTime ?? ''));
  const list = on(at);
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-space-16">
      <div className="flex-none rounded-8 border border-neutral-2 bg-neutral-1 p-space-4">
        <div aria-hidden="true" className="grid grid-cols-7">{D.WEEKDAYS.map((w, i) => <span key={w} className={cn('py-space-4 text-center text-caption-medium text-neutral-3', i === 0 && 'text-palette-red-2', i === 6 && 'text-palette-blue-1')}>{w}</span>)}</div>
        <div className="grid grid-cols-7">
          {D.days(first, rows * 7).map((d) => {
            const here = on(d);
            return (
              <button key={d} type="button" aria-label={`${D.readDate(d)}, 일정 ${here.length}개`} aria-pressed={d === at} onClick={() => onDate(d)} className={cn('flex h-space-48 cursor-pointer flex-col items-center gap-space-4 rounded-4 pt-space-4 hover:bg-neutral-1-hover', FOCUS, d === at && 'bg-brand-selected hover:bg-brand-selected-hover')}>
                <DateMark date={d} today={today} dim={D.month(d) !== D.month(at)} />
                <span className="flex gap-space-2">{here.slice(0, 3).map((e) => <span key={e.id} className={cn('size-space-6 rounded-full bg-current forced-color-adjust-none', INK[e.color ?? 'blue'])} />)}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div role="group" aria-label={`${D.readDate(at)} 일정`} className="flex min-w-0 flex-col gap-space-8">
        <div className="flex min-h-size-control-s items-center justify-between"><h3 className="text-body-bold text-neutral-1">{D.formatDate(at)}</h3>{onSlotClick && <Button variant="ghost" size="s" onClick={() => onSlotClick(at)}>일정 만들기</Button>}</div>
        {list.length ? list.map((e) => <Event key={e.id} event={e} onClick={onEventClick} className="mx-0 h-size-list-m px-space-12 text-body-regular" />) : <p className="text-body-regular text-neutral-3">일정이 없습니다.</p>}
      </div>
    </div>
  );
}

function TimeGrid({ dates, minutes, events, today, onEventClick, onSlotClick }: Shared & { dates: string[]; minutes: number | null }) {
  const body = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => { body.current!.scrollTop = 8 * HOUR; }, []);
  const allDay = lanes(events.filter((e) => !inDay(e)), dates);
  const deep = Math.max(0, ...allDay.map((p) => p.lane + 1));
  return (
    <div ref={body} className="scroll-area relative flex max-h-[640px] min-h-0 flex-1 flex-col rounded-8 border border-neutral-2 bg-neutral-1">
      <div className={cn('sticky top-0 z-4 flex-none bg-neutral-1', dates.length > 1 && 'min-w-[616px]')}>
        <div className="flex h-space-32 border-b border-neutral-1">
          <span className="w-[56px] flex-none" />
          {dates.map((d) => <span key={d} className={cn('flex min-w-0 flex-1 items-center justify-center gap-space-4 text-caption-medium text-neutral-3', tone(d))}>{D.WEEKDAYS[D.weekday(d)]}<DateMark date={d} today={today} /></span>)}
        </div>
        <div className="flex border-b border-neutral-3">
          <span className="flex w-[56px] flex-none items-center justify-center border-e border-neutral-2 text-caption-regular text-neutral-3">종일</span>
          <div className="relative flex min-w-0 flex-1" style={{ minHeight: Math.max(48, deep * 22 + 8) }}>
            {dates.map((d) => <div key={d} onClick={onSlotClick && (() => onSlotClick(d))} className={cn(CELL, 'not-last:border-e', [0, 6].includes(D.weekday(d)) && 'bg-neutral-2', d === today && 'bg-brand-3')} />)}
            <div className="pointer-events-none absolute inset-x-0 top-space-4 grid auto-rows-[20px] gap-y-space-2" style={{ gridTemplateColumns: `repeat(${dates.length}, minmax(0, 1fr))` }}>
              {allDay.map((p) => <Event key={p.event.id} event={p.event} before={p.before} after={p.after} onClick={onEventClick} className="pointer-events-auto" style={{ gridColumn: `${p.col + 1} / span ${p.span}`, gridRow: p.lane + 1 }} />)}
            </div>
          </div>
        </div>
      </div>
      <div ref={grid} className={cn('relative flex flex-none', dates.length > 1 && 'min-w-[616px]')}>
        <div aria-hidden="true" className="w-[56px] flex-none border-e border-neutral-2">
          {Array.from({ length: 24 }, (_, h) => <div key={h} className="h-space-48 pt-space-4 pe-space-8 text-end text-caption-regular text-neutral-3">{D.toTime(h * 60)}</div>)}
        </div>
        {dates.map((d) => (
          <div key={d} role="group" aria-label={D.readDate(d)} className={cn('relative min-w-0 flex-1 border-neutral-2 not-last:border-e', [0, 6].includes(D.weekday(d)) && 'bg-neutral-2', d === today && 'bg-brand-3')}>
            {Array.from({ length: 24 }, (_, h) => <div key={h} onClick={onSlotClick && (() => onSlotClick(d, D.toTime(h * 60)))} className={cn('h-space-48 border-neutral-2 not-last:border-b', onSlotClick && 'cursor-pointer')} />)}
            {beside(events.filter((e) => inDay(e) && e.start === d)).map(({ event, col, of }) => {
              const s = D.minutes(event.startTime!), len = until(event) - s;
              return <Event key={event.id} block event={event} onClick={onEventClick} short={len < 60} style={{ top: (s / 60) * HOUR + 2, height: (len / 60) * HOUR - 4, insetInlineStart: `calc(${(col / of) * 100}% + 4px)`, width: `calc(${100 / of}% - ${col === of - 1 ? 12 : 6}px)` }} />;
            })}
          </div>
        ))}
        {minutes !== null && dates.includes(today) && <span aria-hidden="true" className="pointer-events-none absolute start-[56px] end-0 z-3 h-space-2 -translate-y-1/2 bg-brand-1 forced-color-adjust-none before:absolute before:-start-space-4 before:top-1/2 before:size-space-8 before:-translate-y-1/2 before:rounded-full before:border-2 before:border-brand-1 before:bg-neutral-1" style={{ top: (minutes / 60) * HOUR }} />}
      </div>
    </div>
  );
}

/** 시간이 겹치는 일정을 옆으로 나란히 */
function beside(list: CalendarEvent[]) {
  const out: { event: CalendarEvent; col: number; of: number }[] = [];
  let group: typeof out = [], ends: number[] = [];
  const close = () => { group.forEach((g) => { g.of = ends.length; }); out.push(...group); group = []; ends = []; };
  for (const event of [...list].sort((a, b) => a.startTime!.localeCompare(b.startTime!) || until(b) - until(a))) {
    const s = D.minutes(event.startTime!);
    if (ends.every((e) => e <= s)) close();
    let col = ends.findIndex((e) => e <= s);
    if (col < 0) col = ends.length;
    ends[col] = until(event);
    group.push({ event, col, of: 1 });
  }
  close();
  return out;
}

function Event({ event, before, after, block, short, onClick, className, style }: { event: CalendarEvent; before?: boolean; after?: boolean; block?: boolean; short?: boolean; onClick?: (event: CalendarEvent) => void; className?: string; style?: CSSProperties }) {
  const { title, color = 'blue', status, startTime, endTime } = event;
  const dot = !block && inDay(event);
  const hollow = Boolean(status);
  const time = startTime && <span className={cn('whitespace-nowrap', block ? 'min-w-0 truncate' : 'flex-none', (dot || hollow) && 'text-neutral-2')}>{block && endTime ? `${startTime} – ${endTime}` : startTime}</span>;
  const when = `${D.readDate(event.start)}${startTime ? ` ${startTime}` : ''}${last(event) !== event.start ? ` ~ ${D.readDate(last(event))}` : ''}${endTime ? ` ~ ${endTime}` : ''}`;
  return (
    <button
      type="button" title={title} aria-label={`${title}, ${when}${status ? (status === 'tentative' ? ', 답하지 않음' : ', 참석 안 함') : ''}`} onClick={() => onClick?.(event)} style={style}
      className={cn('flex min-w-0 cursor-pointer rounded-4 text-start text-caption-regular transition-colors forced-color-adjust-none focus-visible:z-2', FOCUS,
        block ? cn('absolute z-1 overflow-hidden px-space-6', short ? 'items-center gap-space-4' : 'flex-col py-space-4') : 'mx-space-4 me-space-8 h-space-20 items-center gap-space-4 px-space-6',
        before && 'ms-0 rounded-s-none', after && 'me-0 rounded-e-none',
        dot ? 'text-neutral-1 hover:bg-neutral-1-hover' : hollow ? cn('border bg-neutral-1 px-[5px] text-neutral-1 hover:bg-neutral-1-hover', LINE[color]) : cn(SOLID[color], SOLID_HOVER[color], ON[color]), className)}
    >
      {dot && <span aria-hidden="true" className={cn('size-space-8 flex-none rounded-full', hollow ? cn('border-2', LINE[color]) : cn('bg-current', INK[color]))} />}
      {!block && time}
      <span className={cn('min-w-0 truncate', status === 'declined' && 'text-caption-strikethrough')}>{title}</span>
      {block && time}
    </button>
  );
}
