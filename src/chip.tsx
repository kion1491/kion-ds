'use client';
import { createContext, useContext, type ReactElement, type ReactNode } from 'react';
import { Checkbox } from '@base-ui/react/checkbox';
import { CheckboxGroup } from '@base-ui/react/checkbox-group';
import { Radio } from '@base-ui/react/radio';
import { RadioGroup } from '@base-ui/react/radio-group';
import { X } from 'lucide-react';
import { Avatar } from './avatar.js';
import { cn } from './cn.js';
import { Dot } from './status-indicator.js';
import { FOCUS, type Color } from './styles.js';

const Ctx = createContext<{ multiple: boolean; size: 's' | 'm' }>({ multiple: false, size: 's' });

type ChipBase = { /** 무엇을 고르는지 */ label: string; size?: 's' | 'm'; disabled?: boolean; children: ReactNode; className?: string };
export type ChipGroupProps =
  | (ChipBase & { multiple?: false; value?: string; defaultValue?: string; onValueChange?: (value: string) => void })
  | (ChipBase & { /** 여럿 고르기 */ multiple: true; value?: string[]; defaultValue?: string[]; onValueChange?: (value: string[]) => void });

/** 조건을 눌러 고르는 줄 */
export function ChipGroup(props: ChipGroupProps) {
  const cls = cn('flex flex-wrap items-center', props.size === 'm' ? 'gap-space-gap-control-m' : 'gap-space-gap-control-s', props.className);
  const shared = { 'data-kion': 'chip-group', 'aria-label': props.label, disabled: props.disabled, className: cls };
  const ctx = { multiple: Boolean(props.multiple), size: props.size ?? 's' } as const;
  if (props.multiple) return <Ctx value={ctx}><CheckboxGroup {...shared} value={props.value} defaultValue={props.defaultValue} onValueChange={(v) => props.onValueChange?.(v)}>{props.children}</CheckboxGroup></Ctx>;
  return <Ctx value={ctx}><RadioGroup {...shared} value={props.value} defaultValue={props.defaultValue} onValueChange={(v) => props.onValueChange?.(v as string)}>{props.children}</RadioGroup></Ctx>;
}

export type ChipProps = { value: string; children: string; count?: number; icon?: ReactElement; disabled?: boolean };

/** ChipGroup 안의 하나 */
export function Chip({ value, children, count, icon, disabled }: ChipProps) {
  const { multiple, size } = useContext(Ctx);
  const m = size === 'm';
  const className = cn('group/chip inline-flex max-w-full flex-none cursor-pointer items-center rounded-4 border border-neutral-4 bg-neutral-1 align-middle whitespace-nowrap text-neutral-2 hover:bg-neutral-1-hover [&>svg]:flex-none', FOCUS,
    m ? 'h-size-control-m gap-space-gap-icon-m px-control-m text-body-medium data-checked:text-body-bold [&>svg]:size-space-16' : 'h-size-control-s gap-space-gap-icon-s px-control-s text-caption-medium data-checked:text-caption-bold [&>svg]:size-space-12',
    multiple ? 'data-checked:border-brand-selected data-checked:bg-brand-selected data-checked:text-brand-selected data-checked:hover:bg-brand-selected-hover'
      : 'data-checked:border-transparent data-checked:bg-inverse-2 data-checked:text-inverse-1 data-checked:hover:bg-inverse-2-hover',
    'data-disabled:pointer-events-none data-disabled:border-neutral-disabled data-disabled:bg-neutral-disabled data-disabled:text-neutral-disabled',
    !multiple && 'data-disabled:data-checked:border-transparent data-disabled:data-checked:bg-inverse-disabled data-disabled:data-checked:text-inverse-disabled');
  const inner = (
    <>
      {icon}
      <span data-text={children} className="bold-spacer">{children}</span>
      {count !== undefined && <span className={cn('text-neutral-3 group-data-checked/chip:text-current group-data-disabled/chip:text-current', m ? '-ms-space-4 text-body-regular' : '-ms-space-2 text-caption-regular')}>{count}</span>}
    </>
  );
  return multiple
    ? <Checkbox.Root data-kion="chip" value={value} disabled={disabled} className={className}>{inner}</Checkbox.Root>
    : <Radio.Root data-kion="chip" value={value} disabled={disabled} className={className}>{inner}</Radio.Root>;
}

