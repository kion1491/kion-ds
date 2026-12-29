'use client';
import { cn } from './cn.js';
import { Sheet, type SheetProps } from './sheet.js';

export type PanelProps = SheetProps & {
  /** s(기본) 알림 · 채팅 · l 업무 · 글 상세 */
  size?: 's' | 'l';
  /** 화면 맨 위에 머리 띠가 없으면 끈다 */
  belowHeader?: boolean;
};

/** 화면 오른쪽에 붙어 목록과 함께 보는 상세. 뒤 화면을 막지 않는다. 휴대폰에서는 화면 전체 */
export function Panel({ size = 's', belowHeader = true, ...props }: PanelProps) {
  return <Sheet name="panel" className={cn('fixed right-0 bottom-0 max-w-full max-md:top-0 max-md:w-full max-md:pb-[env(safe-area-inset-bottom)]', belowHeader ? 'top-size-layout-header' : 'top-0', size === 's' ? 'w-size-layout-panel-s' : 'w-size-layout-panel-l')} {...props} />;
}
