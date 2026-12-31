'use client';
import { createContext, useContext, type ReactNode } from 'react';
import { cn } from './cn.js';

const Look = createContext<{ align: 'start' | 'between' | 'stack'; divided?: boolean }>({ align: 'start' });
const COLUMNS = { 1: '', 2: 'md:grid-cols-2', 3: 'md:grid-cols-2 lg:grid-cols-3' };

export type DescriptionListProps = {
  /** start(기본) 이름 옆에 값 · between 값을 오른쪽 끝에(금액) · stack 이름 아래에 값 */
  align?: 'start' | 'between' | 'stack';
  /** 넓은 자리에서 나란히 놓을 열의 수 */
  columns?: 1 | 2 | 3;
  /** 줄 사이에 선 */
  divided?: boolean;
  children: ReactNode;
  className?: string;
};

/** 이름과 값이 짝을 이룬 줄들 — 주문 정보 · 받는 사람 · 결제 금액. 견줄 것이 여럿이면 Table */
export function DescriptionList({ align = 'start', columns = 1, divided, children, className }: DescriptionListProps) {
  return <Look value={{ align, divided }}><dl data-kion="description-list" className={cn('grid min-w-0 gap-x-space-32 text-body-regular text-neutral-1', !divided && (align === 'stack' ? 'gap-y-space-16' : 'gap-y-space-8'), align === 'start' && !divided && 'has-[[data-kion^=inline-]]:gap-y-space-4 has-[[data-kion^=inline-]]:*:min-h-size-control-m has-[[data-kion^=inline-]]:*:items-center', // 고치는 칸이 섞이면 줄 높이를 모두 맞춘다
    COLUMNS[columns], className)}>{children}</dl></Look>;
}

export type DescriptionItemProps = {
  /** 이름 — "받는 사람" */
  label: ReactNode;
  /** 합계처럼 크게 볼 한 줄 */
  strong?: boolean;
  /** 값의 뜻 — danger 깎이거나 모자란 것 */
  tone?: 'default' | 'danger' | 'success';
  /** 값. 비었으면 "없음"처럼 글로 적는다 */
  children: ReactNode;
};

/** 이름과 값 한 짝 */
export function DescriptionItem({ label, strong, tone = 'default', children }: DescriptionItemProps) {
  const { align, divided } = useContext(Look);
  return (
    <div data-kion="description-item" className={cn('flex min-w-0', align === 'stack' ? 'flex-col gap-space-2' : 'items-baseline gap-space-16', align === 'between' && 'justify-between', divided && 'border-b border-neutral-2 py-space-10', strong && !divided && align === 'between' && 'mt-space-4 border-t border-neutral-1 pt-space-12')}>
      <dt className={cn(strong ? 'text-body-bold' : 'text-neutral-2', align === 'start' && 'w-space-96 flex-none', align === 'between' && 'min-w-0')}>{label}</dt>
      <dd className={cn('min-w-0 wrap-anywhere', align === 'start' && 'flex-1', align === 'between' && 'flex-none text-end tabular-nums', strong && 'text-heading-5-bold', { default: '', danger: 'text-danger-1', success: 'text-success-1' }[tone])}>{children}</dd>
    </div>
  );
}
