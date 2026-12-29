'use client';
import { Progress } from '@base-ui/react/progress';
import { cn } from './cn.js';

export type SpinnerProps = {
  /** 읽어 주는 이름 */
  label?: string;
  /** 이름을 화면에도 보인다 */
  showLabel?: boolean;
  size?: 's' | 'm' | 'l';
  /** 어두운 바탕 위 */
  inverse?: boolean;
  className?: string;
};

/** 얼마나 걸릴지 모르는 기다림. 내용의 모양을 알면 Skeleton, 얼마나 됐는지 알면 ProgressBar */
export function Spinner({ label = '불러오는 중', showLabel, size = 'm', inverse, className }: SpinnerProps) {
  return (
    <span data-kion="spinner" role="status" aria-label={showLabel ? undefined : label} className={cn('inline-flex flex-col items-center gap-space-12', className)}>
      <span aria-hidden="true" className={cn('relative flex-none animate-spinner motion-reduce:[animation-duration:2.4s]', { s: 'size-space-16', m: 'size-space-24', l: 'size-space-48' }[size])}>
        <span className={cn('absolute inset-0 rounded-full', { s: 'border-2', m: 'border-3', l: 'border-4' }[size], inverse ? 'border-inverse-focus opacity-35' : 'border-spinner-track')} />
        <span className={cn('absolute inset-0 rounded-full border-transparent', { s: 'border-2', m: 'border-3', l: 'border-4' }[size], inverse ? 'border-t-inverse-focus' : 'border-t-brand-1')} />
      </span>
      {showLabel && <span className={cn('text-body-regular', inverse ? 'text-inverse-1' : 'text-neutral-2')}>{label}</span>}
    </span>
  );
}

/** 내용이 올 자리. 폭과 (rect면) 높이를 className으로 준다. 묶음에 aria-busy를 단다 */
export function Skeleton({ shape = 'line', className }: { shape?: 'line' | 'rect'; className?: string }) {
  return <span data-kion="skeleton" aria-hidden="true" className={cn('block animate-skeleton bg-skeleton motion-reduce:animate-none', shape === 'line' ? 'h-space-12 rounded-4' : 'rounded-8', className)} />;
}

export type ProgressBarProps = {
  label: string;
  /** 0 ~ 100. 모르면 비운다 */
  value?: number;
  size?: 's' | 'm';
  error?: boolean;
  className?: string;
};

/** 끝나 가는 일이 얼마나 됐는지 */
export function ProgressBar({ label, value, size = 'm', error, className }: ProgressBarProps) {
  const unknown = value === undefined;
  return (
    <Progress.Root data-kion="progress-bar" value={value ?? null} aria-label={label} className={cn('w-full', className)}>
      <Progress.Track className={cn('block overflow-hidden rounded-full bg-neutral-4', size === 'm' ? 'h-space-8' : 'h-space-4')}>
        <Progress.Indicator className={cn('block h-full rounded-[inherit]', error ? 'bg-danger-1' : 'bg-brand-1', unknown ? (error ? 'w-full' : 'w-[35%] animate-progress') : 'transition-[width]')} />
      </Progress.Track>
    </Progress.Root>
  );
}
