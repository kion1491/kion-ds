'use client';
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { TriangleAlert } from 'lucide-react';
import { cn } from './cn.js';
import * as D from './date.js';
import { FOCUS, SOLID, SOLID_HOVER, type Color } from './styles.js';
import { Table, type Column } from './table.js';
import { Tooltip } from './tooltip.js';
import { useNow } from './use-now.js';
import { useNarrow } from './use-width.js';

export type GanttRow = {
  id: string;
  name: string;
  /** 'YYYY-MM-DD'. 아래 줄이 있으면 비워도 된다 — 아래 줄의 처음과 끝이 된다 */
  start?: string;
  /** 마지막 날(그날까지) */
  end?: string;
  color?: Color;
  /** 얼마나 됐는지 0 ~ 100. 막대가 그만큼 진하게 찬다 */
  progress?: number;
  /** 막대 바로 뒤의 짧은 글 — "60%" · "5일 늦음" */
  note?: string;
  /** 늦었거나 막혔다. note가 빨간 글이 되고 경고 아이콘이 붙는다 */
  late?: boolean;
  children?: GanttRow[];
};

export type GanttScale = 'day' | 'week' | 'month' | 'quarter';

export type GanttChartProps<T extends GanttRow> = {
  /** 무엇의 기간인지 */
  label: string;
  rows: T[];
  scale?: GanttScale;
  /** 왼쪽 표의 이름 다음 열들 */
  columns?: Column<T>[];
  /** 이름 열의 머리 */
  nameHeader?: string;
  /** 주면 막대를 끌어 옮기고 늘린다 */
  onChange?: (id: string, range: { start: string; end: string }) => void;
  onRowClick?: (row: T) => void;
  /** 보일 기간. 적지 않으면 줄에 맞춘다 */
  from?: string;
  to?: string;
  className?: string;
};

type Unit = { start: string; days: number; name: string; read: string; period: string };
const WIDTH = { day: 28, week: 112, month: 80, quarter: 80 };
const LEAST = { day: 42, week: 10, month: 12, quarter: 10 };

function makeUnits(scale: GanttScale, from: string, to: string): Unit[] {
  const out: Unit[] = [];
  let at = scale === 'day' ? from : scale === 'week' ? D.startOfWeek(from) : scale === 'month' ? D.startOfMonth(from) : D.make(D.year(from), Math.floor((D.month(from) - 1) / 3) * 3 + 1, 1);
  while (at <= to || out.length < LEAST[scale]) {
    const next = scale === 'day' ? D.addDays(at, 1) : scale === 'week' ? D.addDays(at, 7) : D.addMonths(at, scale === 'month' ? 1 : 3);
    const long = scale === 'day' || scale === 'week';
    out.push({
      start: at, days: D.diffDays(at, next), read: D.readDate(at),
      name: scale === 'day' ? String(D.day(at)) : scale === 'week' ? `${D.day(at)}일 – ${D.day(D.addDays(at, 6))}일` : scale === 'month' ? `${D.month(at)}월` : `${(D.month(at) + 2) / 3}분기`,
      period: long ? `${D.year(at)}년 ${D.month(at)}월` : `${D.year(at)}년`,
    });
    at = next;
  }
  return out;
}

const range = (row: GanttRow): { start: string; end: string } | null => {
  if (row.start && row.end) return { start: row.start, end: row.end };
  const kids = (row.children ?? []).map(range).filter((r) => r !== null);
  return kids.length ? { start: kids.map((k) => k.start).sort()[0], end: kids.map((k) => k.end).sort().at(-1)! } : null;
};

const noted = (row: GanttRow): boolean => Boolean(row.note || row.children?.some(noted));