const HOLD = 'inline-flex max-w-full flex-none items-center rounded-4 bg-neutral-3 pe-space-2 align-middle text-neutral-1 outline-1 outline-transparent hover:bg-neutral-3-hover has-[>:first-child:focus-visible]:shadow-focus has-disabled:pointer-events-none has-disabled:bg-neutral-disabled has-disabled:text-neutral-disabled';
const BODY = 'inline-flex h-full min-w-0 items-center rounded-[inherit] text-left whitespace-nowrap outline-none enabled:cursor-pointer';

function Remove({ name, onRemove, disabled, size }: { name: string; onRemove: () => void; disabled?: boolean; size: 's' | 'm' }) {
  return <button type="button" disabled={disabled} aria-label={`${name} 지우기`} onClick={onRemove} className={cn('inline-flex size-space-24 flex-none cursor-pointer items-center justify-center rounded-4 text-neutral-2 hover:bg-neutral-3-pressed disabled:text-neutral-disabled', FOCUS, size === 'm' ? '[&>svg]:size-space-16' : '[&>svg]:size-space-12')}><X /></button>;
}

export type InputChipProps = {
  /** 조건 이름 — "상태" */
  label?: string;
  /** 고른 값 — "진행" */
  value: string;
  dot?: Color;
  /** 누르면 값을 바꾼다 */
  onClick?: () => void;
  onRemove: () => void;
  size?: 's' | 'm';
  disabled?: boolean;
  className?: string;
};

/** 걸어 둔 조건이나 넣은 값 하나. ×로 뺀다. Backspace · Delete로도 빠진다 */
export function InputChip({ label, value, dot, onClick, onRemove, size = 's', disabled, className }: InputChipProps) {
  const m = size === 'm';
  return (
    <span data-kion="input-chip" className={cn(HOLD, m ? 'h-size-control-m' : 'h-size-control-s', className)}>
      <button type="button" disabled={disabled} onClick={onClick} onKeyDown={(e) => { if (e.key === 'Backspace' || e.key === 'Delete') onRemove(); }} className={cn(BODY, 'gap-space-4', m ? 'pe-space-4 ps-space-12 text-body-medium' : 'pe-space-2 ps-space-8 text-caption-medium')}>
        {dot && <Dot color={dot} />}
        {label && <span className={cn('flex-none', m ? 'text-body-bold' : 'text-caption-bold')}>{label}</span>}
        <span className="min-w-0 truncate">{value}</span>
      </button>
      <Remove name={label ? `${label} ${value}` : value} onRemove={onRemove} disabled={disabled} size={size} />
    </span>
  );
}

/** 고른 사람 하나 */
export function AvatarChip({ name, src, onClick, onRemove, disabled, className }: { name: string; src?: string; onClick?: () => void; onRemove: () => void; disabled?: boolean; className?: string }) {
  return (
    <span data-kion="avatar-chip" className={cn(HOLD, 'h-size-control-m', className)}>
      <button type="button" disabled={disabled} onClick={onClick} onKeyDown={(e) => { if (e.key === 'Backspace' || e.key === 'Delete') onRemove(); }} className={cn(BODY, 'gap-space-gap-icon-m pe-space-4 ps-space-4 text-body-medium')}>
        <Avatar src={src} size="s" />
        <span className="min-w-0 truncate">{name}</span>
      </button>
      <Remove name={name} onRemove={onRemove} disabled={disabled} size="m" />
    </span>
  );
}
