'use client';
import type { ReactElement } from 'react';
import { Radio } from '@base-ui/react/radio';
import { RadioGroup } from '@base-ui/react/radio-group';
import { cn } from './cn.js';
import { Tooltip } from './tooltip.js';

export type SegmentedControlProps<T extends string> = {
  /** 무엇을 고르는지 */
  label: string;
  /** 2 ~ 5개. icon을 주면 아이콘만 보이고 label은 이름이 된다 */
  options: { value: T; label: string; icon?: ReactElement }[];
  value?: T;
  defaultValue?: T;
  onValueChange?: (value: T) => void;
  size?: 's' | 'm';
  /** 폭을 나눠 채운다 */
  fill?: boolean;
  className?: string;
};

/** 같은 내용을 보는 방식을 바꾼다. 다른 내용으로 가면 Tabs */
export function SegmentedControl<T extends string>({ label, options, onValueChange, size = 's', fill, className, ...props }: SegmentedControlProps<T>) {
  const m = size === 'm';
  return (
    <RadioGroup
      {...props}
      data-kion="segmented-control"
      aria-label={label}
      onValueChange={onValueChange && ((next) => onValueChange(next as T))}
      className={cn('flex max-w-full flex-none items-center gap-space-2 rounded-6 bg-neutral-3 p-space-2 align-middle', m ? 'h-size-control-m' : 'h-size-control-s', fill ? 'w-full' : 'inline-flex', className)}
    >
      {options.map((o) => {
        const item = (
          <Radio.Root
            key={o.value}
            value={o.value}
            aria-label={o.icon ? o.label : undefined}
            className={cn('inline-flex flex-none cursor-pointer items-center justify-center rounded-4 whitespace-nowrap text-neutral-2 outline-2 outline-transparent hover:bg-neutral-3-hover focus-visible:z-1 focus-visible:shadow-focus data-checked:bg-segment data-checked:text-brand-selected data-checked:shadow-1 data-checked:hover:bg-segment-hover data-checked:focus-visible:shadow-focus [&>svg]:size-space-16',
              m ? 'h-size-control-s text-body-medium data-checked:text-body-bold' : 'h-size-control-xs text-caption-medium data-checked:text-caption-bold',
              o.icon ? (m ? 'w-size-control-s' : 'w-size-control-xs') : m ? 'px-space-inset-control-m' : 'px-space-inset-control-s', fill && 'min-w-0 flex-1')}
          >
            {o.icon ?? <span data-text={o.label} className="bold-spacer">{o.label}</span>}
          </Radio.Root>
        );
        return o.icon ? <Tooltip key={o.value} content={o.label}>{item}</Tooltip> : item;
      })}
    </RadioGroup>
  );
}
