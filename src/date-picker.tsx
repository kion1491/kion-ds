'use client';
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode, type RefObject } from 'react';
import { Popover } from '@base-ui/react/popover';
import { Calendar as CalendarIcon, ChevronDown, ChevronLeft, ChevronRight, Clock, X } from 'lucide-react';
import { IconButton, SizeContext } from './button.js';
import { cn } from './cn.js';
import * as D from './date.js';
import { useNow } from './use-now.js';
import { fieldBox, FieldFrame, INPUT, type FieldFrameProps, type FieldSize } from './field.js';
import { ITEM } from './menu.js';
import { FOCUS_IN, POPUP } from './styles.js';

export type DateRangeValue = { start: string | null; end: string | null };

/** 고를 수 있는 날 */
type Limits = { /** 이 날부터 */ min?: string; /** 이 날까지 */ max?: string; /** 이 날은 못 고른다 */ isDisabled?: (date: string) => boolean };

const DAY = cn('relative inline-flex cursor-pointer items-center justify-center rounded-4 text-body-regular text-neutral-1 hover:bg-neutral-1-hover aria-[current=date]:shadow-today disabled:pointer-events-none disabled:text-neutral-disabled', FOCUS_IN);

export type DatePickerCalendarProps = Limits & {
  /** 고른 날. 기간이면 { start, end } */
  value: string | null | DateRangeValue;
  onPick: (date: string) => void;
  /** 달력 아래 — TimeField */
  footer?: ReactNode;
  className?: string;
};

