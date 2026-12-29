import type { ReactNode } from 'react';
import { cn } from './cn.js';

export type NotificationBadgeProps = {
  /** 숫자는 999를 넘으면 "999+"로 줄인다. 새것 표시는 "N" */
  children: number | string;
  size?: 's' | 'm';
  className?: string;
};

/** 읽지 않은 수. 아이콘 위에 얹을 때는 IconButton의 badge를 쓴다 */
export function NotificationBadge({ children, size = 's', className }: NotificationBadgeProps) {
  return (
    <span
      data-kion="notification-badge"
      className={cn('inline-flex flex-none items-center justify-center rounded-full bg-palette-red-1 align-middle whitespace-nowrap text-inverse-1',
        size === 's' ? 'h-space-16 min-w-space-16 px-space-4 text-caption-bold' : 'h-space-24 min-w-space-24 px-space-6 text-body-bold', className)}
    >
      {typeof children === 'number' && children > 999 ? '999+' : children}
    </span>
  );
}

/** 글 옆의 개수. unread는 읽지 않은 수 */
export function Count({ children, unread, className }: { children: ReactNode; unread?: boolean; className?: string }) {
  return <span data-kion="count" className={cn('flex-none text-body-regular whitespace-nowrap', unread ? 'text-palette-red-1' : 'text-neutral-3', className)}>{children}</span>;
}
