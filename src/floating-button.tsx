'use client';
import type { ComponentProps, ReactElement } from 'react';
import { cn } from './cn.js';
import { Tooltip } from './tooltip.js';

export type FloatingButtonProps = Omit<ComponentProps<'button'>, 'children' | 'aria-label'> & {
  /** 이름. extended면 글로 보인다 */
  label: string;
  /** lucide-react 아이콘 */
  icon: ReactElement;
  /** 글까지 보인다 — "새 글 업데이트" */
  extended?: boolean;
  /** 어두운 바탕 */
  strong?: boolean;
  size?: 'l' | 'xl';
  /** 화면 오른쪽 아래에 띄운다. Page가 본문 끝에 그만큼 자리를 비워 마지막 줄을 가리지 않는다 */
  fixed?: boolean;
};

/** 내용 위에 떠서 옮기거나 새로 부른다. 화면에 하나면 fixed, 다른 자리면 className으로 자리만 준다 */
export function FloatingButton({ label, icon, extended, strong, size = 'xl', fixed, className, ...props }: FloatingButtonProps) {
  const l = size === 'l';
  const button = (
    <button
      type="button" {...props} data-kion="floating-button" data-fixed={fixed || undefined} aria-label={extended ? undefined : label}
      className={cn('inline-flex flex-none cursor-pointer items-center justify-center rounded-8 border align-middle whitespace-nowrap shadow-3 transition-colors outline-2 outline-transparent focus-visible:shadow-focus-float',
        strong ? 'border-transparent bg-inverse-2 text-inverse-1 hover:bg-inverse-2-hover active:bg-inverse-2-pressed' : 'surface-raised border-neutral-1 text-neutral-1 hover:bg-neutral-1-hover active:bg-neutral-1-pressed',
        l ? 'h-size-control-l' : 'h-size-control-xl',
        extended ? (l ? 'gap-space-gap-icon-l px-control-l text-body-bold [&>svg]:size-space-16' : 'gap-space-gap-icon-xl px-control-xl text-heading-5-bold [&>svg]:size-space-20') : l ? 'w-size-control-l [&>svg]:size-space-20' : 'w-size-control-xl [&>svg]:size-space-24', fixed && 'fixed end-space-layout-margin bottom-[calc(var(--spacing-space-layout-fab)+env(safe-area-inset-bottom))] z-3', className)}
    >
      {icon}{extended && label}
    </button>
  );
  return extended ? button : <Tooltip content={label} side="top">{button}</Tooltip>;
}
