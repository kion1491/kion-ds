'use client';
import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { Button, type ButtonProps } from './button.js';
import { cn } from './cn.js';
import { Menu } from './menu.js';

export type SplitButtonProps = Omit<ButtonProps, 'variant' | 'size' | 'render'> & {
  variant?: 'primary' | 'secondary';
  size?: 's' | 'm' | 'l';
  /** 꺾쇠가 여는 줄들 — MenuItem */
  menu: ReactNode;
  /** 꺾쇠의 이름 — "다른 추가 동작" */
  menuLabel: string;
};

/** 자주 하는 행동 하나와, 같은 종류의 다른 행동들 */
export function SplitButton({ variant = 'primary', size = 'm', menu, menuLabel, className, disabled, ...props }: SplitButtonProps) {
  const seam = disabled ? 'bg-neutral-6' : variant === 'primary' ? 'bg-brand-1-hover' : 'bg-neutral-5';
  return (
    <div data-kion="split-button" role="group" aria-label={typeof props.children === 'string' ? props.children : menuLabel} className={cn('inline-flex flex-none items-center align-middle', className)}>
      <Button {...props} variant={variant} size={size} disabled={disabled} className="relative rounded-e-0 border-e-0 focus-visible:z-1" />
      <span aria-hidden="true" className={cn('w-px self-stretch', seam)} />
      <Menu
        align="end"
        trigger={<Button aria-label={menuLabel} variant={variant} size={size} disabled={disabled} className={cn('relative w-space-20 rounded-s-0 border-s-0 px-0 focus-visible:z-1', variant === 'primary' ? 'aria-expanded:bg-brand-1-pressed' : 'aria-expanded:bg-neutral-1-pressed')}><ChevronDown /></Button>}
      >
        {menu}
      </Menu>
    </div>
  );
}
