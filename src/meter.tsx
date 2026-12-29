'use client';
import { useId, type ReactNode } from 'react';
import { cn } from './cn.js';
import { SOLID, type Color } from './styles.js';
import { Dot } from './status-indicator.js';
import { Truncate } from './tooltip.js';

/** 막대만. 옆이나 위에 값 글이 있을 때 */
export function MeterBar({ value, max = 100, color = 'blue', size = 'm', className, ...aria }: { value: number; max?: number; color?: Color | 'brand'; size?: 's' | 'm'; className?: string; 'aria-label'?: string; 'aria-labelledby'?: string; 'aria-valuetext'?: string }) {
  return (
    <div data-kion="meter-bar" role="meter" aria-valuemin={0} aria-valuemax={max} aria-valuenow={Math.min(value, max)} {...aria} className={cn('w-full flex-none overflow-hidden rounded-full bg-neutral-4 forced-color-adjust-none', size === 'm' ? 'h-space-8' : 'h-space-4', className)}>
      <span className={cn('block h-full rounded-[inherit]', color === 'brand' ? 'bg-brand-1' : SOLID[color])} style={{ width: `${Math.min(100, Math.max(0, (value / max) * 100))}%` }} />
    </div>
  );
}

export type MeterProps = {
  label: string;
  value: number;
  max?: number;
  /** 보이는 값 — "6명" */
  valueText?: string;
  showPercent?: boolean;
  color?: Color | 'brand';
  /** 이름 앞 색 점 */
  dot?: boolean;
  size?: 's' | 'm';
  /** 이름 · 막대 · 값을 한 줄에 */
  inline?: boolean;
  /** 이름 뒤 */
  end?: ReactNode;
  className?: string;
};

/** 전체 가운데 얼마인지. 끝나 가는 일은 ProgressBar */
export function Meter({ label, value, max = 100, valueText = String(value), showPercent, color, dot, size = 'm', inline, end, className }: MeterProps) {
  const id = useId();
  const percent = `${Math.round((value / max) * 100)}%`;
  const s = size === 's';
  return (
    <div data-kion="meter" className={cn('flex w-full min-w-0 items-center text-neutral-1', s ? 'text-caption-regular' : 'text-body-regular', inline ? 'gap-space-12' : cn('flex-wrap gap-x-space-8', s ? 'gap-y-space-4' : 'gap-y-space-8'), className)}>
      <span className={cn('flex min-w-0 items-center gap-space-8', inline ? 'flex-[0_1_120px]' : 'flex-1')}>
        {dot && color && color !== 'brand' && <Dot color={color} />}
        <Truncate id={id}>{label}</Truncate>
        {end}
      </span>
      <span className={cn('flex-none whitespace-nowrap', s ? 'text-caption-medium' : 'text-body-medium', inline && 'order-2 w-[56px] text-end')}>{valueText}</span>
      {showPercent && <span className={cn('flex-none whitespace-nowrap text-neutral-3', inline && 'order-3 w-space-40 text-end')}>{percent}</span>}
      <MeterBar value={value} max={max} color={color} size={size} aria-labelledby={id} aria-valuetext={showPercent ? `${valueText}, ${percent}` : valueText} className={inline ? 'order-1 w-auto min-w-space-40 flex-1' : undefined} />
    </div>
  );
}