/** 펼쳐 놓은 달력. 필드에서 열리는 것은 DateField */
export function DatePickerCalendar({ value, onPick, min, max, isDisabled, footer, className }: DatePickerCalendarProps) {
  const range = value && typeof value === 'object' ? value : null;
  const start = range ? range.start : (value as string | null);
  const end = range ? range.end : null;
  const now = useNow().today;
  const [cursor, setCursor] = useState(start ?? D.today());
  const [months, setMonths] = useState(false);
  const grid = useRef<HTMLDivElement>(null);
  const follow = useRef(false);

  // 화살표로 옮겼을 때만 포커스가 따라간다
  useEffect(() => { if (follow.current) { follow.current = false; grid.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus(); } });

  const off = (d: string) => Boolean((min && d < min) || (max && d > max) || isDisabled?.(d));
  const keys = (e: KeyboardEvent) => {
    const step: Record<string, () => string> = months
      ? { ArrowLeft: () => D.addMonths(cursor, -1), ArrowRight: () => D.addMonths(cursor, 1), ArrowUp: () => D.addMonths(cursor, -3), ArrowDown: () => D.addMonths(cursor, 3), PageUp: () => D.addMonths(cursor, -12), PageDown: () => D.addMonths(cursor, 12) }
      : {
        ArrowLeft: () => D.addDays(cursor, -1), ArrowRight: () => D.addDays(cursor, 1), ArrowUp: () => D.addDays(cursor, -7), ArrowDown: () => D.addDays(cursor, 7),
        Home: () => D.startOfWeek(cursor), End: () => D.addDays(D.startOfWeek(cursor), 6),
        PageUp: () => D.addMonths(cursor, e.shiftKey ? -12 : -1), PageDown: () => D.addMonths(cursor, e.shiftKey ? 12 : 1),
      };
    if (step[e.key]) { e.preventDefault(); follow.current = true; setCursor(step[e.key]()); }
  };
  const move = (n: number) => setCursor(D.addMonths(cursor, months ? n * 12 : n));
  const first = D.startOfWeek(D.startOfMonth(cursor));
  const title = (text: string) => (
    <button type="button" aria-expanded={months} onClick={() => setMonths(!months)} className={cn('group/title inline-flex h-size-control-s cursor-pointer items-center gap-space-gap-icon-s rounded-4 px-space-inset-control-s text-caption-medium whitespace-nowrap text-neutral-2 hover:bg-neutral-1-hover aria-expanded:bg-neutral-1-hover', FOCUS_IN)}>
      {text}<ChevronDown aria-hidden="true" className="size-space-12 group-aria-expanded/title:rotate-180" />
    </button>
  );

  return (
    <div data-kion="date-picker-calendar" className={cn('flex flex-col gap-space-8 text-body-regular text-neutral-1', className)}>
      <div className="flex items-center justify-between">
        <IconButton label={months ? '지난해' : '지난달'} variant="ghost" size="s" onClick={() => move(-1)}><ChevronLeft /></IconButton>
        <div className="flex min-w-0 items-center">{title(`${D.year(cursor)}년`)}{title(`${D.month(cursor)}월`)}</div>
        <IconButton label={months ? '다음 해' : '다음 달'} variant="ghost" size="s" onClick={() => move(1)}><ChevronRight /></IconButton>
      </div>
      {months ? (
        <div ref={grid} role="grid" aria-label={`${D.year(cursor)}년`} onKeyDown={keys} className="flex flex-col gap-space-4">
          {[0, 3, 6, 9].map((r) => (
            <div key={r} role="row" className="grid grid-cols-3 gap-x-space-8">
              {[1, 2, 3].map((c) => {
                const m = r + c, on = m === D.month(cursor);
                return (
                  <div key={m} role="gridcell" aria-selected={on} className="flex">
                    <button type="button" tabIndex={on ? 0 : -1} onClick={() => { follow.current = true; setCursor(D.addMonths(cursor, m - D.month(cursor))); setMonths(false); }} className={cn(DAY, 'h-size-control-l w-full', on && 'bg-brand-1 text-inverse-1 hover:bg-brand-1-hover')}>{m}월</button>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      ) : (
        <div ref={grid} role="grid" aria-label={`${D.year(cursor)}년 ${D.month(cursor)}월`} onKeyDown={keys} className="flex flex-col gap-space-8">
          <div role="row" className="grid grid-cols-[repeat(7,minmax(var(--spacing-size-control-s),1fr))]">
            {D.WEEKDAYS.map((w) => <span key={w} role="columnheader" aria-label={`${w}요일`} className="text-center text-caption-regular text-neutral-3">{w}</span>)}
          </div>
          <div role="rowgroup" className="flex flex-col gap-space-4">
            {[0, 1, 2, 3, 4, 5].map((w) => (
              <div key={w} role="row" className="grid grid-cols-[repeat(7,minmax(var(--spacing-size-control-s),1fr))]">
                {D.days(D.addDays(first, w * 7), 7).map((d) => {
                  const edge = d === start || d === end;
                  const middle = Boolean(start && end && d > start && d < end);
                  const band = Boolean(start && end && start !== end && (edge || middle));
                  const out = D.month(d) !== D.month(cursor);
                  return (
                    <div key={d} role="gridcell" aria-selected={edge || middle} className={cn('relative flex justify-center', band && 'before:absolute before:inset-0 before:bg-brand-selected', band && d === start && 'before:left-1/2', band && d === end && 'before:right-1/2')}>
                      <button
                        type="button" aria-label={D.readDate(d)} aria-current={d === now ? 'date' : undefined} disabled={off(d) && d !== cursor} aria-disabled={off(d) || undefined} tabIndex={d === cursor ? 0 : -1}
                        onClick={() => { if (!off(d)) { setCursor(d); onPick(d); } }}
                        className={cn(DAY, 'size-size-control-s', out && 'text-neutral-3', middle && 'hover:bg-brand-selected-hover', off(d) ? 'cursor-default text-neutral-disabled hover:bg-transparent' : edge && 'bg-brand-1 text-inverse-1 hover:bg-brand-1-hover')}
                      >
                        {D.day(d)}
                      </button>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      )}
      {footer && <div className="flex flex-col border-t border-neutral-2 pt-space-12 *:w-0 *:min-w-full">{footer}</div>}
    </div>
  );
}

const CLEAR = 'relative z-1 hidden group-focus-within/field:inline-flex group-hover/field:inline-flex group-has-aria-expanded/field:inline-flex pointer-coarse:inline-flex';
const TRIGGER = 'flex h-full min-w-0 flex-1 cursor-pointer items-center gap-[inherit] text-start outline-none';

function CalendarPopup({ label, anchor, ...calendar }: DatePickerCalendarProps & { label: string; anchor?: RefObject<HTMLElement | null> }) {
  const popup = useRef<HTMLDivElement>(null);
  return (
    <Popover.Portal>
      <Popover.Positioner anchor={anchor} align="start" sideOffset={4} collisionPadding={8} className="z-layer">
        <Popover.Popup ref={popup} aria-label={`${label} 고르기`} initialFocus={() => popup.current?.querySelector<HTMLElement>('[role=grid] [tabindex="0"]') ?? true} className={cn(POPUP, 'w-max p-[11px]')}>
          <SizeContext value={null}><DatePickerCalendar {...calendar} /></SizeContext>
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  );
}

type DateValue = { /** 'YYYY-MM-DD' */ value?: string | null; defaultValue?: string | null; onValueChange?: (value: string | null) => void };

export type DateFieldProps = FieldFrameProps & Limits & DateValue & {
  placeholder?: string;
  size?: 'm';
  /** × 를 두지 않는다(꼭 있어야 하는 날) */
  required?: boolean;
  /** 달력 아래 — <TimeField label="시간" labelPosition="side" />. 두면 날을 골라도 닫히지 않는다 */
  footer?: ReactNode;
  /** 보이는 글을 바꾼다 */
  format?: (date: string) => string;
};

function useOwn<T>(value: T | undefined, defaultValue: T, onValueChange?: (value: T) => void) {
  const [own, setOwn] = useState(defaultValue);
  return [value === undefined ? own : value, (next: T) => { setOwn(next); onValueChange?.(next); }] as const;
}

/** 날짜 하나 */
export function DateField({ label, hideLabel, labelPosition, optional, help, error, success, disabled, name, className, value, defaultValue = null, onValueChange, placeholder = '날짜 선택', required, footer, format = D.formatDate, min, max, isDisabled }: DateFieldProps) {
  const [date, setDate] = useOwn(value, defaultValue, onValueChange);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <FieldFrame kind="date-field" nativeLabel={false} {...{ label, hideLabel, labelPosition, optional, help, error, success, disabled, className }}>
      <Popover.Root open={open} onOpenChange={(next) => setOpen(next)}>
        <div ref={box} className={cn('group/field relative', fieldBox({ size: 'm', state: disabled ? 'disabled' : error ? 'error' : 'default' }))}>
          <CalendarIcon aria-hidden="true" />
          <Popover.Trigger ref={trigger} disabled={disabled} aria-label={`${label} ${date ? format(date) : placeholder}`} aria-invalid={error ? true : undefined} className={cn(TRIGGER, 'after:absolute after:inset-0')}>
            <span className={cn('min-w-0 flex-1 truncate', !date && !disabled && 'text-neutral-4')}>{date ? format(date) : placeholder}</span>
          </Popover.Trigger>
          {date && !required && !disabled && <IconButton label={`${label} 지우기`} variant="ghost" size="xs" onClick={() => { setDate(null); setOpen(false); trigger.current?.focus(); }} className={CLEAR}><X /></IconButton>}
        </div>
        <CalendarPopup label={label} anchor={box} value={date} onPick={(d) => { setDate(d); if (!footer) setOpen(false); }} footer={footer} {...{ min, max, isDisabled }} />
      </Popover.Root>
      {name && <input type="hidden" name={name} value={date ?? ''} disabled={disabled} />}
    </FieldFrame>
  );
}

export type InlineDateFieldProps = Limits & DateValue & { label: string; placeholder?: string; error?: boolean; required?: boolean; format?: (date: string) => string; className?: string };

/** 표 · 상세 줄 안에서 바로 바꾼다. 평소에는 테두리가 없다 */
export function InlineDateField({ label, value, defaultValue = null, onValueChange, placeholder = '날짜 선택', error, required, format = D.formatDate, className, min, max, isDisabled }: InlineDateFieldProps) {
  const [date, setDate] = useOwn(value, defaultValue, onValueChange);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  return (
    <Popover.Root open={open} onOpenChange={(next) => setOpen(next)}>
      <div ref={box} data-kion="inline-date-field" className={cn('group/field inline-flex max-w-full align-middle text-neutral-1', fieldBox({ size: 'm', state: error ? 'error' : 'inline' }), className)}>
        <Popover.Trigger aria-label={`${label} ${date ? format(date) : placeholder}`} className={TRIGGER}><span className={cn('min-w-0 truncate', !date && 'text-neutral-4')}>{date ? format(date) : placeholder}</span></Popover.Trigger>
        {date && !required && <IconButton label={`${label} 지우기`} variant="ghost" size="xs" onClick={() => setDate(null)} className="invisible group-focus-within/field:visible group-hover/field:visible pointer-coarse:visible"><X /></IconButton>}
      </div>
      <CalendarPopup label={label} anchor={box} value={date} onPick={(d) => { setDate(d); setOpen(false); }} {...{ min, max, isDisabled }} />
    </Popover.Root>
  );
}

export type DateRangeFieldProps = Omit<FieldFrameProps, 'labelPosition' | 'name'> & Limits & { value?: DateRangeValue; defaultValue?: DateRangeValue; onValueChange?: (value: DateRangeValue) => void };

/** 시작일 ~ 종료일. 첫 번째 누른 날이 시작, 두 번째가 끝 */
export function DateRangeField({ label, hideLabel, optional, help, error, success, disabled, className, value, defaultValue = { start: null, end: null }, onValueChange, min, max, isDisabled }: DateRangeFieldProps) {
  const [range, setRange] = useOwn(value, defaultValue, onValueChange);
  const [side, setSide] = useState<'start' | 'end' | null>(null);
  const boxes = { start: useRef<HTMLDivElement>(null), end: useRef<HTMLDivElement>(null) };
  const all = useRef<HTMLDivElement>(null);
  const pick = (d: string) => {
    if (side === 'end' && range.start && d >= range.start) { setRange({ ...range, end: d }); setSide(null); return; }
    setRange({ start: d, end: side === 'start' && range.end && range.end >= d ? range.end : null });
    setSide('end');
  };
  const last = useRef<'start' | 'end'>('start');
  if (side) last.current = side;
  const field = (s: 'start' | 'end', text: string) => {
    const d = range[s];
    return (
      <div ref={boxes[s]} className={cn('group/field relative min-w-0 flex-1', fieldBox({ size: 'm', state: disabled ? 'disabled' : error ? 'error' : 'default' }))}>
        <CalendarIcon aria-hidden="true" />
        <button type="button" disabled={disabled} aria-haspopup="dialog" aria-expanded={side === s} aria-label={`${label} ${text} ${d ? D.formatDate(d) : '날짜 선택'}`} onClick={() => setSide(side === s ? null : s)} className={cn(TRIGGER, 'after:absolute after:inset-0')}>
          <span className={cn('min-w-0 flex-1 truncate', !d && !disabled && 'text-neutral-4')}>{d ? D.formatDate(d) : text}</span>
        </button>
        {d && !disabled && <IconButton label={`${text} 지우기`} variant="ghost" size="xs" onClick={() => setRange({ ...range, [s]: null })} className={CLEAR}><X /></IconButton>}
      </div>
    );
  };
  return (
    <FieldFrame kind="date-range-field" nativeLabel={false} {...{ label, hideLabel, optional, help, error, success, disabled, className }}>
      <Popover.Root open={side !== null} onOpenChange={(next, details) => { if (!next && !(details.reason === 'outside-press' && all.current?.contains(details.event.target as Node))) setSide(null); }}>
        <div ref={all} role="group" aria-label={label} className="flex items-center gap-space-12">
          {field('start', '시작일')}<span aria-hidden="true" className="flex-none text-body-regular text-neutral-2">~</span>{field('end', '종료일')}
        </div>
        <CalendarPopup label={label} anchor={boxes[last.current]} value={range} onPick={pick} {...{ min, max, isDisabled }} />
      </Popover.Root>
    </FieldFrame>
  );
}

export type TimeFieldProps = FieldFrameProps & { /** 'HH:mm' */ value?: string | null; defaultValue?: string | null; onValueChange?: (value: string | null) => void; placeholder?: string; size?: Exclude<FieldSize, 's' | 'l'>; required?: boolean };

/** 시간. 숫자만 적어도 된다 — 930은 09:30. 못 읽는 글은 앞의 값으로 돌아간다 */
export function TimeField({ label, hideLabel, labelPosition, optional, help, error, success, disabled, name, className, value, defaultValue = null, onValueChange, placeholder = '시간 선택', required }: TimeFieldProps) {
  const [time, setTime] = useOwn(value, defaultValue, onValueChange);
  const [text, setText] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const popupId = useId();
  const commit = () => { if (text !== null) { const next = text.trim() === '' && !required ? null : (parseTimeOr(text, time)); if (next !== time) setTime(next); setText(null); } };
  return (
    <FieldFrame kind="time-field" {...{ label, hideLabel, labelPosition, optional, help, error, success, disabled, className }}>
      <Popover.Root open={open} onOpenChange={(next, details) => { if (next || !(details.reason === 'outside-press' && box.current?.contains(details.event.target as Node))) setOpen(next); }}>
        <div ref={box} className={cn('group/field relative', fieldBox({ size: 'm', state: disabled ? 'disabled' : error ? 'error' : 'default' }))}>
          <Clock aria-hidden="true" />
          <input
            ref={input} type="text" inputMode="numeric" autoComplete="off" name={name} disabled={disabled} role="combobox" aria-label={label} aria-haspopup="dialog" aria-expanded={open} aria-controls={open ? popupId : undefined} aria-invalid={error ? true : undefined} placeholder={placeholder}
            value={text ?? time ?? ''} onChange={(e) => setText(e.target.value)} onClick={() => setOpen(true)}
            onBlur={(e) => { commit(); if (!list.current?.contains(e.relatedTarget)) setOpen(false); }}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing) return;
              if (e.key === 'Enter') { e.preventDefault(); commit(); setOpen(false); }
              if (e.key === 'Escape' && open) { e.stopPropagation(); setOpen(false); }
              if (e.key === 'ArrowDown') { e.preventDefault(); if (open) list.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus(); else setOpen(true); }
            }}
            className={INPUT}
          />
          {time && !required && !disabled && <IconButton label={`${label} 지우기`} variant="ghost" size="xs" onClick={() => { setText(null); setTime(null); input.current?.focus(); }} className={CLEAR}><X /></IconButton>}
        </div>
        <Popover.Portal>
          <Popover.Positioner anchor={box} align="start" sideOffset={4} collisionPadding={8} className="z-layer">
            <Popover.Popup id={popupId} ref={list} aria-label={`${label} 고르기`} initialFocus={false} finalFocus={false} className={cn(POPUP, 'flex h-[calc(var(--spacing-size-list-m)*5.5+10px)] w-max max-w-menu-max min-w-menu-min overflow-hidden')}>
              <Column label="시" count={24} value={time ? +time.slice(0, 2) : null} onPick={(h) => { setText(null); setTime(D.toTime(h * 60 + (time ? +time.slice(3) : 0))); }} />
              <span className="w-px flex-none bg-neutral-4" />
              <Column label="분" count={60} value={time ? +time.slice(3) : null} onPick={(m) => { setText(null); setTime(D.toTime((time ? +time.slice(0, 2) : 0) * 60 + m)); setOpen(false); input.current?.focus(); }} />
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    </FieldFrame>
  );
}

const parseTimeOr = (text: string, before: string | null) => D.parseTime(text) ?? before;

function Column({ label, count, value, onPick }: { label: string; count: number; value: number | null; onPick: (n: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(value ?? (count === 24 ? 9 : 0));
  // 열리면 고른 줄이 보이게 한다
  useEffect(() => { const row = ref.current?.children[at] as HTMLElement | undefined; if (row) ref.current!.scrollTop = row.offsetTop - ref.current!.clientHeight / 2 + row.offsetHeight / 2; }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const go = (n: number) => { const next = (n + count) % count; setAt(next); (ref.current!.children[next] as HTMLElement).focus(); };
  return (
    <div
      ref={ref} role="listbox" aria-label={label} className="relative flex min-w-0 flex-1 flex-col overflow-x-hidden overflow-y-auto overscroll-contain p-space-4"
      onKeyDown={(e) => {
        const side = e.key === 'ArrowRight' ? 'nextElementSibling' : 'previousElementSibling';
        if (e.key === 'ArrowDown') { e.preventDefault(); go(at + 1); }
        if (e.key === 'ArrowUp') { e.preventDefault(); go(at - 1); }
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') ref.current![side]?.[side]?.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
      }}
    >
      {Array.from({ length: count }, (_, n) => (
        <button key={n} type="button" role="option" aria-selected={n === value} tabIndex={n === at ? 0 : -1} onClick={() => { setAt(n); onPick(n); }} className={cn(ITEM, 'hover:bg-neutral-1-hover aria-selected:bg-brand-selected aria-selected:text-body-bold')}>
          {String(n).padStart(2, '0')}{label}
        </button>
      ))}
    </div>
  );
}
