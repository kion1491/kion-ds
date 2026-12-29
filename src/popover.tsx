'use client';
import { useRef, type ReactElement, type ReactNode } from 'react';
import { Popover as Base } from '@base-ui/react/popover';
import { X } from 'lucide-react';
import { ButtonGroup, IconButton, SizeContext } from './button.js';
import { cn } from './cn.js';
import { FOCUSABLE } from './sheet.js';
import { FOCUS_IN, POPUP } from './styles.js';

export type PopoverProps = {
  trigger: ReactElement;
  /** 이름. 머리에 보인다 */
  title: string;
  /** 머리를 두지 않는다(이름은 남는다) */
  hideTitle?: boolean;
  /** 머리 오른쪽 끝 — IconButton ghost */
  actions?: ReactNode;
  /** 머리에 닫기 ×를 둔다 */
  closable?: boolean;
  size?: 's' | 'm' | 'l';
  children: ReactNode;
  /** 끝내는 버튼들. 폭을 나눠 채운다 */
  footer?: ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
  align?: 'start' | 'center' | 'end';
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/** 연 자리 옆에서 값을 고르거나 짧게 고친다. 필드가 셋 이상이면 Dialog */
export function Popover({ trigger, title, hideTitle, actions, closable, size = 's', children, footer, side = 'bottom', align = 'start', open, onOpenChange }: PopoverProps) {
  const body = useRef<HTMLDivElement>(null);
  return (
    <Base.Root open={open} onOpenChange={onOpenChange && ((next) => onOpenChange(next))}>
      <Base.Trigger render={trigger} />
      <Base.Portal>
        <Base.Positioner side={side} align={align} sideOffset={4} collisionPadding={8} className="z-layer">
          <Base.Popup data-kion="popover" initialFocus={(type) => (type !== 'touch' && body.current?.querySelector<HTMLElement>(FOCUSABLE)) || true} className={cn(POPUP, 'flex max-h-(--available-height) max-w-[calc(100vw-16px)] flex-col gap-space-16 overflow-hidden p-[15px]', { s: 'w-popover-s', m: 'w-popover-m', l: 'w-popover-l' }[size])}>
            <SizeContext value={null}>
              {hideTitle ? <Base.Title className="sr-only">{title}</Base.Title> : (
                <div className="flex min-h-size-control-xs flex-none items-center gap-space-8">
                  <Base.Title className="min-w-0 flex-1 truncate text-body-bold">{title}</Base.Title>
                  <SizeContext value="xs">{actions}{closable && <Base.Close render={<IconButton label="닫기" variant="ghost"><X /></IconButton>} />}</SizeContext>
                </div>
              )}
              {/* 여백은 포커스 링이 잘리지 않게 */}
              <div ref={body} className="-m-space-4 flex min-h-0 flex-1 flex-col overflow-y-auto p-space-4">{children}</div>
              {footer && <ButtonGroup align="fill" className="flex-none">{footer}</ButtonGroup>}
            </SizeContext>
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  );
}

/** 팝오버를 닫는 버튼 */
export function PopoverClose({ render }: { render: ReactElement }) {
  return <Base.Close render={render} />;
}

/** 이모지 한 칸. xl은 스티커 */
export function EmojiCell({ label, children, size = 'l', onClick }: { label: string; children: ReactNode; size?: 'l' | 'xl'; onClick?: () => void }) {
  return <button type="button" data-kion="emoji-cell" aria-label={label} onClick={onClick} className={cn('inline-flex flex-none cursor-pointer items-center justify-center hover:bg-neutral-1-hover', FOCUS_IN, size === 'l' ? 'size-size-control-l rounded-4 text-heading-3-regular' : 'size-space-80 rounded-8 text-heading-1-regular')}>{children}</button>;
}

/** 서비스로 가는 칸 — 그림 + 이름 */
export function AppTile({ icon, children, href, onClick }: { icon: ReactElement; children: string; href?: string; onClick?: () => void }) {
  const className = cn('inline-flex w-space-80 flex-none cursor-pointer flex-col items-center gap-space-8 rounded-8 px-space-4 py-space-8 text-neutral-1 no-underline hover:bg-neutral-1-hover', FOCUS_IN);
  const inner = <><span className="flex size-size-control-m flex-none items-center justify-center">{icon}</span><span className="max-w-full truncate text-caption-regular">{children}</span></>;
  return href ? <a data-kion="app-tile" href={href} onClick={onClick} className={className}>{inner}</a> : <button type="button" data-kion="app-tile" onClick={onClick} className={className}>{inner}</button>;
}
