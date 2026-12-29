import type { ReactElement } from 'react';
import { cn } from './cn.js';
import { SOLID, type Color } from './styles.js';

export type InfoTagProps = {
  children: string;
  /** 굵게 붙는 값 — 업무번호 660736 */
  value?: string | number;
  /** neutral(기본) · info · warning · danger */
  tone?: 'neutral' | 'info' | 'warning' | 'danger';
  size?: 'xs' | 's';
  icon?: ReactElement;
  className?: string;
};

/** 이름 옆에 붙는 짧은 정보. 누를 수 없다. 상태는 StatusTag */
export function InfoTag({ children, value, tone = 'neutral', size = 's', icon, className }: InfoTagProps) {
  return (
    <span
      data-kion="info-tag"
      className={cn('inline-flex max-w-full min-w-0 items-center gap-space-4 rounded-full border bg-neutral-1 px-control-s align-middle text-caption-medium whitespace-nowrap [&_svg]:size-space-12 [&_svg]:flex-none',
        size === 's' ? 'h-space-24' : 'h-space-20',
        { neutral: 'border-neutral-1 text-neutral-2', info: 'border-info-1 text-info-1', warning: 'border-warning-1 text-warning-1', danger: 'border-danger-1 text-danger-1' }[tone], className)}
    >
      {icon}
      <span className="min-w-0 truncate">{children}</span>
      {value !== undefined && <span className="flex-none text-caption-bold text-neutral-1">{value}</span>}
    </span>
  );
}

/** 프로젝트 색 띠 */
export function ColorBar({ color = 'gray', wide, className }: { color?: Color; wide?: boolean; className?: string }) {
  return <span data-kion="color-bar" aria-hidden="true" className={cn('inline-block min-h-space-16 flex-none self-stretch align-middle forced-color-adjust-none', wide ? 'w-space-8' : 'w-space-4', SOLID[color], className)} />;
}
