'use client';
import { useRef, useState, type ReactElement, type ReactNode, type RefObject } from 'react';
import { Select } from '@base-ui/react/select';
import { ChevronDown, X } from 'lucide-react';
import { IconButton } from './button.js';
import { CheckGlyph } from './checkbox.js';
import { cn } from './cn.js';
import { fieldBox, FieldFrame, type FieldFrameProps, type FieldSize } from './field.js';
import { ITEM, LIST } from './menu.js';
import type { Option } from './styles.js';

export type OptionGroup = { label: string; options: Option[] };

type Shared = {
  options: (Option | OptionGroup)[];
  /** 고르기 전에 보이는 글. 적지 않으면 "레이블 선택" */
  placeholder?: string;
  size?: FieldSize;
};
type One = { multiple?: false; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string | null) => void };
type Many = { multiple: true; value?: string[]; defaultValue?: string[]; onValueChange?: (value: string[]) => void };

export type DropdownProps = FieldFrameProps & Shared & (One | Many) & {
  /** 앞 아이콘 — lucide-react */
  icon?: ReactElement;
  /** 고른 것을 지우는 ×. m · l에만 */
  clearable?: boolean;
  /** 고른 것을 다르게 보인다 */
  renderValue?: (selected: Option[]) => ReactNode;
};

const flat = (options: Shared['options']) => options.flatMap((o) => ('options' in o ? o.options : [o]));

function useValue({ multiple, value, defaultValue, onValueChange, options }: Shared & (One | Many)) {
  const empty = multiple ? [] : null;
  const [own, setOwn] = useState<string | string[] | null>(defaultValue ?? empty);
  const now = value === undefined ? own : value;
  const set = (next: string | string[] | null) => { setOwn(next); (onValueChange as ((v: typeof next) => void) | undefined)?.(next); };
  const chosen = flat(options).filter((o) => (Array.isArray(now) ? now.includes(o.value) : o.value === now));
  return { now, set, chosen, clear: () => set(empty) };
}

const names = (chosen: Option[]) => (chosen.length > 1 ? `${chosen[0].label} 외 ${chosen.length - 1}` : chosen[0]?.label);

/** 정해진 목록에서 고른다. 다섯 개 이상일 때. 둘~넷이면 RadioGroup · SegmentedControl */
export function Dropdown({ label, hideLabel, labelPosition, optional, help, error, success, disabled, name, className, options, placeholder = `${label} 선택`, size = 'm', icon, clearable, renderValue, ...props }: DropdownProps) {
  const { now, set, chosen, clear } = useValue({ options, ...props });
  const box = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <FieldFrame kind="dropdown" nativeLabel={false} {...{ label, hideLabel, labelPosition, optional, help, error, success, disabled, name, className, size }}>
      <div ref={box} className={cn('group/field relative', fieldBox({ size, state: disabled ? 'disabled' : error ? 'error' : 'default' }))}>
        <Select.Root multiple={props.multiple as never} value={now as never} onValueChange={(next) => set(next as string | string[] | null)} modal={false} disabled={disabled}>
          <Select.Trigger ref={trigger} aria-label={hideLabel ? label : undefined} className={cn('flex h-full min-w-0 flex-1 cursor-pointer items-center text-start outline-none after:absolute after:inset-0 [&>svg]:flex-none', size === 's' ? 'gap-space-gap-icon-s [&>svg]:size-space-12' : 'gap-space-gap-icon-m [&>svg]:size-space-16')}>
            {icon}
            <span className={cn('min-w-0 flex-1 truncate', !chosen.length && !disabled && 'text-neutral-4')}>{chosen.length ? (renderValue?.(chosen) ?? names(chosen)) : placeholder}</span>
          </Select.Trigger>
          <Popup options={options} multiple={props.multiple} anchor={box} />
        </Select.Root>
        {clearable && size !== 's' && !disabled && chosen.length > 0 && (
          <IconButton label={`${label} 지우기`} variant="ghost" size="xs" onClick={() => { clear(); trigger.current?.focus(); }} className="relative z-1 hidden group-focus-within/field:inline-flex group-hover/field:inline-flex pointer-coarse:inline-flex"><X /></IconButton>
        )}
        <ChevronDown aria-hidden="true" className="pointer-events-none transition-transform group-has-aria-expanded/field:rotate-180" />
      </div>
    </FieldFrame>
  );
}

export type InlineDropdownProps = Shared & (One | Many) & {
  /** 무엇을 고르는지. 화면에는 보이지 않는다 */
  label: string;
  disabled?: boolean;
  error?: boolean;
  className?: string;
};

/** 표 · 머리 · 설정 줄 안에서 바로 바꾼다. 평소에는 테두리가 없다 */
export function InlineDropdown({ label, options, placeholder = `${label} 선택`, size = 'm', disabled, error, className, ...props }: InlineDropdownProps) {
  const { now, set, chosen } = useValue({ options, ...props });
  return (
    <Select.Root multiple={props.multiple as never} value={now as never} onValueChange={(next) => set(next as string | string[] | null)} modal={false} disabled={disabled}>
      <Select.Trigger data-kion="inline-dropdown" aria-label={label} className={cn('group/field inline-flex max-w-full cursor-pointer text-start align-middle text-neutral-1 aria-expanded:border-neutral-focus', fieldBox({ size, state: error ? 'error' : 'inline' }), 'focus-visible:border-neutral-focus focus-visible:bg-neutral-1 disabled:pointer-events-none disabled:text-neutral-disabled', className)}>
        <span className={cn('min-w-0 truncate', !chosen.length && !disabled && 'text-neutral-4')}>{names(chosen) ?? placeholder}</span>
        <ChevronDown aria-hidden="true" className="transition-transform group-aria-expanded/field:rotate-180" />
      </Select.Trigger>
      <Popup options={options} multiple={props.multiple} />
    </Select.Root>
  );
}

function Popup({ options, multiple, anchor }: { options: Shared['options']; multiple?: boolean; anchor?: RefObject<HTMLElement | null> }) {
  return (
    <Select.Portal>
      <Select.Positioner anchor={anchor} alignItemWithTrigger={false} align="start" sideOffset={4} collisionPadding={8} className="z-layer outline-none">
        <Select.Popup data-kion="dropdown-list" className={cn(LIST, 'max-h-[min(calc(var(--spacing-size-list-m)*5.5+8px),var(--available-height))] min-w-(--anchor-width)')}>
          <Select.List className="outline-none">
            {options.map((o) => ('options' in o ? (
              <Select.Group key={o.label}>
                <Select.GroupLabel className="truncate px-space-8 pt-space-8 pb-space-4 text-caption-regular text-neutral-3">{o.label}</Select.GroupLabel>
                {o.options.map((item) => <Item key={item.value} {...item} multiple={multiple} />)}
              </Select.Group>
            ) : <Item key={o.value} {...o} multiple={multiple} />))}
          </Select.List>
        </Select.Popup>
      </Select.Positioner>
    </Select.Portal>
  );
}

function Item({ value, label, icon, disabled, multiple }: Option & { multiple?: boolean }) {
  return (
    <Select.Item value={value} label={label} disabled={disabled} className={cn(ITEM, !multiple && 'data-selected:bg-brand-selected data-selected:text-body-bold data-selected:data-highlighted:bg-brand-selected-hover')} render={multiple ? (p, state) => <div {...p}><CheckGlyph checked={state.selected} disabled={disabled} />{p.children}</div> : undefined}>
      {icon}
      <Select.ItemText className="min-w-0 flex-1 truncate">{label}</Select.ItemText>
    </Select.Item>
  );
}