/** 여러 일의 기간을 한 시간 축에서 견준다. 좁은 자리에서는 왼쪽 표가 이름만 남는다 */
export function GanttChart<T extends GanttRow>({ label, rows, scale = 'day', columns = [], nameHeader = '업무명', onChange, onRowClick, from, to, className }: GanttChartProps<T>) {
  const now = useNow();
  const [box, small] = useNarrow<HTMLDivElement>(640);
  const ids = useMemo(() => { const all = (list: GanttRow[]): string[] => list.flatMap((r) => (r.children?.length ? [r.id, ...all(r.children)] : [])); return all(rows); }, [rows]);
  const [closed, setClosed] = useState<string[]>([]);
  const lines = useMemo(() => { const walk = (list: GanttRow[]): GanttRow[] => list.flatMap((r) => [r, ...(r.children?.length && !closed.includes(r.id) ? walk(r.children) : [])]); return walk(rows) as T[]; }, [rows, closed]);
  // 막대를 안쪽으로 옮겨도 축이 당겨지지 않게, 보일 기간은 넓어지기만 한다
  const wide = useRef<{ from: string; to: string } | null>(null);
  const span = useMemo(() => {
    const all = rows.map(range).filter((r) => r !== null);
    const first = all.map((r) => r.start).sort()[0] ?? D.today(), end = all.map((r) => r.end).sort().at(-1) ?? first;
    const next = { from: [D.addDays(first, -3), wide.current?.from ?? '9999'].sort()[0], to: [D.addDays(end, rows.some(noted) ? { day: 10, week: 21, month: 60, quarter: 180 }[scale] : 7), wide.current?.to ?? ''].sort()[1] };
    wide.current = next;
    return { from: from ?? next.from, to: to ?? next.to };
  }, [rows, from, to, scale]);
  const units = useMemo(() => makeUnits(scale, span.from, span.to), [scale, span]);
  const w = WIDTH[scale];
  const x = (d: string) => { let i = units.findIndex((u) => D.diffDays(u.start, d) < u.days); if (i < 0) i = units.length - 1; return (i + D.diffDays(units[i].start, d) / units[i].days) * w; };
  const dayAt = (px: number) => { const i = Math.min(units.length - 1, Math.max(0, Math.floor(px / w))); return D.addDays(units[i].start, Math.round((px / w - i) * units[i].days)); };
  const periods = units.reduce<{ name: string; count: number }[]>((out, u) => { const p = out.at(-1); if (p?.name === u.period) p.count += 1; else out.push({ name: u.period, count: 1 }); return out; }, []);
  const line = useRef<HTMLDivElement>(null);
  const seen = Boolean(now.today) && now.today >= units[0].start && now.today < D.addDays(units.at(-1)!.start, units.at(-1)!.days);

  useEffect(() => { if (seen) line.current!.scrollLeft = x(now.today) - line.current!.clientWidth / 3; }, [scale, seen]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div ref={box} data-kion="gantt-chart" className={cn('flex min-w-0 overflow-hidden rounded-8 border border-neutral-2 bg-neutral-1', className)}>
      <Table<T>
        label={label} rowKey={(r) => r.id} rowName={(r) => r.name} rows={rows} childRows={ids.length ? (r) => r.children as T[] | undefined : undefined} expanded={ids.filter((id) => !closed.includes(id))} onExpandedChange={(open) => setClosed(ids.filter((id) => !open.includes(id)))} onRowClick={onRowClick}
        columns={[{ key: 'name', header: nameHeader, width: small ? 151 : undefined }, ...(small ? [] : columns)]} narrow="scroll" className={cn(small ? 'w-[152px] [--tree-gap:4px] [--tree-step:8px] [&_td]:px-space-8 [&_th]:px-space-8' : 'w-1/2', 'flex-none rounded-none border-0 border-e border-neutral-1')}
      />
      <div ref={line} role="group" aria-label={`${label} 막대`} className="scroll-area min-w-0 flex-1 overflow-y-hidden">
        <div className="relative" style={{ width: units.length * w }}>
          <div aria-hidden="true" className="flex h-size-control-l flex-col border-b border-neutral-1 bg-neutral-3 text-neutral-2">
            <div className="flex min-h-0 flex-1 items-center border-b border-neutral-1 *:h-full *:content-center">{periods.map((p, i) => <span key={i} className="flex-none overflow-clip border-neutral-1 text-caption-bold whitespace-nowrap not-first:border-s" style={{ width: p.count * w }}><span className="sticky start-0 px-space-8">{p.name}</span></span>)}</div>
            <div className="flex min-h-0 flex-1">
              {units.map((u) => <span key={u.start} className={cn('flex flex-none items-center justify-center overflow-hidden border-neutral-1 text-caption-regular whitespace-nowrap not-first:border-s', scale === 'day' && u.start === now.today && 'bg-brand-1 text-caption-bold text-inverse-1')} style={{ width: w }}>{u.name}</span>)}
            </div>
          </div>
          <div className="relative">
            {scale === 'day' && units.map((u, i) => [0, 6].includes(D.weekday(u.start)) && <span key={u.start} aria-hidden="true" className="absolute inset-y-0 bg-neutral-2" style={{ insetInlineStart: i * w, width: w }} />)}
            {lines.map((row) => {
              const at = range(row);
              return <div key={row.id} className="relative h-size-control-l border-neutral-2 not-last:border-b">{at && <Bar row={row} at={at} group={Boolean(row.children?.length)} x={x} dayAt={dayAt} onChange={onChange && ((next) => onChange(row.id, next))} onClick={onRowClick && (() => onRowClick(row))} />}</div>;
            })}
            {seen && <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 z-1 w-space-2 -translate-x-1/2 bg-brand-1 forced-color-adjust-none before:absolute before:top-0 before:left-1/2 before:size-space-8 before:-translate-x-1/2 before:rounded-full before:border-2 before:border-brand-1 before:bg-neutral-1" style={{ insetInlineStart: x(now.today) + (scale === 'day' ? w / 2 : 0) }} />}
          </div>
        </div>
      </div>
    </div>
  );
}

type Way = 'move' | 'start' | 'end';

function Bar({ row, at, group, x, dayAt, onChange, onClick }: { row: GanttRow; at: { start: string; end: string }; group: boolean; x: (d: string) => number; dayAt: (px: number) => string; onChange?: (next: { start: string; end: string }) => void; onClick?: () => void }) {
  const [draft, setDraft] = useState<{ start: string; end: string } | null>(null);
  const way = useRef<Way | null>(null);
  const moved = useRef(false);
  const shown = draft ?? at;
  const left = x(shown.start), width = Math.max(8, x(D.addDays(shown.end, 1)) - left);
  const text = [row.name, `${D.formatDate(shown.start)} ~ ${D.formatDate(shown.end)}`, row.progress !== undefined && `진행률 ${row.progress}%`, row.note].filter(Boolean).join(', ');
  const place = { insetInlineStart: left, width };
  const done = row.progress === undefined ? null : Math.min(100, Math.max(0, row.progress));
  // 막대 뒤의 글. 끄는 동안에는 옮겨질 날짜가 보인다. 막대가 화면 밖으로 나가도 끝에 남는다
  const note = (draft || row.note) && (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-2 flex items-center">
      <span className="flex-none" style={{ width: left + width }} />
      <span className={cn('sticky start-0 end-0 ms-space-4 inline-flex flex-none items-center gap-space-4 rounded-4 px-space-4 text-caption-medium whitespace-nowrap [&>svg]:size-space-12', draft ? 'bg-inverse-2 text-inverse-1' : cn('bg-neutral-1', row.late ? 'text-danger-1' : 'text-neutral-2'))}>
        {draft ? `${D.formatDate(shown.start)} ~ ${D.formatDate(shown.end)}` : <>{row.late && <TriangleAlert />}{row.note}</>}
      </span>
    </span>
  );
  if (group) return <><span role="img" aria-label={text} className="absolute top-1/2 h-space-12 -translate-y-1/2 overflow-hidden rounded-2 bg-neutral-4 forced-color-adjust-none" style={place}>{done !== null && <span className="block h-full bg-inverse-4" style={{ width: `${done}%` }} />}</span>{note}</>;

  const shift = (kind: Way, days: number) => kind === 'move' ? { start: D.addDays(at.start, days), end: D.addDays(at.end, days) }
    : kind === 'start' ? { start: [D.addDays(at.start, days), at.end].sort()[0], end: at.end } : { start: at.start, end: [D.addDays(at.end, days), at.start].sort()[1] };
  const down = (e: PointerEvent<HTMLElement>) => {
    if (!onChange || e.button !== 0) return;
    const bar = e.currentTarget, kind = ((e.target as HTMLElement).dataset.way as Way) ?? 'move', from = e.clientX;
    const base = kind === 'end' ? D.addDays(at.end, 1) : at.start, px = x(base);
    let next: typeof draft = null;
    way.current = kind; moved.current = false;
    bar.setPointerCapture(e.pointerId);
    const stop = (save: boolean) => {
      bar.onpointermove = null; bar.onlostpointercapture = null; removeEventListener('keydown', esc, true);
      way.current = null; setDraft(null);
      if (save && next && (next.start !== at.start || next.end !== at.end)) onChange(next);
    };
    const esc = (k: globalThis.KeyboardEvent) => { if (k.key === 'Escape') { k.stopPropagation(); stop(false); } };
    bar.onpointermove = (m) => { if (Math.abs(m.clientX - from) > 3) moved.current = true; if (moved.current) { next = shift(kind, D.diffDays(base, dayAt(px + m.clientX - from))); setDraft(next); } };
    bar.onlostpointercapture = () => stop(true);
    addEventListener('keydown', esc, true);
  };
  const keys = (e: KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (step && onChange) { e.preventDefault(); onChange(shift(e.shiftKey ? 'end' : 'move', step)); }
  };
  const color = row.color ?? 'gray';
  const handle = (kind: 'start' | 'end') => <span data-way={kind} className={cn('absolute inset-y-0 flex w-[min(8px,33%)] cursor-ew-resize items-center justify-center bg-overlay-3 opacity-0 group-hover/bar:opacity-100 pointer-coarse:opacity-100 pointer-coarse:after:absolute pointer-coarse:after:-inset-y-space-10 pointer-coarse:after:w-space-24', kind === 'start' ? 'after:end-0' : 'after:start-0', kind === 'start' ? 'start-0 rounded-s-4' : 'end-0 rounded-e-4')}><span className="pointer-events-none h-space-12 w-space-2 rounded-full bg-thumb" /></span>;
  return (
    <>
    <Tooltip content={text} side="top" disabled={draft !== null}>
      <button
        type="button" aria-label={text} aria-description={onChange ? '왼쪽 오른쪽 화살표로 하루씩 옮기고, Shift와 함께 누르면 끝나는 날을 바꿉니다' : undefined} onPointerDown={down} onKeyDown={keys} onClick={() => { if (!moved.current) onClick?.(); }}
        className={cn('group/bar absolute top-1/2 h-space-20 -translate-y-1/2 rounded-4 forced-color-adjust-none', FOCUS, SOLID[color], onChange ? cn('touch-none', SOLID_HOVER[color], draft ? 'z-1 cursor-grabbing' : 'cursor-grab') : onClick ? 'cursor-pointer' : 'cursor-default')}
        style={place}
      >
        {done !== null && <span className="pointer-events-none absolute inset-y-0 end-0 rounded-e-4 bg-neutral-1/65" style={{ width: `${100 - done}%` }} />}
        {onChange && <>{handle('start')}{handle('end')}</>}
      </button>
    </Tooltip>
    {note}
    </>
  );
}
