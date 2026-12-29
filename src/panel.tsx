'use client';
import { useEffect } from 'react';
import { cn } from './cn.js';
import { Sheet, type SheetProps } from './sheet.js';

export type PanelProps = SheetProps & {
  /** s(기본) 알림 · 채팅 · l 업무 · 글 상세 */
  size?: 's' | 'l';
  /** 화면 맨 위에 머리 띠가 없으면 끈다 */
  belowHeader?: boolean;
  /** 1024 이상에서 본문을 가리지 않고 옆으로 비켜서게 한다 — AppShell 안에서. 목록을 계속 보며 하나씩 여는 화면 */
  push?: boolean;
};

/** 화면 오른쪽에 붙어 목록과 함께 보는 상세. 뒤 화면을 막지 않는다. 휴대폰에서는 화면 전체 */
export function Panel({ size = 's', belowHeader = true, push, children, ...props }: PanelProps) {
  return <Sheet {...props} name="panel" className={cn('fixed right-0 bottom-0 max-w-full max-md:top-0 max-md:w-full max-md:pb-[env(safe-area-inset-bottom)]', belowHeader ? 'top-size-layout-header' : 'top-0', size === 's' ? 'w-size-layout-panel-s' : 'w-size-layout-panel-l')}>
    {push && <Push size={size} />}
    {children}
  </Sheet>;
}

/** 열려 있는 동안만 AppShell에 비킬 폭을 알린다 */
function Push({ size }: { size: 's' | 'l' }) {
  useEffect(() => {
    const root = document.documentElement.style;
    root.setProperty('--app-panel', `var(--spacing-size-layout-panel-${size})`);
    return () => { root.removeProperty('--app-panel'); };
  }, [size]);
  return null;
}

