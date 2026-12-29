'use client';
import type { ReactElement } from 'react';
import { Switch } from '@base-ui/react/switch';
import { Toggle as BaseToggle } from '@base-ui/react/toggle';
import { cn } from './cn.js';
import { FOCUS } from './styles.js';
import { Tooltip } from './tooltip.js';

export type ToggleProps = {
  /** 이름. 줄(SettingRow · label) 안에 있어 글이 이름이 되면 비운다 */
  label?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  size?: 'm' | 'l';
  disabled?: boolean;
  name?: string;
  className?: string;
};

/** 바로 켜고 끄는 스위치. 저장을 눌러야 반영되면 Checkbox */
export function Toggle({ label, size = 'm', onCheckedChange, className, ...props }: ToggleProps) {
  const l = size === 'l';
  return (
    <Switch.Root
      {...props}
      data-kion="toggle"
      aria-label={label}
      onCheckedChange={onCheckedChange && ((next) => onCheckedChange(next))}
      className={cn('relative pointer-coarse:after:absolute pointer-coarse:after:-inset-space-10 inline-flex flex-none cursor-pointer items-center rounded-full bg-neutral-6 p-space-2 align-middle transition-colors hover:bg-neutral-6-hover data-checked:bg-brand-1 data-checked:hover:bg-brand-1-hover data-disabled:pointer-events-none data-disabled:bg-neutral-disabled data-disabled:data-checked:bg-neutral-disabled', FOCUS, l ? 'h-space-20 w-space-40' : 'h-space-16 w-space-32', className)}
    >
      <Switch.Thumb className={cn('block rounded-full bg-thumb shadow-1 transition-transform motion-reduce:transition-none data-disabled:bg-thumb-disabled data-disabled:shadow-none', l ? 'size-space-16 data-checked:translate-x-space-20' : 'size-space-12 data-checked:translate-x-space-16')} />
    </Switch.Root>
  );
}

export type IconToggleProps = {
  /** 이름. 켜져도 바꾸지 않는다 — "즐겨찾기" */
  label: string;
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  size?: 'xs' | 'm';
  /** favorite 켜면 노랑 */
  tone?: 'brand' | 'favorite';
  disabled?: boolean;
  /** lucide-react 아이콘. 켜면 속을 채운다 */
  children: ReactElement;
  className?: string;
};

/** 아이콘으로 켜고 끈다 — 즐겨찾기 · 북마크 · 좋아요 */
export function IconToggle({ label, size = 'm', tone = 'brand', onPressedChange, className, ...props }: IconToggleProps) {
  return (
    <Tooltip content={label}>
      <BaseToggle
        {...props}
        data-kion="icon-toggle"
        aria-label={label}
        onPressedChange={onPressedChange && ((next) => onPressedChange(next))}
        className={cn('inline-flex flex-none cursor-pointer items-center justify-center rounded-4 text-neutral-2 hover:text-neutral-2-hover data-disabled:cursor-default data-disabled:text-neutral-disabled data-pressed:[&>svg]:fill-current', FOCUS,
          tone === 'favorite' ? 'data-pressed:text-palette-yellow-1' : 'data-pressed:text-brand-1', size === 'm' ? 'size-size-control-m [&>svg]:size-space-20' : 'size-size-control-xs [&>svg]:size-space-16', className)}
      />
    </Tooltip>
  );
}
