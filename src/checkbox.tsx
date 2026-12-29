'use client';
import type { ReactNode } from 'react';
import { Checkbox as Base } from '@base-ui/react/checkbox';
import { CheckboxGroup as BaseGroup } from '@base-ui/react/checkbox-group';
import { cn } from './cn.js';
import { GroupFrame, type GroupFrameProps } from './field.js';

const CHECK = <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M13.292 3.296a.99.99 0 0 1 1.415 0 1.02 1.02 0 0 1 0 1.433l-7.882 7.975a.99.99 0 0 1-1.415 0L1.293 8.537a1.02 1.02 0 0 1 0-1.432.99.99 0 0 1 1.415 0l3.41 3.451z" /></svg>;
const DASH = <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M13.982 7a1.009 1.009 0 1 1 0 2H2.018a1.009 1.009 0 1 1 0-2z" /></svg>;

const BOX = 'flex flex-none items-center justify-center rounded-2 border transition-colors';

/** 그림만 — 줄 전체가 고르는 것일 때(메뉴 · 여럿 고르기 목록) */
export function CheckGlyph({ checked, disabled }: { checked: boolean; disabled?: boolean }) {
  return (
    <span aria-hidden="true" className={cn(BOX, 'size-space-16 [&>svg]:size-space-12',
      checked ? (disabled ? 'border-inverse-disabled bg-inverse-disabled text-inverse-disabled' : 'border-brand-1 bg-brand-1 text-inverse-1') : disabled ? 'border-neutral-disabled bg-neutral-disabled' : 'border-neutral-4 bg-neutral-1')}>
      {checked && CHECK}
    </span>
  );
}

type Name = { /** 옆에 보이는 글 */ label: ReactNode; 'aria-label'?: undefined } | { label?: undefined; /** 글이 없을 때(표 · 목록 줄) 이름 */ 'aria-label': string };

export type CheckboxProps = Name & {
  size?: 'm' | 'l';
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** 아래 항목이 일부만 골라졌다 */
  indeterminate?: boolean;
  disabled?: boolean;
  name?: string;
  /** CheckboxGroup 안에서 이 항목의 값 */
  value?: string;
  /** 묶음의 "전체 선택" */
  parent?: boolean;
  help?: string;
  error?: string;
  className?: string;
};

/** 고르거나 고르지 않는다. 저장을 눌러야 반영되는 켜고 끄기 */
export function Checkbox({ label, size = 'm', onCheckedChange, help, error, className, ...props }: CheckboxProps) {
  const l = size === 'l';
  const box = (
    <Base.Root
      {...props}
      data-kion={label === undefined ? 'checkbox' : undefined}
      onCheckedChange={onCheckedChange && ((next) => onCheckedChange(next))}
      aria-invalid={error ? true : undefined}
      className={cn(BOX, 'relative pointer-coarse:after:absolute pointer-coarse:after:-inset-space-10 cursor-pointer border-neutral-4 bg-neutral-1 text-inverse-1 outline-2 outline-transparent group-hover/check:border-neutral-5 hover:border-neutral-5 focus-visible:shadow-focus',
        'data-checked:border-brand-1 data-checked:bg-brand-1 group-hover/check:data-checked:border-brand-1-hover group-hover/check:data-checked:bg-brand-1-hover hover:data-checked:border-brand-1-hover hover:data-checked:bg-brand-1-hover',
        'data-indeterminate:border-brand-1 data-indeterminate:bg-brand-1 group-hover/check:data-indeterminate:bg-brand-1-hover',
        'data-disabled:pointer-events-none data-disabled:border-neutral-disabled data-disabled:bg-neutral-disabled data-disabled:data-checked:border-inverse-disabled data-disabled:data-checked:bg-inverse-disabled data-disabled:data-checked:text-inverse-disabled data-disabled:data-indeterminate:bg-inverse-disabled',
        l ? 'size-space-20 [&_svg]:size-space-16' : 'size-space-16 [&_svg]:size-space-12', label === undefined && className)}
    >
      <Base.Indicator render={(p, state) => <span {...p} className="flex">{state.indeterminate ? DASH : CHECK}</span>} />
    </Base.Root>
  );
  if (label === undefined) return box;
  return (
    <div data-kion="checkbox" className={cn('flex flex-col items-start gap-space-4', className)}>
      <label className={cn('group/check inline-flex cursor-pointer items-start text-body-regular text-neutral-1 has-data-disabled:cursor-default has-data-disabled:text-neutral-disabled', l ? 'min-h-size-control-l gap-space-gap-icon-l py-space-10' : 'min-h-size-control-m gap-space-gap-icon-m py-space-6')}>
        <span className="flex h-[1lh] items-center">{box}</span>
        <span className="min-w-0">{label}</span>
      </label>
      {(error || help) && <p className={cn('text-caption-regular', error ? 'text-danger-1' : 'text-neutral-3')}>{error || help}</p>}
    </div>
  );
}

export type CheckboxGroupProps = GroupFrameProps & {
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** 전체 선택을 둘 때 모든 항목의 값 */
  allValues?: string[];
  disabled?: boolean;
  /** 옆으로 놓는다 */
  horizontal?: boolean;
  children: ReactNode;
};

/** 여럿 고르기 */
export function CheckboxGroup({ label, hideLabel, optional, help, error, className, onValueChange, horizontal, ...props }: CheckboxGroupProps) {
  return (
    <GroupFrame kind="checkbox-group" {...{ label, hideLabel, optional, help, error, className }}>
      {(aria) => <BaseGroup {...props} {...aria} onValueChange={onValueChange && ((next) => onValueChange(next))} className={cn('flex', horizontal ? 'flex-wrap gap-x-space-gap-control-m' : 'flex-col')} />}
    </GroupFrame>
  );
}
