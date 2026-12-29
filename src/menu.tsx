'use client';
import type { ReactElement, ReactNode } from 'react';
import { Menu as Base } from '@base-ui/react/menu';
import { ChevronRight } from 'lucide-react';
import { SizeContext } from './button.js';
import { CheckGlyph } from './checkbox.js';
import { cn } from './cn.js';
import { Divider } from './divider.js';
import { POPUP } from './styles.js';

/** 메뉴 · 고르기 목록의 한 줄 */
export const ITEM = 'flex min-h-size-list-m w-full min-w-0 flex-none cursor-pointer items-center gap-space-gap-icon-m rounded-4 px-space-8 text-left text-body-regular text-neutral-1 no-underline select-none outline-2 outline-transparent data-highlighted:bg-neutral-1-hover active:bg-neutral-1-pressed focus-visible:shadow-focus-in data-disabled:cursor-default data-disabled:bg-transparent data-disabled:text-neutral-disabled [&>svg]:size-space-16 [&>svg]:flex-none [&>svg]:text-neutral-2 data-disabled:[&>svg]:text-neutral-disabled';
export const LIST = cn(POPUP, 'flex max-h-(--available-height) max-w-menu-max min-w-menu-min flex-col overflow-x-hidden overflow-y-auto p-[3px]');

export type MenuProps = {
  /** 여는 버튼 */
  trigger: ReactElement;
  children: ReactNode;
  align?: 'start' | 'center' | 'end';
  side?: 'top' | 'bottom' | 'left' | 'right';
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/** 누르면 바로 하는 일의 목록. 값을 고르는 것은 Dropdown */
export function Menu({ trigger, children, align = 'start', side = 'bottom', open, onOpenChange }: MenuProps) {
  return (
    <Base.Root open={open} onOpenChange={onOpenChange && ((next) => onOpenChange(next))} modal={false}>
      <Base.Trigger render={trigger} />
      <Popup align={align} side={side} sideOffset={4}>{children}</Popup>
    </Base.Root>
  );
}

function Popup({ children, ...at }: { children: ReactNode; align?: 'start' | 'center' | 'end'; side?: 'top' | 'bottom' | 'left' | 'right'; sideOffset?: number }) {
  return (
    <Base.Portal>
      <Base.Positioner {...at} collisionPadding={8} className="z-layer outline-none">
        <Base.Popup data-kion="menu" className={LIST}><SizeContext value={null}>{children}</SizeContext></Base.Popup>
      </Base.Positioner>
    </Base.Portal>
  );
}

export type MenuItemProps = {
  children: ReactNode;
  icon?: ReactElement;
  /** 글 옆 — Count · InfoTag */
  end?: ReactNode;
  shortcut?: string;
  /** 없애거나 떠나는 일 */
  danger?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  /** 옮겨 가는 줄: render={<a href="…" />} */
  render?: ReactElement;
};

/** 메뉴의 한 줄 — 누르면 바로 한다 */
export function MenuItem({ children, icon, end, shortcut, danger, disabled, onClick, render }: MenuItemProps) {
  const inner = <>{icon}<Label>{children}</Label>{end}{shortcut && <span className="flex-none text-neutral-3">{shortcut}</span>}</>;
  const className = cn(ITEM, danger && 'text-danger-1 [&>svg]:text-danger-1');
  if (render) return <Base.LinkItem render={render} onClick={onClick} className={className}>{inner}</Base.LinkItem>;
  return <Base.Item disabled={disabled} onClick={onClick} className={className}>{inner}</Base.Item>;
}

const Label = ({ children }: { children: ReactNode }) => <span className="min-w-0 flex-1 truncate">{children}</span>;

/** 이름이 붙은 묶음 */
export function MenuSection({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <Base.Group className="flex flex-col">
      {label && <Base.GroupLabel className="truncate px-space-8 pt-space-8 pb-space-4 text-caption-regular text-neutral-3">{label}</Base.GroupLabel>}
      {children}
    </Base.Group>
  );
}

/** 메뉴 안의 선 — 없애는 일 앞에 */
export function MenuDivider() {
  return <Divider className="my-space-4" />;
}

/** 여러 개를 켜고 끄는 줄. 눌러도 닫히지 않는다 */
export function MenuCheckItem({ checked, onCheckedChange, children, disabled }: { checked: boolean; onCheckedChange: (checked: boolean) => void; children: ReactNode; disabled?: boolean }) {
  return (
    <Base.CheckboxItem checked={checked} onCheckedChange={(next) => onCheckedChange(next)} disabled={disabled} className={ITEM}>
      <CheckGlyph checked={checked} disabled={disabled} />
      <Label>{children}</Label>
    </Base.CheckboxItem>
  );
}

/** 하나만 고르는 묶음(정렬 · 상태 바꾸기) */
export function MenuRadioGroup({ value, onValueChange, label, children }: { value: string; onValueChange: (value: string) => void; label?: string; children: ReactNode }) {
  return (
    <Base.RadioGroup value={value} onValueChange={(next) => onValueChange(next)} aria-label={label} className="flex flex-col">{children}</Base.RadioGroup>
  );
}

/** 하나만 고르는 줄. MenuRadioGroup 안에 */
export function MenuRadioItem({ value, icon, children, disabled }: { value: string; icon?: ReactElement; children: ReactNode; disabled?: boolean }) {
  return <Base.RadioItem value={value} disabled={disabled} closeOnClick className={cn(ITEM, 'data-checked:bg-brand-selected data-checked:text-body-bold')}>{icon}<Label>{children}</Label></Base.RadioItem>;
}

/** 옆으로 열리는 하위 메뉴 */
export function MenuSub({ label, icon, children }: { label: string; icon?: ReactElement; children: ReactNode }) {
  return (
    <Base.SubmenuRoot>
      <Base.SubmenuTrigger className={cn(ITEM, 'data-popup-open:bg-neutral-1-hover')}>{icon}<Label>{label}</Label><ChevronRight /></Base.SubmenuTrigger>
      <Popup side="right" align="start">{children}</Popup>
    </Base.SubmenuRoot>
  );
}
