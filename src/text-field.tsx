'use client';
import { useRef, useState, type ComponentProps, type KeyboardEvent, type MouseEvent, type ReactElement, type Ref } from 'react';
import { Field } from '@base-ui/react/field';
import { Search, X } from 'lucide-react';
import { IconButton } from './button.js';
import { cn } from './cn.js';
import { fieldBox, FieldFrame, INPUT, setNativeValue, type FieldFrameProps, type FieldSize } from './field.js';

type Native<T extends 'input' | 'textarea'> = Omit<ComponentProps<T>, keyof FieldFrameProps | 'size' | 'children' | 'readOnly' | 'aria-label' | 'aria-invalid' | 'ref'>;

/** 오른쪽 끝 버튼은 m부터 있고, 지우기와 다른 버튼을 함께 두지 않는다 */
type End =
  | { size?: FieldSize; clearable?: false; trailing?: undefined }
  | { size?: 'm' | 'l' | 'xl'; /** 값이 있을 때 지우기 ×를 보인다 */ clearable: true; trailing?: undefined }
  | { size?: 'm' | 'l' | 'xl'; clearable?: false; /** 오른쪽 끝의 IconButton 하나(비밀번호 보기 등) */ trailing: ReactElement };

export type TextFieldProps = Native<'input'> & FieldFrameProps & End & {
  /** 입력 예. 적지 않으면 "레이블 입력" */
  placeholder?: string;
  /** 앞 아이콘 — lucide-react */
  icon?: ReactElement;
  /** maxLength와 함께 쓰면 글자 수를 보인다 */
  showCount?: boolean;
  ref?: Ref<HTMLInputElement>;
};

/** 한 줄 글을 받는 필드 */
export function TextField({ label, hideLabel, labelPosition, optional, help, error, success, disabled, name, className, placeholder = `${label} 입력`, icon, size = 'm', clearable, trailing, showCount, ref, onChange, ...input }: TextFieldProps) {
  const [typed, setTyped] = useState(String(input.defaultValue ?? ''));
  const length = String(input.value ?? typed).length;
  return (
    <FieldFrame kind="text-field" {...{ label, hideLabel, labelPosition, optional, help, error, success, disabled, name, className, size }} count={showCount && input.maxLength ? `${length} / ${input.maxLength}` : null}>
      <div className={fieldBox({ size, state: disabled ? 'disabled' : error ? 'error' : 'default' })}>
        {icon}
        <Field.Control {...input} ref={ref} placeholder={placeholder} aria-label={hideLabel ? label : undefined} onChange={(e) => { setTyped(e.target.value); onChange?.(e); }} className={cn('peer', INPUT)} />
        {clearable && !disabled && <Clear label="지우기" />}
        {!disabled && trailing}
      </div>
    </FieldFrame>
  );
}

function Clear({ label, onClick = clear }: { label: string; onClick?: (e: MouseEvent<HTMLButtonElement>) => void }) {
  return <IconButton label={label} variant="ghost" size="xs" onClick={onClick} className="peer-placeholder-shown:hidden"><X /></IconButton>;
}
function clear(e: MouseEvent<HTMLButtonElement>) {
  const input = e.currentTarget.parentElement!.querySelector('input')!;
  setNativeValue(input, '');
  input.focus();
}

export type SearchFieldProps = Native<'input'> & {
  /** 무엇을 찾는지 — "업무 검색" */
  label: string;
  placeholder?: string;
  size?: FieldSize;
  disabled?: boolean;
  /** Enter를 눌렀을 때 */
  onSearch?: (value: string) => void;
  className?: string;
  ref?: Ref<HTMLInputElement>;
};

/** 목록을 좁히거나 찾는다. Esc는 값이 있으면 값만 지운다 */
export function SearchField({ label, placeholder = label, size = 'm', disabled, onSearch, onKeyDown, className, ...input }: SearchFieldProps) {
  return (
    <div data-kion="search-field" className={cn(fieldBox({ size, state: disabled ? 'disabled' : 'default' }), 'min-w-0', className)}>
      <Search aria-hidden="true" />
      <input {...input} type="search" disabled={disabled} aria-label={label} placeholder={placeholder} onKeyDown={(e) => { searchKeys(e, onSearch); onKeyDown?.(e); }} className={cn('peer', INPUT)} />
      {size !== 's' && !disabled && <Clear label="검색어 지우기" />}
    </div>
  );
}

