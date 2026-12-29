'use client';
import { createContext, useContext, type ComponentProps, type ReactElement, type ReactNode } from 'react';
import { EllipsisVertical, GripVertical } from 'lucide-react';
import { SizeContext } from './button.js';
import { Count } from './badge.js';
import { cn } from './cn.js';

const ListContext = createContext<{ padding: 'container' | 'inset' | 'none'; outlined?: boolean; divided?: boolean }>({ padding: 'container' });

export type ListProps = {
  /** 목록의 이름 */
  label: string;
  /** container(기본) 카드 · 창 가장자리까지 · inset 패널 · 메뉴처럼 줄이 둥근 것 · none 여백 없음 */
  padding?: 'container' | 'inset' | 'none';
  /** 목록 전체를 테두리로 두른다 */
  outlined?: boolean;
  /** 줄 사이에 선 */
  divided?: boolean;
  children: ReactNode;
  className?: string;
};

export function List({ label, padding = 'container', outlined, divided, children, className }: ListProps) {
  return (
    <ListContext value={{ padding, outlined, divided }}>
      <ul data-kion="list" aria-label={label} className={cn('flex min-w-0 flex-col', outlined && 'overflow-hidden rounded-8 border border-neutral-1', className)}>{children}</ul>
    </ListContext>
  );
}

export type ListItemProps = {
  title: ReactNode;
  /** 제목 앞 굵은 이름 — 누가 했는지 */
  actor?: string;
  count?: number;
  /** 제목 뒤 InfoTag · StatusTag */
  tag?: ReactNode;
  /** 제목 아래 글. 세 줄까지 */
  supporting?: ReactNode;
  /** 맨 아래 줄 — Meta */
  meta?: ReactNode;
  /** 앞 — 아이콘 · Avatar · ColorBar · Dot */
  leading?: ReactNode;
  /** 뒤 — IconButton · Button · Toggle · Avatar. 줄과 따로 눌린다 */
  trailing?: ReactNode;
  /** 뒤 위아래 두 줄 — 시각과 NotificationBadge */
  stack?: { top: ReactNode; bottom?: ReactNode };
  /** 줄 전체가 옮겨 가는 링크 */
  href?: string;
  /** 줄 전체를 누른다 */
  onClick?: () => void;
  /** 줄 전체로 켜고 끄는 앞쪽 컨트롤 — <Checkbox aria-label="…" /> */
  checkbox?: ReactElement;
  /** 줄 전체로 켜고 끄는 뒤쪽 컨트롤(설정 줄) — <Toggle label="…" /> */
  toggle?: ReactElement;
  /** 지금 보고 있는 것 */
  current?: boolean;
  /** 굵은 제목 — 읽지 않음 */
  strong?: boolean;
  /** 끝낸 일 — 취소선 */
  done?: boolean;
  disabled?: boolean;
  /** 위아래 여백을 넓힌다 */
  wide?: boolean;
  /** 줄 바깥 왼쪽에서 뜨는 DragHandle */
  handle?: ReactElement;
  /** 줄 바깥 오른쪽에서 뜨는 RowAction */
  action?: ReactElement;
  className?: string;
};

const LINK = 'min-w-0 cursor-pointer truncate text-start text-inherit no-underline outline-none after:absolute after:inset-0';

