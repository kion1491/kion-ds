'use client';
import { useState, type ReactElement, type ReactNode } from 'react';
import { Tooltip as Base } from '@base-ui/react/tooltip';
import { cn } from './cn.js';

export type TooltipProps = {
  /** 짧은 설명. 누를 수 있는 것을 넣지 않는다 */
  content: ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
  disabled?: boolean;
  /** 설명을 다는 요소 하나 */
  children: ReactElement;
};

/** 마우스를 올리거나 포커스했을 때 뜨는 설명. IconButton은 이름을 스스로 띄운다 */
export function Tooltip({ content, side = 'bottom', disabled, children }: TooltipProps) {
  return (
    <Base.Root disabled={disabled}>
      <Base.Trigger delay={300} render={children} />
      <Base.Portal>
        <Base.Positioner side={side} sideOffset={8} collisionPadding={8} className="z-layer">
          <Base.Popup data-kion="tooltip" className="max-w-tooltip rounded-8 bg-inverse-2 px-space-12 py-space-8 text-left text-body-regular wrap-anywhere break-keep text-inverse-1 shadow-2 outline-1 outline-transparent">{content}</Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  );
}

/** 한 줄로 자르고, 잘렸을 때만 전체 글을 Tooltip으로 보인다 */
export function Truncate({ children, className, id }: { children: string; className?: string; id?: string }) {
  const [cut, setCut] = useState(false);
  return (
    <Tooltip content={children} disabled={!cut}>
      <span id={id} className={cn('min-w-0 truncate', className)} onPointerEnter={(e) => setCut(e.currentTarget.scrollWidth > e.currentTarget.clientWidth)}>{children}</span>
    </Tooltip>
  );
}