function searchKeys(e: KeyboardEvent<HTMLInputElement>, onSearch?: (value: string) => void) {
  if (e.nativeEvent.isComposing) return;
  if (e.key === 'Enter') onSearch?.(e.currentTarget.value);
  if (e.key === 'Escape' && e.currentTarget.value) { e.preventDefault(); e.stopPropagation(); setNativeValue(e.currentTarget, ''); }
}

/** 자리가 좁을 때 — 돋보기를 누르면 펼쳐진다. 펼친 폭은 className의 폭(w-…) */
export function ExpandableSearch({ label, placeholder = label, size = 'm', onSearch, onKeyDown, onChange, onBlur, className, ...input }: Omit<SearchFieldProps, 'disabled' | 'ref'>) {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState(String(input.defaultValue ?? ''));
  const ref = useRef<HTMLInputElement>(null);
  const shown = open || Boolean(input.value ?? typed);
  if (!shown) return <IconButton label={label} size={size} aria-expanded={false} onClick={() => { setOpen(true); requestAnimationFrame(() => ref.current?.focus()); }}><Search /></IconButton>;
  return (
    <div data-kion="expandable-search" className={cn(fieldBox({ size, state: 'default' }), 'w-size-layout-lnb min-w-0', className)}>
      <Search aria-hidden="true" />
      <input
        {...input} ref={ref} type="search" aria-label={label} placeholder={placeholder}
        onChange={(e) => { setTyped(e.target.value); onChange?.(e); }}
        onBlur={(e) => { if (!e.currentTarget.value && !e.currentTarget.parentElement!.contains(e.relatedTarget)) setOpen(false); onBlur?.(e); }}
        onKeyDown={(e) => { if (e.key === 'Escape' && !e.currentTarget.value) { e.stopPropagation(); setOpen(false); } searchKeys(e, onSearch); onKeyDown?.(e); }}
        className={cn('peer', INPUT)}
      />
      {size !== 's' && <Clear label="검색어 지우기" onClick={() => { setNativeValue(ref.current!, ''); setOpen(false); }} />}
    </div>
  );
}

export type InlineTextFieldProps = Native<'input'> & { label: string; placeholder?: string; size?: FieldSize; /** 굵은 이름을 그 자리에서 고칠 때 */ bold?: boolean; error?: boolean; className?: string; ref?: Ref<HTMLInputElement> };

/** 줄 안에서 바로 고친다 — 할 일 · 투표 선택지 · 표 칸 */
export function InlineTextField({ label, placeholder = `${label} 입력`, size = 'm', bold, error, className, ...input }: InlineTextFieldProps) {
  return (
    <div data-kion="inline-text-field" className={cn(fieldBox({ size, state: error ? 'error' : 'inline' }), 'min-w-0', className)}>
      <input type="text" {...input} aria-label={label} aria-invalid={error || undefined} placeholder={placeholder} className={cn(INPUT, bold && (size === 's' ? 'text-caption-bold' : 'text-body-bold'))} />
    </div>
  );
}

export type TextAreaProps = Native<'textarea'> & FieldFrameProps & { placeholder?: string; showCount?: boolean; ref?: Ref<HTMLTextAreaElement> };

/** 여러 줄. 적는 만큼 늘어난다. 보내는 글은 MessageField */
export function TextArea({ label, hideLabel, labelPosition, optional, help, error, success, disabled, name, className, placeholder = `${label} 입력`, showCount, ref, onChange, ...input }: TextAreaProps) {
  const [typed, setTyped] = useState(String(input.defaultValue ?? ''));
  const length = String(input.value ?? typed).length;
  return (
    <FieldFrame kind="text-area" size="l" {...{ label, hideLabel, labelPosition, optional, help, error, success, disabled, name, className }} count={showCount && input.maxLength ? `${length} / ${input.maxLength}` : null}>
      <Field.Control
        render={<textarea {...input} ref={ref} />}
        placeholder={placeholder}
        aria-label={hideLabel ? label : undefined}
        onChange={(e) => { setTyped(e.target.value); onChange?.(e as never); }}
        className={cn('block min-h-space-80 w-full resize-none overflow-y-auto rounded-4 border bg-neutral-1 px-control-m py-[9px] text-body-regular wrap-anywhere text-neutral-1 outline-2 pointer-coarse:text-heading-5-regular outline-transparent field-sizing-content placeholder:text-neutral-4 placeholder:opacity-100 disabled:pointer-events-none disabled:border-neutral-disabled disabled:bg-neutral-disabled disabled:text-neutral-disabled disabled:opacity-100',
          error ? 'border-danger-1' : 'border-neutral-1 hover:border-neutral-1-hover focus:border-neutral-focus')}
      />
    </FieldFrame>
  );
}
