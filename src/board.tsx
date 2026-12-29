'use client';
import { useRef, type ReactNode } from 'react';
import { ArrowDown, ArrowRight, ArrowUp, EllipsisVertical } from 'lucide-react';
import { Count } from './badge.js';
import { IconButton } from './button.js';
import { Card, type CardProps } from './card.js';
import { cn } from './cn.js';
import { Menu, MenuDivider, MenuItem, MenuSub } from './menu.js';
import { useSort } from './sort.js';
import { Dot } from './status-indicator.js';
import type { Color } from './styles.js';

export type BoardColumn = {
  id: string;
  title: string;
  color?: Color;
  /** 제목 줄 오른쪽 — IconButton ghost */
  actions?: ReactNode;
  /** 카드들 아래 — "카드 추가" Button */
  footer?: ReactNode;
};

export type BoardProps<T> = {
  /** 무엇의 보드인지 */
  label: string;
  columns: BoardColumn[];
  /** 놓인 차례대로 */
  items: T[];
  itemKey: (item: T) => string;
  /** 지금 놓인 열 */
  itemColumn: (item: T) => string;
  /** 카드 하나의 내용 — Card의 속성. title은 꼭, 누르면 자세히 볼 것은 onClick */
  card: (item: T) => Omit<CardProps, 'size' | 'level' | 'className'>;
  /** 주면 카드를 끌어 옮긴다. 끌지 않고 옮기는 메뉴도 카드마다 저절로 붙는다. index는 그 카드를 뺀 열 안에서의 새 자리 */
  onMove?: (id: string, columnId: string, index: number) => void;
  /** 옮기기 메뉴 아래에 더할 MenuItem들 — 고치기 · 지우기 */
  menu?: (item: T) => ReactNode;
  /** 빈 열에 보일 글 */
  emptyText?: string;
  className?: string;
};

/** 단계마다 열을 두고 카드를 옮기는 보드. 견줄 값이 많으면 Table, 날짜가 중요하면 Calendar */
export function Board<T>({ label, columns, items, itemKey, itemColumn, card, onMove, menu, emptyText = '여기로 옮길 수 있습니다', className }: BoardProps<T>) {
  const box = useRef<HTMLDivElement>(null);
  const sort = useSort(box, onMove);
  const move = (item: T, name: string, to: BoardColumn, index: number) => {
    onMove!(itemKey(item), to.id, index);
    sort.say(`${name}, ${to.title}의 ${index + 1}번째로 옮겼습니다`);
  };
  return (
    <div ref={box} {...sort.bind} data-kion="board" role="group" aria-label={label} className={cn('scroll-area relative flex min-w-0 snap-x items-start gap-space-16 overflow-y-hidden pb-space-4 max-md:snap-mandatory max-md:gap-space-12', className)}>
      {columns.map((column) => {
        const list = items.filter((it) => itemColumn(it) === column.id);
        return (
          <section key={column.id} data-sort-group={column.id} aria-label={`${column.title} ${list.length}개`} className="flex max-h-full min-w-[264px] flex-1 snap-start flex-col rounded-12 bg-neutral-3 max-md:w-[85%] max-md:min-w-0 max-md:flex-none">
            <div className="flex h-size-control-l flex-none items-center gap-space-8 ps-space-16 pe-space-8">
              {column.color && <Dot color={column.color} size="m" />}
              <h2 className="min-w-0 truncate text-body-bold">{column.title}</h2><Count>{list.length}</Count>
              {column.actions && <span className="ms-auto flex flex-none">{column.actions}</span>}
            </div>
            <ul className="scroll-area flex min-h-space-72 flex-1 flex-col gap-space-8 px-space-8 pt-space-2 pb-space-8">
              {list.map((item, i) => {
                const { actions, ...props } = card(item), others = columns.filter((c) => c.id !== column.id);
                return (
                  <li key={itemKey(item)} data-sort-id={itemKey(item)} className={cn('min-w-0 flex-none', onMove && 'cursor-grab select-none [-webkit-touch-callout:none]')}>
                    <Card
                      {...props} size="s" level={3}
                      actions={(actions || onMove || menu) && <>
                        {actions}
                        {(onMove || menu) && (
                          <Menu align="end" trigger={<IconButton label={`${props.title} 옮기기와 더보기`} variant="ghost"><EllipsisVertical /></IconButton>}>
                            {onMove && <>
                              <MenuSub label="다른 열로" icon={<ArrowRight />}>{others.map((c) => <MenuItem key={c.id} onClick={() => move(item, props.title, c, items.filter((it) => itemColumn(it) === c.id).length)}>{c.title}</MenuItem>)}</MenuSub>
                              <MenuItem icon={<ArrowUp />} disabled={i === 0} onClick={() => move(item, props.title, column, i - 1)}>위로</MenuItem>
                              <MenuItem icon={<ArrowDown />} disabled={i === list.length - 1} onClick={() => move(item, props.title, column, i + 1)}>아래로</MenuItem>
                            </>}
                            {onMove && menu && <MenuDivider />}
                            {menu?.(item)}
                          </Menu>
                        )}
                      </>}
                    />
                  </li>
                );
              })}
              {!list.length && <li className="flex flex-1 items-center justify-center rounded-8 border border-dashed border-neutral-3 p-space-16 text-center text-caption-regular text-neutral-2">{emptyText}</li>}
            </ul>
            {column.footer && <div className="flex flex-none flex-col px-space-8 pb-space-8">{column.footer}</div>}
          </section>
        );
      })}
      {sort.status}
    </div>
  );
}
