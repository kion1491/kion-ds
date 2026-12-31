'use client';
import { Children, createContext, useContext, type ReactElement, type ReactNode } from 'react';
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
  /** 숫자 전체가 그 화면으로 가는 링크가 된다 — StatisticGrid 안에서 */
  href?: string;
  className?: string;
};

const Boxed = createContext(false);
const COLUMNS: Record<number, string> = { 1: '', 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4', 5: 'lg:grid-cols-5' };

export type StatisticGridProps = {
  /** 무엇의 숫자인지 — "오늘 매출" */
  label: string;
  /** 첫 숫자를 두 칸 폭의 옅은 브랜드 면으로 앞세운다. 가장 먼저 봐야 할 숫자가 있을 때 */
  lead?: boolean;
  /** Statistic 2 ~ 5개 */
  children: ReactNode;
  className?: string;
};

/** 화면 맨 위의 큰 숫자들. 휴대폰은 두 칸, 데스크톱은 한 줄 */
export function StatisticGrid({ label, lead, children, className }: StatisticGridProps) {
  const count = Children.toArray(children).length + (lead ? 1 : 0);
  return (
    <Boxed value>
      <div data-kion="statistic-grid" role="group" aria-label={label} className={cn('grid min-w-0 grid-cols-2 gap-space-layout-gutter max-md:gap-space-12', COLUMNS[Math.min(5, count)], count % 2 === 1 && 'max-lg:*:last:col-span-2', lead && '*:first:col-span-2 *:first:border-brand-2 *:first:bg-brand-3', className)}>{children}</div>
    </Boxed>
  );
}

/** 큰 숫자 하나 */
export function Statistic({ label, value, unit, size, leading, info, delta, meter, description, href, className }: StatisticProps) {
  const boxed = useContext(Boxed);
  const l = (size ?? (boxed ? 'l' : 'm')) === 'l';
  const Arrow = delta?.direction === 'up' ? ArrowUp : ArrowDown;
  return (
    <div data-kion="statistic" className={cn('flex min-w-0 flex-col', l ? 'gap-space-8' : 'gap-space-4', boxed && 'relative rounded-8 border border-neutral-1 bg-neutral-1 p-space-inset-container-m max-md:p-space-12', boxed && href && 'hover:bg-neutral-1-hover has-[a:focus-visible]:shadow-focus', className)}>
      <div className={cn('flex min-w-0 items-center gap-space-6 text-neutral-2', l ? 'text-body-bold' : 'text-caption-bold')}>
        {leading}
        {href ? <a href={href} className="min-w-0 truncate text-inherit no-underline outline-none after:absolute after:inset-0 after:rounded-8">{label}</a> : <Truncate>{label}</Truncate>}
        {info && <Tooltip content={info}><button type="button" aria-label={`${label} 설명`} className={cn('relative z-1 flex-none rounded-4 text-neutral-3 [&>svg]:size-space-16', FOCUS)}><Info /></button></Tooltip>}
      </div>
      <div className="flex min-w-0 flex-wrap items-baseline gap-x-space-8">
        <span className={cn('whitespace-nowrap text-neutral-1 tabular-nums', l ? cn('text-heading-1-bold', boxed && 'max-md:text-heading-3-bold') : 'text-heading-3-bold')}>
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
