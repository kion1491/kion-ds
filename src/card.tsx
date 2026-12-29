'use client';
import { useId, type ReactElement, type ReactNode } from 'react';
import { SizeContext } from './button.js';
import { cn } from './cn.js';

export type CardProps = {
  title: string;
  /** 제목 요소의 단계 */
  level?: 2 | 3 | 4;
  /** 제목 앞 아이콘 */
  icon?: ReactElement;
  count?: number;
  /** 제목 앞 — <Checkbox aria-label="…" /> */
  checkbox?: ReactElement;
  /** 제목 바로 뒤 — 기간을 바꾸는 InlineDropdown 등 */
  control?: ReactNode;
  /** 오른쪽 끝 — IconButton ghost들 */
  actions?: ReactNode;
  /** m(기본) 위젯 · s 격자에 놓는 작은 카드 */
  size?: 's' | 'm';
  /** 카드 전체가 옮겨 가는 링크가 된다 */
  href?: string;
  /** 카드 전체를 누른다 */
  onClick?: () => void;
  /** 지금 보고 있는 것 */
  current?: boolean;
  disabled?: boolean;
  /** 여럿 가운데 이것을 권한다 — "추천". 브랜드 색 테두리와 위쪽 이름표가 붙는다. 한 묶음에 하나 */
  highlight?: string;
  /** 맨 위 그림 — <img />. 높이는 className으로 */
  media?: ReactElement;
  children?: ReactNode;
  className?: string;
};

/** 하나의 대상이나 위젯을 담는 상자. 카드 안에 카드를 넣지 않는다 */
export function Card({ title, level = 3, icon, count, checkbox, control, actions, size = 'm', href, onClick, current, disabled, highlight, media, children, className }: CardProps) {
  const id = useId();
  const s = size === 's';
  const press = Boolean(href || onClick) && !disabled;
  const Heading = `h${level}` as const;
  const row = s ? 'h-size-control-xs' : 'h-size-control-m', tall = s ? 'min-h-size-control-xs' : 'min-h-size-control-m';
  const link = 'cursor-pointer text-start text-inherit no-underline outline-none after:absolute after:inset-0 after:rounded-[inherit]';
  return (
    <article
      data-kion="card" aria-labelledby={id} aria-disabled={disabled || undefined}
      className={cn('relative isolate flex min-w-0 flex-col rounded-8 border border-neutral-1 text-neutral-1 outline-2 outline-transparent has-[[data-card-link]:focus-visible]:shadow-focus', current ? 'bg-brand-selected' : cn('bg-neutral-1', press && 'hover:bg-neutral-1-hover has-[[data-card-link]:active]:bg-neutral-1-pressed'), highlight && 'border-brand-1 shadow-[0_0_0_1px_var(--border-color-brand-1)]', className)}
    >
      {highlight && <span className="absolute start-space-24 top-0 z-1 inline-flex h-space-24 -translate-y-1/2 items-center rounded-full bg-brand-1 px-space-12 text-caption-bold whitespace-nowrap text-inverse-1">{highlight}</span>}
      {media && <div className="flex-none overflow-hidden rounded-t-[7px] bg-neutral-3 [&>img]:block [&>img]:size-full [&>img]:object-cover">{media}</div>}
      <div className={cn('flex min-w-0 flex-1 flex-col gap-space-16', s ? 'p-space-inset-container-s' : 'p-space-inset-container-m')}>
        <div className={cn('flex min-w-0 items-start gap-space-8', s ? 'min-h-size-control-xs' : 'min-h-size-control-m')}>
          {checkbox && <span className={cn('relative z-1 flex flex-none items-center', row)}>{checkbox}</span>}
          {icon && <span className={cn('flex flex-none items-center text-neutral-2 [&>svg]:size-space-16', row, disabled && 'text-neutral-disabled')}>{icon}</span>}
          <div className={cn('flex min-w-0 flex-1 items-center gap-space-4', tall, disabled && 'text-neutral-disabled')}>
            <Heading id={id} className={cn('line-clamp-2 min-w-0 wrap-anywhere', s ? 'text-heading-5-bold' : 'text-heading-4-bold')}>
              {href && !disabled ? <a data-card-link="" href={href} onClick={onClick} aria-current={current ? 'page' : undefined} className={link}>{title}</a>
                : onClick && !disabled ? <button data-card-link="" type="button" onClick={onClick} aria-current={current || undefined} className={link}>{title}</button> : title}
            </Heading>
            {count !== undefined && <span className={cn('flex-none', !disabled && 'text-neutral-3', s ? 'text-heading-5-regular' : 'text-heading-4-regular')}>{count}</span>}
            {control && <span className="relative z-1 ms-space-4 flex-none">{control}</span>}
          </div>
          {actions && <SizeContext value={s ? 'xs' : 'm'}><span className={cn('relative z-1 flex flex-none items-center', row, s ? 'gap-space-gap-control-xs' : 'gap-space-gap-control-m')}>{actions}</span></SizeContext>}
        </div>
        {children}
      </div>
    </article>
  );
}
