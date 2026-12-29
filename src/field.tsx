'use client';
import { useId, type ReactNode } from 'react';
import { Field } from '@base-ui/react/field';
import { cva } from 'class-variance-authority';
import { cn } from './cn.js';

export type FieldSize = 's' | 'm' | 'l' | 'xl';

/** 모든 필드가 함께 받는 것 */
export type FieldFrameProps = {
  /** 필드의 이름. 화면에서 숨겨도(hideLabel) 반드시 적는다 */
  label: string;
  /** 레이블을 화면에 두지 않는다. 이름은 aria-label로 남는다 */
  hideLabel?: boolean;
  /** top(기본) · side 레이블을 왼쪽에 */
  labelPosition?: 'top' | 'side';
  /** 레이블 뒤에 "(선택)" */
  optional?: boolean;
  /** 도움말 */
  help?: string;
  /** 오류 글. 왜 안 되는지와 어떻게 고치는지. 적으면 필드가 오류 모양이 된다 */
  error?: string;
  /** 성공 글 */
  success?: string;
  disabled?: boolean;
  name?: string;
  /** 자리(바깥 여백 · 폭)만 */
  className?: string;
};

export const fieldBox = cva('flex items-center rounded-4 border transition-colors outline-2 outline-transparent [&>svg]:flex-none', {
  variants: {
    size: {
      s: 'h-size-control-s min-h-size-control-s px-control-s gap-space-gap-icon-s text-caption-regular [&>svg]:size-space-12',
      m: 'h-size-control-m min-h-size-control-m px-control-m gap-space-gap-icon-m text-body-regular [&>svg]:size-space-16',
      l: 'h-size-control-l min-h-size-control-l px-control-l gap-space-gap-icon-l text-body-regular [&>svg]:size-space-16',
      xl: 'h-size-control-xl min-h-size-control-xl px-control-xl gap-space-gap-icon-xl text-heading-5-regular [&>svg]:size-space-20',
    },
    state: {
      default: 'border-neutral-1 bg-neutral-1 hover:border-neutral-1-hover focus-within:border-neutral-focus has-[[aria-expanded=true]]:border-neutral-focus [&>svg]:text-neutral-3',
      inline: 'border-transparent bg-transparent hover:border-neutral-1 hover:bg-neutral-1 focus-within:border-neutral-focus focus-within:bg-neutral-1 has-[[aria-expanded=true]]:border-neutral-focus [&>svg]:text-neutral-3',
      error: 'border-danger-1 bg-neutral-1 [&>svg]:text-neutral-3', // 고칠 때까지 남는다 — 포커스 중에도 빨간 테두리
      disabled: 'pointer-events-none border-neutral-disabled bg-neutral-disabled text-neutral-disabled [&>svg]:text-neutral-disabled',
    },
  },
});

export const INPUT = 'pointer-coarse:text-heading-5-regular w-full min-w-0 flex-1 appearance-none text-ellipsis bg-transparent text-neutral-1 outline-none placeholder:text-neutral-4 placeholder:opacity-100 disabled:text-neutral-disabled disabled:opacity-100 disabled:placeholder:text-neutral-disabled [&::-webkit-search-cancel-button]:hidden';

/** 레이블 + 필드 + 도움말 · 오류 */
export function FieldFrame({ kind, label, hideLabel, labelPosition = 'top', optional, help, error, success, disabled, name, className, size = 'm', count, nativeLabel = true, children }: FieldFrameProps & {
  kind: string; size?: FieldSize; count?: string | null; nativeLabel?: boolean; children: ReactNode;
}) {
  const small = size === 's';
  const side = labelPosition === 'side';
  const message = error || success || help;
  return (
    <Field.Root data-kion={kind} name={name} invalid={Boolean(error)} disabled={disabled} className={cn('flex min-w-0 gap-space-8', side ? 'items-start' : 'flex-col', className)}>
      {!hideLabel && (
        <Field.Label
          nativeLabel={nativeLabel}
          render={nativeLabel ? undefined : <span />}
          className={cn('flex items-center gap-space-4 text-neutral-1', small ? 'text-caption-medium' : 'text-body-medium',
            side && 'w-space-64 flex-none flex-wrap gap-y-0', side && { s: 'min-h-size-control-s', m: 'min-h-size-control-m', l: 'min-h-size-control-l', xl: 'min-h-size-control-xl' }[size])}
        >
          <span className="min-w-0 wrap-anywhere">{label}</span>
          {optional && <span className={cn('flex-none text-neutral-3', small ? 'text-caption-regular' : 'text-body-regular')}>(선택)</span>}
        </Field.Label>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-space-4">
        {children}
        {(message || count) && (
          <div className="flex items-start gap-space-8 text-caption-regular text-neutral-3">
            {error ? <Field.Error match className="min-w-0 flex-1 wrap-anywhere text-danger-1">{error}</Field.Error>
              : message && <Field.Description className={cn('min-w-0 flex-1 wrap-anywhere', success && 'text-success-1')}>{message}</Field.Description>}
            {count && <span className="ms-auto flex-none">{count}</span>}
          </div>
        )}
      </div>
    </Field.Root>
  );
}

// 값을 화면이 쥐고 있어도(value) onChange로 알려지도록 진짜 입력처럼 바꾼다
export function setNativeValue(input: HTMLInputElement | HTMLTextAreaElement, value: string) {
  const proto = input instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(proto, 'value')!.set!.call(input, value);
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

export type GroupFrameProps = {
  /** 묶음의 제목. 화면에 보인다 */
  label: string;
  /** 제목을 화면에 두지 않는다 — 바로 위에 같은 제목이 있을 때만 */
  hideLabel?: boolean;
  /** 제목 뒤에 "(선택)" */
  optional?: boolean;
  help?: string;
  error?: string;
  className?: string;
};

/** 라디오 · 체크박스 묶음의 제목과 도움말. 필드의 레이블과 같은 모양이다 */
export function GroupFrame({ kind, label, hideLabel, optional, help, error, className, children }: GroupFrameProps & { kind: string; children: (aria: { 'aria-label'?: string; 'aria-labelledby'?: string; 'aria-describedby'?: string }) => ReactNode }) {
  const id = useId();
  const message = error || help;
  return (
    <div data-kion={kind} className={cn('flex min-w-0 flex-col gap-space-4', className)}>
      {!hideLabel && <span id={id} className="text-body-medium text-neutral-1">{label}{optional && <span className="ms-space-4 text-body-regular text-neutral-3">(선택)</span>}</span>}
      {children({ ...(hideLabel ? { 'aria-label': label } : { 'aria-labelledby': id }), 'aria-describedby': message ? `${id}-m` : undefined })}
      {message && <p id={`${id}-m`} className={cn('text-caption-regular', error ? 'text-danger-1' : 'text-neutral-3')}>{message}</p>}
    </div>
  );
}
