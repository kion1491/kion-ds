'use client';
import type { ReactNode } from 'react';
import { Radio as Base } from '@base-ui/react/radio';
import { RadioGroup as BaseGroup } from '@base-ui/react/radio-group';
import { cn } from './cn.js';
import { GroupFrame, type GroupFrameProps } from './field.js';

export type RadioGroupProps = GroupFrameProps & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  name?: string;
  disabled?: boolean;
  /** 옆으로 놓는다 */
  horizontal?: boolean;
  children: ReactNode;
};

/** 둘에서 넷 가운데 하나. 다섯부터는 Dropdown */
export function RadioGroup({ label, hideLabel, optional, help, error, className, onValueChange, horizontal, ...props }: RadioGroupProps) {
  return (
    <GroupFrame kind="radio-group" {...{ label, hideLabel, optional, help, error, className }}>
      {(aria) => <BaseGroup {...props} {...aria} onValueChange={onValueChange && ((next) => onValueChange(next as string))} className={cn('flex', horizontal ? 'flex-wrap gap-x-space-gap-control-m' : 'flex-col')} />}
    </GroupFrame>
  );
}

export type RadioProps = { value: string; children: ReactNode; size?: 'm' | 'l'; disabled?: boolean; className?: string };

/** RadioGroup 안의 하나 */
export function Radio({ value, children, size = 'm', disabled, className }: RadioProps) {
  const l = size === 'l';
  return (
    <label data-kion="radio" className={cn('group/radio inline-flex cursor-pointer items-start text-body-regular text-neutral-1 has-data-disabled:cursor-default has-data-disabled:text-neutral-disabled', l ? 'min-h-size-control-l gap-space-gap-icon-l py-space-10' : 'min-h-size-control-m gap-space-gap-icon-m py-space-6', className)}>
      <span className="flex h-[1lh] items-center">
        <Base.Root
          value={value}
          disabled={disabled}
          className={cn('flex flex-none cursor-pointer items-center justify-center rounded-full border border-neutral-4 bg-neutral-1 text-brand-1 transition-colors outline-2 outline-transparent group-hover/radio:border-neutral-5 focus-visible:shadow-focus data-checked:border-brand-1 group-hover/radio:data-checked:border-brand-1-hover group-hover/radio:data-checked:text-brand-1-hover data-disabled:border-neutral-disabled data-disabled:bg-neutral-disabled data-disabled:text-disabled-dot', l ? 'size-space-20' : 'size-space-16')}
        >
          <Base.Indicator className={cn('rounded-full bg-current', l ? 'size-space-10' : 'size-space-8')} />
        </Base.Root>
      </span>
      <span className="min-w-0">{children}</span>
    </label>
  );
}
