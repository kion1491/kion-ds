'use client';
import { NumberField as Base } from '@base-ui/react/number-field';
import { Minus, Plus } from 'lucide-react';
import { IconButton } from './button.js';
import { cn } from './cn.js';
import { fieldBox, FieldFrame, INPUT, type FieldFrameProps, type FieldSize } from './field.js';

export type NumberFieldProps = FieldFrameProps & {
  value?: number | null;
  defaultValue?: number | null;
  /** 비우면 null */
  onValueChange?: (value: number | null) => void;
  min?: number;
  max?: number;
  /** 한 번에 늘고 주는 크기 */
  step?: number;
  /** 숫자 뒤 — "명" · "원" */
  unit?: string;
  size?: Exclude<FieldSize, 's'>;
  /** −/+ 를 숨긴다. 금액처럼 하나씩 올리지 않는 값 */
  hideButtons?: boolean;
  placeholder?: string;
  required?: boolean;
};

/** 숫자. −/+ 로 하나씩 바꾸고 직접 적기도 한다. 천 단위 쉼표는 저절로 붙는다 */
export function NumberField({ label, hideLabel, labelPosition, optional, help, error, success, disabled, name, className, value, defaultValue, onValueChange, min, max, step = 1, unit, size = 'm', hideButtons, placeholder, required }: NumberFieldProps) {
  const button = (kind: 'Decrement' | 'Increment') => {
    const Part = Base[kind], plus = kind === 'Increment';
    return <Part render={<IconButton label={`${label} ${plus ? '늘리기' : '줄이기'}`} variant="ghost" size={size === 'm' ? 'xs' : 's'} className={plus ? '-me-space-4' : '-ms-space-4'}>{plus ? <Plus /> : <Minus />}</IconButton>} />;
  };
  return (
    <FieldFrame kind="number-field" {...{ label, hideLabel, labelPosition, optional, help, error, success, disabled, name, className, size }}>
      <Base.Root value={value} defaultValue={defaultValue ?? undefined} onValueChange={(next) => onValueChange?.(next)} min={min} max={max} step={step} largeStep={step * 10} disabled={disabled} required={required}>
        <Base.Group className={fieldBox({ size, state: disabled ? 'disabled' : error ? 'error' : 'default' })}>
          {!hideButtons && button('Decrement')}
          <Base.Input aria-label={hideLabel ? label : undefined} aria-invalid={error ? true : undefined} placeholder={placeholder} className={cn(INPUT, 'tabular-nums', hideButtons ? 'text-end' : 'text-center')} />
          {unit && <span className={cn('flex-none', disabled ? 'text-neutral-disabled' : 'text-neutral-2')}>{unit}</span>}
          {!hideButtons && button('Increment')}
        </Base.Group>
      </Base.Root>
    </FieldFrame>
  );
}
