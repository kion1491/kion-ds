'use client';
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cn } from './cn.js';
import * as D from './date.js';
import { FOCUS, ON, SOFT, SOLID, type Color } from './styles.js';
import { Tooltip } from './tooltip.js';
import { useNow } from './use-now.js';
import { useNarrow } from './use-width.js';

export type TimetableRow = { id: string; name: string; /** 이름 아래 — "8명 · 화상 회의" */ description?: ReactNode };
export type TimetableEvent = {
  id: string;
  /** 어느 줄에 놓이는지 */
  rowId: string;
  title: string;
  /** 'HH:mm' */
  start: string;
  end: string;
  /** 비우면 내 것은 blue, 나머지는 gray */
  color?: Color;
  /** 내 것 — 진한 면으로 두드러진다 */
  mine?: boolean;
};

export type TimetableProps = {
  /** 무엇의 하루인지 — "12월 29일 회의실" */
  label: string;
  /** 회의실 · 사람 · 장비 */
  rows: TimetableRow[];
  /** 한 줄 안에서 서로 겹치지 않는 일정 */
  events: TimetableEvent[];
  /** 보일 시간 'HH:mm' */
  from?: string;
  to?: string;
  /** 한 칸의 분 */
  step?: 15 | 30 | 60;
  /** 'YYYY-MM-DD'. 오늘이면 지금 시각에 선이 보이고 그 자리로 옮겨 간다 */
  date?: string;
  /** 빈 칸을 누르면 */
  onSlotClick?: (slot: { rowId: string; start: string; end: string }) => void;
  /** 누를 수 없는 칸(지난 시간) */
  isSlotDisabled?: (slot: { rowId: string; start: string }) => boolean;
  onEventClick?: (event: TimetableEvent) => void;
  className?: string;
};

