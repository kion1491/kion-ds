import type { ReactElement, ReactNode } from 'react';
import { SizeContext } from './button.js';
import { cn } from './cn.js';

export type EmptyStateProps = {
  /** 왜 비었는지 */
  children: ReactNode;
  title?: string;
  /** lucide-react 아이콘 */
  icon?: ReactElement;
  /** s 목록 안 한 줄 · m(기본) 위젯 · 패널 · l 화면 전체 */
  size?: 's' | 'm' | 'l';
  /** 다음에 할 행동 — 보조 버튼 하나둘. 할 수 있는 일이 없으면 비운다 */
  actions?: ReactNode;
  className?: string;
};

/** 비었거나 불러오지 못한 자리 — 왜 그런지와 다음 행동 */
export function EmptyState({ children, title, icon, size = 'm', actions, className }: EmptyStateProps) {
  if (size === 's') return <p data-kion="empty-state" className={cn('w-full text-body-regular text-neutral-3', className)}>{children}</p>;
  const l = size === 'l';
  return (
    <div data-kion="empty-state" className={cn('flex h-full min-h-fit w-full flex-col items-center justify-center text-center text-body-regular wrap-anywhere break-keep text-neutral-3 [&>svg]:flex-none [&>svg]:icon-large', l ? '[&>svg]:mb-space-16 [&>svg]:size-space-48' : '[&>svg]:mb-space-12 [&>svg]:size-space-32', className)}>
      {icon}
      {title && <p className={cn('mb-space-4 text-neutral-1', l ? 'text-heading-5-bold' : 'text-body-bold')}>{title}</p>}
      <p>{children}</p>
      {actions && <SizeContext value={l ? 'm' : 's'}><div className={cn('flex justify-center', l ? 'mt-space-20 gap-space-gap-control-m' : 'mt-space-12 gap-space-gap-control-s')}>{actions}</div></SizeContext>}
    </div>
  );
}