/** 목록 한 줄. 줄을 누르는 방식은 href · onClick · checkbox · toggle 가운데 하나 */
export function ListItem({ title, actor, count, tag, supporting, meta, leading, trailing, stack, href, onClick, checkbox, toggle, current, strong, done, disabled, wide, handle, action, className }: ListItemProps) {
  const { padding, outlined, divided } = useContext(ListContext);
  const tall = Boolean(supporting || meta);
  const control = Boolean(checkbox || toggle);
  const press = !disabled && Boolean(href || onClick);
  const Row = control ? 'label' : 'div';
  const text = cn(strong ? 'text-body-bold' : 'text-body-regular', disabled ? 'text-neutral-disabled' : done && 'text-body-strikethrough text-neutral-3');
  return (
    <li
      data-kion="list-item"
      className={cn('group/row relative min-w-0 text-body-regular text-neutral-1', padding === 'inset' && !divided && !outlined && 'rounded-4', current && 'bg-brand-selected',
        !disabled && (press || checkbox) && (current ? 'hover:bg-brand-selected-hover' : 'hover:bg-neutral-1-hover active:bg-neutral-1-pressed'),
        'has-[[data-row-link]:focus-visible]:after:pointer-events-none has-[[data-row-link]:focus-visible]:after:absolute has-[[data-row-link]:focus-visible]:after:inset-space-2 has-[[data-row-link]:focus-visible]:after:rounded-4 has-[[data-row-link]:focus-visible]:after:shadow-focus-in',
        divided && 'not-last:border-b not-last:border-neutral-2', className)}
    >
      <Row aria-disabled={disabled || undefined} className={cn('group/check flex min-w-0 gap-space-8', tall ? 'items-start gap-space-10' : 'items-center', wide ? 'py-space-16' : 'py-space-8', { container: 'px-space-inset-container-m', inset: 'px-space-inset-control-m', none: '' }[padding], control && !disabled && 'cursor-pointer')}>
        {handle && <span className="invisible absolute top-1/2 -left-space-20 max-md:-left-space-12 z-1 flex -translate-y-1/2 group-focus-within/row:visible group-hover/row:visible has-aria-expanded:visible pointer-coarse:visible">{handle}</span>}
        {checkbox && <span className="flex min-h-[1lh] flex-none items-center">{checkbox}</span>}
        {leading && <span className={cn('flex min-h-[1lh] flex-none items-center self-start [&>svg]:size-space-16', disabled ? 'text-neutral-disabled' : 'text-neutral-2', !tall && 'self-center')}>{leading}</span>}
        <span className="flex min-w-0 flex-1 flex-col gap-space-4">
          <span className="flex min-w-0 flex-col gap-space-2">
            <span className="flex min-w-0 items-center gap-space-4">
              {actor && <span className={cn('flex-none text-body-bold whitespace-nowrap', disabled && 'text-neutral-disabled')}>{actor}</span>}
              {press && href ? <a data-row-link="" href={href} onClick={onClick} aria-current={current ? 'page' : undefined} className={cn(LINK, text)}>{title}</a>
                : press ? <button data-row-link="" type="button" onClick={onClick} aria-current={current || undefined} className={cn(LINK, text)}>{title}</button>
                  : <span className={cn('min-w-0 truncate', text)}>{title}</span>}
              {count !== undefined && <Count>{count}</Count>}
              {tag}
            </span>
            {supporting && <span className={cn('line-clamp-3 wrap-anywhere', disabled ? 'text-neutral-disabled' : 'text-neutral-2')}>{supporting}</span>}
          </span>
          {meta}
        </span>
        {stack && (
          <span className="flex flex-none flex-col items-end justify-between gap-space-4 self-stretch text-caption-regular whitespace-nowrap text-neutral-3"><span>{stack.top}</span>{stack.bottom && <span className="flex">{stack.bottom}</span>}</span>
        )}
        {(trailing || toggle) && <SizeContext value="xs"><span className="relative z-1 ms-auto flex flex-none items-center gap-space-gap-control-xs self-stretch">{trailing}{toggle}</span></SizeContext>}
        {action && <span className="invisible absolute top-1/2 -right-space-20 max-md:-right-space-12 z-1 flex -translate-y-1/2 group-focus-within/row:visible group-hover/row:visible has-aria-expanded:visible pointer-coarse:visible">{action}</span>}
      </Row>
    </li>
  );
}

const TOOL = 'relative inline-flex h-space-20 w-space-16 flex-none items-center justify-center rounded-4 text-neutral-3 outline-2 outline-transparent before:absolute before:top-1/2 before:left-1/2 before:size-space-24 before:-translate-1/2 hover:bg-neutral-1-hover focus-visible:shadow-focus active:bg-neutral-1-pressed disabled:pointer-events-none disabled:text-neutral-disabled [&>svg]:size-space-16';

/** 순서를 끌어 바꾸는 손잡이. 끄는 동작은 쓰는 라이브러리의 props를 넘긴다 */
export function DragHandle({ label = '순서 바꾸기', className, ...props }: Omit<ComponentProps<'button'>, 'children'> & { label?: string }) {
  return <button type="button" {...props} data-kion="drag-handle" aria-label={label} className={cn(TOOL, 'cursor-grab touch-none', className)}><GripVertical /></button>;
}

/** 줄 끝의 더보기. Menu의 trigger로 쓴다 */
export function RowAction({ label = '더보기', className, ...props }: Omit<ComponentProps<'button'>, 'children'> & { label?: string }) {
  return <button type="button" {...props} data-kion="row-action" aria-label={label} className={cn(TOOL, 'cursor-pointer', className)}><EllipsisVertical /></button>;
}

/** 앞에 놓는 네모 그림 자리 — 아이콘 · 이모지 */
export function LeadingTile({ children, plain, className }: { children: ReactNode; /** 바탕 없이(로고) */ plain?: boolean; className?: string }) {
  return <span data-kion="leading-tile" aria-hidden="true" className={cn('inline-flex size-space-40 flex-none items-center justify-center text-neutral-2 [&>svg]:size-space-16', !plain && 'rounded-12 bg-neutral-4', className)}>{children}</span>;
}
