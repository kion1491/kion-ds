'use client';
import type { ReactNode } from 'react';
import { Check, X } from 'lucide-react';
import { cn } from './cn.js';
import { useNarrow } from './use-width.js';

export type Step = {
  title: string;
  /** 제목 아래 한 줄 — 언제 · 누가 */
  description?: ReactNode;
};

export type StepsProps = {
  /** 무엇의 단계인지 — "배송 진행" */
  label: string;
  steps: Step[];
  /** 지금 단계의 차례. 0부터. steps의 수와 같으면 모두 끝난 것 */
  current: number;
  /** 지금 단계에서 멈췄다 */
  error?: boolean;
  /** 세로로 쌓는다. 좁은 자리에서는 저절로 세로가 된다 */
  vertical?: boolean;
  className?: string;
};

/** 정해진 차례 가운데 어디까지 왔는지 — 주문 · 신청 · 가입. 얼마나 됐는지(%)는 ProgressBar */
export function Steps({ label, steps, current, error, vertical, className }: StepsProps) {
  const [box, narrow] = useNarrow<HTMLDivElement>(steps.length * 120);
  const down = vertical || narrow;
  return (
    <div ref={box} data-kion="steps" className={cn('min-w-0', className)}>
      <ol aria-label={label} className={cn('flex min-w-0 text-body-regular', down && 'flex-col')}>
        {steps.map((step, i) => {
          const state = i < current ? 'done' : i > current ? 'next' : error ? 'error' : 'now';
          const mark = (
            <span aria-hidden="true" className={cn('inline-flex size-space-24 flex-none items-center justify-center rounded-full border text-caption-bold forced-color-adjust-none [&>svg]:size-space-12',
              { done: 'border-brand-1 bg-brand-1 text-inverse-1', now: 'border-brand-1 bg-neutral-1 text-brand-1 shadow-[inset_0_0_0_1px_var(--border-color-brand-1)]', error: 'border-danger-1 bg-danger-1 text-inverse-1', next: 'border-neutral-3 bg-neutral-1 text-neutral-3' }[state])}>
              {state === 'done' ? <Check /> : state === 'error' ? <X /> : i + 1}
            </span>
          );
          const line = (on: boolean, side: string) => <span aria-hidden="true" className={cn(side, on ? 'border-brand-1' : 'border-neutral-1')} />;
          const text = (
            <span className={cn('flex min-w-0 flex-col gap-space-2', down ? 'pb-space-16' : 'mt-space-8 items-center px-space-4 text-center')}>
              <span className={cn('wrap-anywhere', state === 'next' ? 'text-neutral-3' : state === 'done' ? 'text-body-medium' : 'text-body-bold', state === 'error' && 'text-danger-1')}>
                {step.title}<span className="sr-only">{{ done: ' — 끝남', now: ' — 지금', error: ' — 멈춤', next: ' — 아직' }[state]}</span>
              </span>
              {step.description && <span className="text-caption-regular text-neutral-3 wrap-anywhere">{step.description}</span>}
            </span>
          );
          const last = i === steps.length - 1;
          return down ? (
            <li key={i} aria-current={i === current ? 'step' : undefined} className="flex min-w-0 gap-space-12">
              <span className="flex flex-none flex-col items-center">{mark}{!last && line(i < current, 'min-h-space-16 flex-1 border-s-2')}</span>
              {text}
            </li>
          ) : (
            <li key={i} aria-current={i === current ? 'step' : undefined} className="flex min-w-0 flex-1 flex-col">
              <span className="flex items-center">{line(i <= current && i > 0, cn('flex-1 border-t-2', i === 0 && 'invisible'))}{mark}{line(i < current, cn('flex-1 border-t-2', last && 'invisible'))}</span>
              {text}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
