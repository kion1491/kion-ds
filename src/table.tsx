'use client';
import { Fragment, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactNode } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronRight } from 'lucide-react';
import { IconButton, SizeContext } from './button.js';
import { Checkbox } from './checkbox.js';
import { cn } from './cn.js';
import { InlineDropdown } from './dropdown.js';
import { useNarrow } from './use-width.js';

export type Sort = { key: string; direction: 'asc' | 'desc' };

export type Column<T> = {
  key: string;
  header: string;
  /** 칸 내용. 적지 않으면 row[key] */
  cell?: (row: T) => ReactNode;
  /** px. 적지 않으면 남은 폭을 나눠 갖는다 */
  width?: number;
  /** left(기본) 글 · center 상태 · 날짜 · 아바타 · right 금액 · 수 */
  align?: 'left' | 'center' | 'right';
  sortable?: boolean;
  /** 긴 글을 자르지 않고 줄을 바꾼다. 그 줄이 높아진다 — 설명 · 견주는 글이 담긴 열에만 */
  wrap?: boolean;
  /** 옆으로 밀어도 남는다. 왼쪽 열부터 차례로만 */
  sticky?: boolean;
  /** 줄에 올리면 칸 끝에 뜨는 IconButton ghost들 */
  actions?: (row: T) => ReactNode;
};

export type RowGroup<T> = { key: string; label: string; rows: T[] };

type Rows<T> = { rows: T[]; groups?: undefined } | { rows?: undefined; /** 이름 줄로 묶는다. 접을 수 있다 */ groups: RowGroup<T>[] };

/** 줄의 타입은 rows에서만 정해진다 — onRowClick={setOpen}처럼 넘겨도 어긋나지 않는다 */
export type TableProps<T> = Rows<T> & {
  /** 표의 이름 */
  label: string;
  columns: Column<NoInfer<T>>[];
  rowKey: (row: NoInfer<T>) => string;
  /** 줄의 이름 — 체크박스와 접기 버튼이 읽힌다. 적지 않으면 첫 칸의 글 */
  rowName?: (row: NoInfer<T>) => string;
  /** 주면 체크박스 열이 생긴다 */
  selected?: string[];
  onSelectedChange?: (keys: string[]) => void;
  sort?: Sort | null;
  onSortChange?: (sort: Sort | null) => void;
  /** 줄을 누르면. 첫 칸의 글이 버튼이 되어 키보드로도 닿는다 */
  onRowClick?: (row: NoInfer<T>) => void;
  /** 지금 옆에 열어 둔 줄 */
  current?: string;
  /** done 취소선 · disabled 누를 수 없음 */
  rowState?: (row: NoInfer<T>) => 'done' | 'disabled' | undefined;
  /** 아래 층의 줄 — 하위 업무 */
  childRows?: (row: NoInfer<T>) => T[] | undefined;
  /** 펼친 줄을 화면이 쥘 때 */
  expanded?: string[];
  defaultExpanded?: string[];
  onExpandedChange?: (keys: string[]) => void;
  /** 머리 칸 경계를 끌어 폭을 바꾼다 */
  resizable?: boolean;
  /** 줄이 없을 때 — EmptyState */
  empty?: ReactNode;
  /** 놓인 자리가 480보다 좁을 때. list(기본) 줄마다 칸을 아래로 쌓은 목록 · scroll 표 그대로 옆으로 민다(열끼리 견주는 것이 중요할 때) */
  narrow?: 'list' | 'scroll';
  /** 높이(h-… · max-h-…)를 주면 머리가 붙은 채 안에서 스크롤된다 */
  className?: string;
};

const CHECK = 40; // 16 + 좌우 12
const MIN = 160;
const CELL = 'relative h-size-control-l overflow-hidden px-space-inset-control-m align-middle text-ellipsis whitespace-nowrap';
const TALL = 'relative h-size-control-l px-space-inset-control-m py-space-10 align-top wrap-anywhere';
const ALIGN = { left: 'text-start', center: 'text-center', right: 'text-end' };
const JUSTIFY = { left: 'justify-start', center: 'justify-center', right: 'justify-end' };