/** 여러 회의실이나 사람의 하루를 한눈에. 좁은 자리에서는 시간이 위에서 아래로 흐른다 */
export function Timetable({ label, rows, events, from = '09:00', to = '18:00', step = 30, date, onSlotClick, isSlotDisabled, onEventClick, className }: TimetableProps) {
  const now = useNow();
  const [box, narrow] = useNarrow<HTMLDivElement>(720);
  const first = D.minutes(from), last = D.minutes(to), total = last - first, count = Math.ceil(total / step);
  const part = (min: number) => `${(Math.min(total, Math.max(0, min - first)) / total) * 100}%`;
  const [at, setAt] = useState('0,0');
  const seen = Boolean(date) && now.today === date && now.minutes !== null && now.minutes >= first && now.minutes <= last;
  const line = useRef<HTMLSpanElement>(null);
  useEffect(() => { if (seen) line.current?.scrollIntoView({ block: narrow ? 'center' : 'nearest', inline: 'center' }); }, [seen, narrow]);

  const hours = Array.from({ length: count }, (_, i) => first + i * step).filter((m) => m % 60 === 0);
  const read = (min: number) => D.toTime(min);
  const busy = (rowId: string, start: number) => events.some((e) => e.rowId === rowId && D.minutes(e.start) < start + step && D.minutes(e.end) > start);
  const slots = rows.map((row, r) => Array.from({ length: count }, (_, c) => ({ key: `${r},${c}`, start: first + c * step, busy: busy(row.id, first + c * step) })));
  const free = slots.flat().filter((s) => !s.busy);
  const stop = free.some((s) => s.key === at) ? at : free[0]?.key;
  const keys = (e: KeyboardEvent<HTMLElement>) => {
    const cell = (e.target as HTMLElement).dataset.cell;
    const move = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[e.key];
    if (!cell || !move) return;
    e.preventDefault();
    // 세로로 흐르면 위아래가 시간이다
    const [dr, dc] = narrow ? [move[1], move[0]] : move;
    for (let [r, c] = cell.split(',').map(Number), n = 0; n < 200; n++) {
      r += dr; c += dc;
      const next = slots[r]?.[c];
      if (!next) return;
      const el = !next.busy && e.currentTarget.querySelector<HTMLElement>(`[data-cell="${r},${c}"]`);
      if (el) { setAt(next.key); el.focus(); return; }
    }
  };

  const cells = (row: TimetableRow, r: number) => slots[r].map((s, c) => {
    const start = read(s.start), end = read(Math.min(last, s.start + step));
    const place = narrow ? { insetBlockStart: part(s.start), blockSize: `${100 / count}%` } : { insetInlineStart: part(s.start), inlineSize: `${100 / count}%` };
    const edge = cn('absolute border-neutral-2', narrow ? 'inset-x-0 border-t' : 'inset-y-0 border-s', c === 0 && 'border-transparent', s.start % 60 !== 0 && 'border-dashed');
    if (!onSlotClick || s.busy) return <span key={c} aria-hidden="true" className={edge} style={place} />;
    const off = isSlotDisabled?.({ rowId: row.id, start });
    return (
      <button key={c} type="button" data-cell={s.key} tabIndex={s.key === stop ? 0 : -1} aria-disabled={off || undefined} aria-label={`${row.name}, ${start} ~ ${end}, ${off ? '고를 수 없음' : '비어 있음'}`} onFocus={() => setAt(s.key)}
        onClick={() => { if (!off) onSlotClick({ rowId: row.id, start, end }); }} className={cn(edge, off ? 'cursor-default bg-neutral-2' : 'cursor-pointer hover:bg-brand-3', 'outline-2 outline-transparent focus-visible:shadow-focus-in')} style={place} />
    );
  });
  const bars = (row: TimetableRow) => events.filter((e) => e.rowId === row.id && D.minutes(e.end) > first && D.minutes(e.start) < last).map((e) => {
    const a = D.minutes(e.start), b = D.minutes(e.end), color = e.color ?? (e.mine ? 'blue' : 'gray');
    const place = narrow ? { insetBlock: `calc(${part(a)} + 1px) calc(100% - ${part(b)} + 1px)` } : { insetInline: `calc(${part(a)} + 1px) calc(100% - ${part(b)} + 1px)` };
    const text = `${e.title}, ${e.start} ~ ${e.end}${e.mine ? ', 내 일정' : ''}`;
    const look = cn('@container absolute z-1 flex min-w-0 flex-col justify-center overflow-hidden rounded-4 text-start text-caption-regular forced-color-adjust-none', FOCUS, narrow ? 'inset-x-space-2 px-space-4' : 'inset-y-space-4 px-space-8', e.mine ? cn(SOLID[color], ON[color]) : SOFT[color], onEventClick && 'cursor-pointer');
    const inner = <><span className={cn('min-w-0', narrow ? 'line-clamp-2 wrap-anywhere' : 'truncate', e.mine ? 'text-caption-bold' : 'text-caption-medium')}>{e.title}</span>{!narrow && <span className="truncate tabular-nums">{e.start}<span className="@max-[104px]:hidden"> ~ {e.end}</span></span>}</>;
    return (
      <Tooltip key={e.id} content={text} side="top">
        {onEventClick ? <button type="button" aria-label={text} onClick={() => onEventClick(e)} className={look} style={place}>{inner}</button> : <span role="img" aria-label={text} className={look} style={place}>{inner}</span>}
      </Tooltip>
    );
  });
  const mark = (axis: 'x' | 'y') => seen && <span ref={line} aria-hidden="true" className={cn('pointer-events-none absolute z-2 bg-danger-1', axis === 'x' ? 'inset-y-0 w-space-2 -translate-x-1/2' : 'inset-x-0 h-space-2 -translate-y-1/2')} style={axis === 'x' ? { insetInlineStart: part(now.minutes!) } : { insetBlockStart: part(now.minutes!) }}><span className={cn('absolute size-space-8 rounded-full bg-danger-1', axis === 'x' ? 'top-0 left-1/2 -translate-x-1/2' : 'top-1/2 left-0 -translate-1/2')} /></span>;
  const shell = cn('min-w-0 rounded-8 border border-neutral-1 bg-neutral-1 text-body-regular text-neutral-1', className);

  if (narrow) return (
    <div ref={box} data-kion="timetable" role="group" aria-label={label} onKeyDown={keys} className={shell}>
      <div aria-hidden="true" className="sticky top-0 z-3 flex rounded-t-8 border-b border-neutral-1 bg-neutral-2 ps-space-48">
        {rows.map((row) => <span key={row.id} className="min-w-0 flex-1 border-s border-neutral-2 px-space-4 py-space-8 text-center text-caption-bold wrap-anywhere">{row.name}</span>)}
      </div>
      <div className="flex py-space-10">
        <div aria-hidden="true" className="relative w-space-48 flex-none text-caption-regular tabular-nums text-neutral-3">{hours.map((m) => <span key={m} className="absolute end-space-6 -translate-y-1/2" style={{ insetBlockStart: part(m) }}>{read(m)}</span>)}</div>
        <div className="relative flex min-w-0 flex-1" style={{ blockSize: `calc(var(--spacing-size-control-s) * ${count})` }}>
          {rows.map((row, r) => <div key={row.id} role="group" aria-label={row.name} className="relative min-w-0 flex-1 border-s border-neutral-2">{cells(row, r)}{bars(row)}</div>)}
          {mark('y')}
        </div>
      </div>
    </div>
  );
  return (
    <div ref={box} data-kion="timetable" role="group" aria-label={label} onKeyDown={keys} className={cn(shell, 'flex overflow-hidden')}>
      <div className="w-[176px] flex-none border-e border-neutral-1">
        <div className="h-size-list-m border-b border-neutral-1 bg-neutral-2" />
        {rows.map((row) => <div key={row.id} className="flex h-space-64 min-w-0 flex-col justify-center border-neutral-2 px-space-16 not-last:border-b"><span className="truncate text-body-bold">{row.name}</span>{row.description && <span className="truncate text-caption-regular text-neutral-3">{row.description}</span>}</div>)}
      </div>
      <div className="scroll-area min-w-0 flex-1 overflow-y-hidden">
        <div className="relative" style={{ minInlineSize: count * 44 }}>
          <div aria-hidden="true" className="relative h-size-list-m border-b border-neutral-1 bg-neutral-2 text-caption-medium tabular-nums text-neutral-2">{hours.map((m) => <span key={m} className="absolute inset-y-0 flex items-center border-s border-neutral-1 ps-space-6 first:border-transparent" style={{ insetInlineStart: part(m) }}>{read(m)}</span>)}</div>
          <div className="relative">
            {rows.map((row, r) => <div key={row.id} role="group" aria-label={row.name} className="relative h-space-64 border-neutral-2 not-last:border-b">{cells(row, r)}{bars(row)}</div>)}
            {mark('x')}
          </div>
        </div>
      </div>
    </div>
  );
}
