'use client';
import type { ReactElement, ReactNode } from 'react';
import { ArrowDown, ArrowUp, Info } from 'lucide-react';
import { cn } from './cn.js';
import { MeterBar } from './meter.js';
import { FOCUS } from './styles.js';
import { Tooltip, Truncate } from './tooltip.js';

export type StatisticProps = {
  label: string;
  value: string | number;
  unit?: string;
  size?: 'm' | 'l';
  /** 이름 앞 — Dot 등 */
  leading?: ReactElement;
  /** 어떻게 센 값인지. ⓘ에 뜬다 */
  info?: string;
  /** 앞 기간과의 차이. label은 읽어 주는 글 — "지난주보다 3건 늘어남" */
  delta?: { value: string; direction: 'up' | 'down'; tone?: 'good' | 'bad' | 'neutral'; label: string };
  /** 아래 막대 */
  meter?: { value: number; max?: number };
  description?: ReactNode;
  className?: string;
};

/** 큰 숫자 하나 */
export function Statistic({ label, value, unit, size = 'm', leading, info, delta, meter, description, className }: StatisticProps) {
  const l = size === 'l';
  const Arrow = delta?.direction === 'up' ? ArrowUp : ArrowDown;
  return (
    <div data-kion="statistic" className={cn('flex min-w-0 flex-col', l ? 'gap-space-8' : 'gap-space-4', className)}>
      <div className={cn('flex min-w-0 items-center gap-space-6 text-neutral-2', l ? 'text-body-bold' : 'text-caption-bold')}>
        {leading}
        <Truncate>{label}</Truncate>
        {info && <Tooltip content={info}><button type="button" aria-label={`${label} 설명`} className={cn('flex-none rounded-4 text-neutral-3 [&>svg]:size-space-16', FOCUS)}><Info /></button></Tooltip>}
      </div>
      <div className="flex min-w-0 flex-wrap items-baseline gap-x-space-8">
        <span className={cn('whitespace-nowrap text-neutral-1 tabular-nums', l ? 'text-heading-1-bold' : 'text-heading-3-bold')}>
          {value}{unit && <span className={cn('ms-space-2 text-neutral-2', l ? 'text-heading-5-medium' : 'text-body-regular')}>{unit}</span>}
        </span>
        {delta && (
          <span role="img" aria-label={delta.label} className={cn('inline-flex items-center gap-space-2 whitespace-nowrap tabular-nums', l ? 'text-body-medium' : 'text-caption-medium', { good: 'text-success-1', bad: 'text-danger-1', neutral: 'text-neutral-3' }[delta.tone ?? 'neutral'])}>
            <Arrow className="size-space-16" />{delta.value}
          </span>
        )}
      </div>
      {meter && <MeterBar value={meter.value} max={meter.max} size={l ? 'm' : 's'} aria-label={label} className="mt-space-4" />}
      {description && <div className={cn('text-neutral-3', l ? 'text-body-regular' : 'text-caption-regular', meter && !l && 'mt-space-4')}>{description}</div>}
    </div>
  );
}
