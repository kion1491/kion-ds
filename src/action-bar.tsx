'use client';
import type { ReactNode } from 'react';
import { X } from 'lucide-react';
import { IconButton, SizeContext } from './button.js';
import { cn } from './cn.js';

export type ActionBarProps = {
  /** 고른 수. 0이면 숨는다 */
  count: number;
  /** "3개 선택" */
  countText?: string;
  onClear: () => void;
  /** 화면 아래에 띄우지 않고 놓은 자리에 둔다 */
  inline?: boolean;
  /** Button variant="ghost"들 */
  children: ReactNode;
  className?: string;
};

/** 여럿을 골랐을 때 뜨는 막대. Table · List 바로 다음에 두면 그 아래 끝 가운데에 스스로 뜬다 */
export function ActionBar({ count, countText = `${count}개 선택`, onClear, inline, children, className }: ActionBarProps) {
  if (!count) return null;
  const bar = (
    <div data-kion="action-bar" role="group" aria-label="고른 항목 동작" className={cn('inline-flex h-space-48 max-w-full items-center gap-space-8 rounded-8 border border-neutral-1 surface-raised px-[7px] whitespace-nowrap shadow-3', className)}>
      <SizeContext value="m">
        <IconButton label="선택 해제" variant="ghost" onClick={onClear}><X /></IconButton>
        <span role="status" className="flex-none pe-space-8 text-body-bold text-neutral-1">{countText}</span>
        <span className="-my-space-4 flex min-w-0 items-center gap-space-8 overflow-x-auto py-space-4">{children}</span>
      </SizeContext>
    </div>
  );
  // 스크롤하는 동안은 아래에 붙어 뜨고, 끝까지 내리면 자기 자리에 앉는다 — 마지막 줄과 쪽 번호를 가리지 않는다
  return inline ? bar : <div className="pointer-events-none sticky bottom-space-layout-fab z-3 flex flex-none justify-center pt-space-12 *:pointer-events-auto">{bar}</div>;
}
