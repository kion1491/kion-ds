'use client';
import type { ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from './cn.js';
import { FOCUS } from './styles.js';

export type PaginationProps = {
  /** 무엇의 쪽인지 */
  label: string;
  page: number;
  /** 전체 쪽 수 */
  total: number;
  onPageChange: (page: number) => void;
  className?: string;
};

/** 보일 자리. 늘 7칸 — 쪽을 옮겨도 폭이 바뀌지 않는다 */
export function pageSlots(page: number, total: number): (number | '<' | '>')[] {
  const run = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
  if (total <= 7) return run(1, total);
  if (page <= 4) return [...run(1, 5), '>', total];
  if (page >= total - 3) return [1, '<', ...run(total - 4, total)];
  return [1, '<', page - 1, page, page + 1, '>', total];
}

/** 쌓인 것을 쪽으로 나눠 본다. 휴대폰에서는 "6 / 20"으로 줄어든다 */
export function Pagination({ label, page, total, onPageChange, className }: PaginationProps) {
  const slots = pageSlots(page, total);
  const beside = (way: '<' | '>') => {
    const at = slots.indexOf(way);
    return way === '<' ? Math.max(2, (slots[at + 1] as number) - 2) : Math.min(total - 1, (slots[at - 1] as number) + 2);
  };
  const item = (key: string, name: string, to: number, children: ReactNode, off = false) => (
    <button
      key={key} type="button" aria-label={name} disabled={off} aria-current={key === `p${page}` ? 'page' : undefined} onClick={() => onPageChange(to)}
      className={cn('inline-flex h-size-control-m min-w-size-control-m flex-none cursor-pointer items-center justify-center rounded-4 px-space-4 text-body-regular text-neutral-2 transition-colors hover:bg-neutral-1-hover hover:text-neutral-2-hover active:bg-neutral-1-pressed active:text-neutral-2-pressed disabled:cursor-default disabled:bg-transparent disabled:text-neutral-disabled aria-[current=page]:cursor-default aria-[current=page]:bg-brand-selected aria-[current=page]:text-body-bold aria-[current=page]:text-brand-selected [&>svg]:size-space-16', FOCUS)}
    >
      {children}
    </button>
  );
  return (
    <nav data-kion="pagination" aria-label={label} className={cn('inline-flex items-center gap-space-4', className)}>
      {item('prev', '이전 쪽', page - 1, <ChevronLeft />, page <= 1)}
      <span className="contents max-md:hidden">{slots.map((s) => (s === '<' ? item(s, '앞의 숨은 쪽 보기', beside(s), '…') : s === '>' ? item(s, '뒤의 숨은 쪽 보기', beside(s), '…') : item(`p${s}`, `${s}쪽`, s, s)))}</span>
      <span className="px-space-8 text-body-regular text-neutral-2 md:hidden"><b className="text-body-bold text-neutral-1">{page}</b> / {total}</span>
      {item('next', '다음 쪽', page + 1, <ChevronRight />, page >= total)}
    </nav>
  );
}