/** 여러 항목을 같은 칸으로 견준다. 항목마다 볼 것이 하나둘이면 List */
export function Table<T>({ label, columns, rows, groups, rowKey, rowName, selected, onSelectedChange, sort, onSortChange, onRowClick, current, rowState, childRows, expanded: held, defaultExpanded = [], onExpandedChange, resizable, empty, narrow = 'list', className }: TableProps<T>) {
  const [box, small] = useNarrow<HTMLDivElement>(480);
  const [own, setOwn] = useState(defaultExpanded);
  const expanded = held ?? own;
  const setExpanded = (keys: string[]) => { setOwn(keys); onExpandedChange?.(keys); };
  const [closed, setClosed] = useState<string[]>([]);
  const [widths, setWidths] = useState<Record<string, number>>({});
  const flip = (list: string[], key: string) => (list.includes(key) ? list.filter((k) => k !== key) : [...list, key]);
  const width = (c: Column<T>) => widths[c.key] ?? c.width;
  const offset = selected ? CHECK : 0;
  const sticky = columns.findIndex((c) => !c.sticky) === -1 ? columns.length : columns.findIndex((c) => !c.sticky);
  const lefts = columns.map((_, i) => offset + columns.slice(0, i).reduce((sum, c) => sum + (width(c) ?? MIN), 0));
  const pin = (i: number): CSSProperties | undefined => (i < sticky ? { insetInlineStart: lefts[i] } : undefined);
  const deep = (list: T[]): T[] => list.flatMap((r) => [r, ...deep(childRows?.(r) ?? [])]);
  const every = deep(groups ? groups.flatMap((g) => g.rows) : rows);
  const pickable = every.filter((r) => rowState?.(r) !== 'disabled').map(rowKey);
  const picked = selected ? pickable.filter((k) => selected.includes(k)).length : 0;
  const name = (r: T) => rowName?.(r) ?? String((r as Record<string, unknown>)[columns[0].key] ?? rowKey(r));
  const cell = columns.some((c) => c.wrap) ? TALL : CELL;
  const span = columns.length + (selected ? 1 : 0);

  const nextSort = (key: string): Sort | null => (sort?.key !== key ? { key, direction: 'asc' } : sort.direction === 'asc' ? { key, direction: 'desc' } : null);
  const resize = (c: Column<T>, next: number) => setWidths((w) => ({ ...w, [c.key]: Math.max(80, Math.round(next)) }));
  const drag = (c: Column<T>) => (e: PointerEvent<HTMLElement>) => {
    e.preventDefault();
    const bar = e.currentTarget, from = e.clientX, start = bar.parentElement!.offsetWidth;
    bar.setPointerCapture(e.pointerId);
    bar.onpointermove = (m) => resize(c, start + m.clientX - from);
    bar.onlostpointercapture = () => { bar.onpointermove = null; };
  };
  const nudge = (c: Column<T>) => (e: KeyboardEvent<HTMLElement>) => {
    const step = { ArrowLeft: -16, ArrowRight: 16 }[e.key];
    if (step) { e.preventDefault(); resize(c, e.currentTarget.parentElement!.offsetWidth + step); }
  };

  const line = (row: T, level: number): ReactNode => {
    const key = rowKey(row), state = rowState?.(row), off = state === 'disabled';
    const on = Boolean(selected?.includes(key)) || key === current;
    const kids = childRows?.(row);
    const isOpen = expanded.includes(key);
    const click = onRowClick && !off ? (e: MouseEvent) => { if (!(e.target as HTMLElement).closest('a, button, input, textarea, label, [role=checkbox], [role=combobox], [role=menu], [data-kion=menu]')) onRowClick(row); } : undefined;
    return (
      <Fragment key={key}>
        <tr
          aria-selected={childRows && selected ? selected.includes(key) : undefined} aria-current={key === current || undefined} aria-disabled={off || undefined} aria-level={childRows ? level : undefined} aria-expanded={kids?.length ? isOpen : undefined} onClick={click}
          className={cn('group/tr', on ? 'bg-brand-selected hover:bg-brand-selected-hover' : off ? 'bg-neutral-1' : 'bg-neutral-1 hover:bg-neutral-1-hover', click && (on ? 'cursor-pointer active:bg-brand-selected-pressed' : 'cursor-pointer active:bg-neutral-1-pressed'), off ? 'text-neutral-disabled' : state === 'done' && (on ? 'text-neutral-3' : 'text-neutral-4'))}
        >
          {selected && (
            <td className={cn(cell, 'border-b border-neutral-2 bg-inherit text-clip', sticky > 0 && 'sticky start-0 z-1')}>
              <span className="flex justify-center"><Checkbox aria-label={`${name(row)} 선택`} checked={selected.includes(key)} disabled={off} onCheckedChange={() => onSelectedChange?.(flip(selected, key))} /></span>
            </td>
          )}
          {columns.map((c, i) => {
            const value = c.cell ? c.cell(row) : ((row as Record<string, unknown>)[c.key] as ReactNode);
            const lead = i === 0;
            const text = cn('min-w-0', c.wrap ? 'wrap-anywhere' : 'truncate', state === 'done' && lead && 'text-body-strikethrough');
            const tree = lead && childRows;
            return (
              <td key={c.key} style={pin(i)} className={cn(cell, cell === TALL && !c.wrap && 'overflow-hidden text-ellipsis whitespace-nowrap', 'border-b border-neutral-2 bg-inherit', ALIGN[c.align ?? 'left'], i < sticky && 'sticky z-1', i === sticky - 1 && 'border-e border-e-neutral-1')}>
                {lead || c.actions ? (
                  <span className={cn('flex min-w-0', cell === TALL ? 'items-start' : 'h-full items-center', JUSTIFY[c.align ?? 'left'])}>
                    {tree && (
                      <span className="me-(--tree-gap,var(--spacing-space-inset-control-m)) flex flex-none items-center justify-end" style={{ width: `calc(16px + ${level - 1} * var(--tree-step, 24px))` }}>
                        {kids?.length ? <IconButton label={`${name(row)} 하위 줄`} variant="ghost" size="xs" aria-expanded={isOpen} onClick={() => setExpanded(flip(expanded, key))} className="-mx-space-4 text-neutral-3 aria-expanded:bg-transparent [&>svg]:transition-transform aria-expanded:[&>svg]:rotate-90 motion-reduce:[&>svg]:transition-none"><ChevronRight /></IconButton> : null}
                      </span>
                    )}
                    {lead && click ? <button type="button" onClick={() => onRowClick!(row)} className={cn(text, 'cursor-pointer text-start outline-none before:pointer-events-none before:absolute before:inset-space-2 before:rounded-4 focus-visible:before:shadow-focus-cell')}>{value}</button> : <span className={text}>{value}</span>}
                    {c.actions && !off && <SizeContext value="xs"><span className="relative ms-auto hidden flex-none gap-space-4 ps-space-8 group-focus-within/tr:flex group-hover/tr:flex has-aria-expanded:flex pointer-coarse:flex">{c.actions(row)}</span></SizeContext>}
                  </span>
                ) : value}
              </td>
            );
          })}
        </tr>
        {isOpen && kids?.map((k) => line(k, level + 1))}
      </Fragment>
    );
  };

  const all = selected && <Checkbox aria-label="모두 선택" checked={picked > 0 && picked === pickable.length} indeterminate={picked > 0 && picked < pickable.length} disabled={!pickable.length} onCheckedChange={() => onSelectedChange?.(picked === pickable.length ? selected.filter((k) => !pickable.includes(k)) : [...new Set([...selected, ...pickable])])} />;

  if (small && narrow === 'list') {
    const item = (row: T, level: number): ReactNode => {
      const key = rowKey(row), state = rowState?.(row), off = state === 'disabled', kids = childRows?.(row), isOpen = expanded.includes(key);
      const on = Boolean(selected?.includes(key)) || key === current;
      const [first, ...rest] = columns;
      const show = (c: Column<T>) => (c.cell ? c.cell(row) : ((row as Record<string, unknown>)[c.key] as ReactNode));
      const text = cn('min-w-0 text-start wrap-anywhere', state === 'done' && 'text-body-strikethrough');
      const actions = columns.filter((c) => c.actions);
      return (
        <Fragment key={key}>
          <li aria-current={key === current || undefined} className={cn('relative flex min-w-0 items-start gap-space-12 border-b border-neutral-2 px-space-inset-control-m py-space-12 last:border-b-0', on && 'bg-brand-selected', off ? 'text-neutral-disabled' : state === 'done' && (on ? 'text-neutral-3' : 'text-neutral-4'))} style={{ paddingInlineStart: 12 + (level - 1) * 24 }}>
            {selected && <span className="relative z-1 flex h-[1lh] items-center"><Checkbox aria-label={`${name(row)} 선택`} checked={selected.includes(key)} disabled={off} onCheckedChange={() => onSelectedChange?.(flip(selected, key))} /></span>}
            {childRows && kids?.length ? <IconButton label={`${name(row)} 하위 줄`} variant="ghost" size="xs" aria-expanded={isOpen} onClick={() => setExpanded(flip(expanded, key))} className="z-1 -my-space-2 aria-expanded:bg-transparent aria-expanded:[&>svg]:rotate-90"><ChevronRight /></IconButton> : null}
            <div className="flex min-w-0 flex-1 flex-col gap-space-8">
              {onRowClick && !off ? <button type="button" onClick={() => onRowClick(row)} className={cn(text, 'cursor-pointer outline-none after:absolute after:inset-0 focus-visible:after:shadow-focus-in')}>{show(first)}</button> : <span className={text}>{show(first)}</span>}
              {rest.length > 0 && <dl className="flex min-w-0 flex-wrap items-center gap-x-space-16 gap-y-space-4 text-caption-regular">{rest.map((c) => <div key={c.key} className="relative z-1 flex min-w-0 items-center gap-space-4"><dt className="flex-none text-neutral-3">{c.header}</dt><dd className="min-w-0 has-[>[data-kion^=inline-]]:-ms-space-12 [&>[data-kion^=inline-]]:ms-0!">{show(c)}</dd></div>)}</dl>}
            </div>
            {!off && actions.length > 0 && <SizeContext value="xs"><span className="relative z-1 flex flex-none gap-space-4">{actions.map((c) => <Fragment key={c.key}>{c.actions!(row)}</Fragment>)}</span></SizeContext>}
          </li>
          {isOpen && kids?.map((k) => item(k, level + 1))}
        </Fragment>
      );
    };
    const sorts = onSortChange ? columns.filter((c) => c.sortable) : [];
    return (
      <div ref={box} data-kion="table" className={cn('scroll-area relative max-w-full rounded-8 border border-neutral-2 bg-neutral-1 text-body-regular text-neutral-1', className)}>
        {(all || sorts.length > 0) && (
          <div className="sticky top-0 z-2 flex min-h-size-control-l items-center justify-between gap-space-8 border-b border-neutral-1 bg-neutral-3 ps-space-inset-control-m">
            {all ? <span className="flex items-center gap-space-12 text-body-medium text-neutral-2">{all}{picked > 0 ? `${picked}개 선택` : '모두 선택'}</span> : <span />}
            {sorts.length > 0 && <InlineDropdown label="정렬" placeholder="정렬" value={sort ? `${sort.key}:${sort.direction}` : null} onValueChange={(v) => { const [k, direction] = v?.split(':') ?? []; onSortChange!(k ? { key: k, direction: direction as Sort['direction'] } : null); }} options={sorts.flatMap((c) => [{ value: `${c.key}:asc`, label: `${c.header} 오름차순` }, { value: `${c.key}:desc`, label: `${c.header} 내림차순` }])} />}
          </div>
        )}
        {groups ? groups.map((g) => {
          const isOpen = !closed.includes(g.key);
          return (
            <section key={g.key} aria-label={g.label}>
              <div className="flex h-size-control-l items-center gap-space-8 border-b border-neutral-2 bg-neutral-2 px-space-inset-control-m text-body-bold"><IconButton label={`${g.label} 묶음`} variant="ghost" size="xs" aria-expanded={isOpen} onClick={() => setClosed(flip(closed, g.key))} className="-mx-space-4 aria-expanded:bg-transparent aria-expanded:[&>svg]:rotate-90"><ChevronRight /></IconButton><span className="min-w-0 truncate">{g.label}</span><span className="text-body-regular text-neutral-3">{g.rows.length}</span></div>
              {isOpen && <ul aria-label={g.label}>{g.rows.map((r) => item(r, 1))}</ul>}
            </section>
          );
        }) : rows.length ? <ul aria-label={label}>{rows.map((r) => item(r, 1))}</ul> : empty && <div className="flex h-[200px] flex-col p-space-inset-container-m">{empty}</div>}
      </div>
    );
  }

  return (
    <div ref={box} data-kion="table" className={cn('scroll-area relative max-w-full rounded-8 border border-neutral-2 bg-neutral-1', className)}>
      <table role={childRows ? 'treegrid' : undefined} aria-label={label} aria-multiselectable={childRows && selected ? true : undefined} style={{ minWidth: offset + columns.reduce((sum, c) => sum + (width(c) ?? MIN), 0) }} className="w-full table-fixed border-separate border-spacing-0 text-body-regular text-neutral-1 [&>tbody:last-child>tr:last-child>td]:border-b-0">
        <colgroup>{selected && <col style={{ width: CHECK }} />}{columns.map((c) => <col key={c.key} style={{ width: width(c) }} />)}</colgroup>
        <thead>
          <tr>
            {selected && (
              <th scope="col" className={cn(CELL, 'sticky top-0 border-b border-neutral-1 bg-neutral-3 text-clip', sticky > 0 ? 'start-0 z-4' : 'z-3')}>
                <span className="flex justify-center">{all}</span>
              </th>
            )}
            {columns.map((c, i) => {
              const at = c.align ?? 'left';
              const by = sort?.key === c.key ? sort.direction : null;
              const Arrow = by === 'asc' ? ArrowUp : by === 'desc' ? ArrowDown : ArrowUpDown;
              return (
                <th
                  key={c.key} scope="col" aria-sort={by ? (by === 'asc' ? 'ascending' : 'descending') : undefined} style={pin(i)}
                  className={cn(CELL, 'group/th sticky top-0 border-b border-neutral-1 bg-neutral-3 text-body-medium text-neutral-2', ALIGN[at], i < sticky ? 'z-4' : 'z-3', i === sticky - 1 && 'border-e border-e-neutral-1',
                    i > 0 && i !== sticky && 'before:absolute before:start-0 before:top-1/2 before:h-space-16 before:w-px before:-translate-y-1/2 before:bg-neutral-5')}
                >
                  {c.sortable ? (
                    <button type="button" onClick={() => onSortChange?.(nextSort(c.key))} className={cn('-mx-space-inset-control-m flex h-[calc(var(--spacing-size-control-l)-1px)] w-[calc(100%+24px)] cursor-pointer items-center gap-space-4 px-space-inset-control-m outline-2 outline-transparent focus-visible:rounded-4 focus-visible:shadow-focus-in', JUSTIFY[at])}>
                      <span className="min-w-0 truncate">{c.header}</span><Arrow aria-hidden="true" className={cn('size-space-16 flex-none', !by && 'opacity-0 group-focus-within/th:opacity-100 group-hover/th:opacity-100')} />
                    </button>
                  ) : c.header}
                  {resizable && <span role="separator" aria-orientation="vertical" aria-label={`${c.header} 폭`} aria-valuemin={80} aria-valuenow={width(c) ?? MIN} tabIndex={0} onPointerDown={drag(c)} onKeyDown={nudge(c)} className="absolute end-0 top-1/2 z-1 h-space-24 w-space-8 -translate-y-1/2 cursor-col-resize touch-none opacity-0 outline-none after:absolute after:inset-y-0 after:end-0 after:w-[3px] after:rounded-2 after:bg-neutral-6 group-hover/th:opacity-100 focus-visible:opacity-100 active:opacity-100" />}
                </th>
              );
            })}
          </tr>
        </thead>
        {groups ? groups.map((g) => {
          const isOpen = !closed.includes(g.key);
          return (
            <tbody key={g.key}>
              <tr className="bg-neutral-2">
                <th scope="rowgroup" colSpan={span} className={cn(CELL, 'sticky top-size-control-l z-2 overflow-visible border-b border-neutral-2 bg-inherit text-start text-body-bold')}>
                  <span className="sticky start-space-inset-control-m inline-flex max-w-full items-center gap-space-8">
                    <IconButton label={`${g.label} 묶음`} variant="ghost" size="xs" aria-expanded={isOpen} onClick={() => setClosed(flip(closed, g.key))} className="-mx-space-4 text-neutral-3 aria-expanded:bg-transparent [&>svg]:transition-transform aria-expanded:[&>svg]:rotate-90"><ChevronRight /></IconButton>
                    <span className="min-w-0 truncate">{g.label}</span><span className="-ms-space-4 flex-none text-body-regular text-neutral-3">{g.rows.length}</span>
                  </span>
                </th>
              </tr>
              {isOpen && g.rows.map((r) => line(r, 1))}
            </tbody>
          );
        }) : (
          <tbody>
            {rows.length ? rows.map((r) => line(r, 1)) : empty && <tr><td colSpan={span} className="h-[200px] p-space-inset-container-m">{empty}</td></tr>}
          </tbody>
        )}
      </table>
    </div>
  );
}
