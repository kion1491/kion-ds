'use client';
import { useState, type ReactNode } from 'react';
import { Collapsible } from '@base-ui/react/collapsible';
import { ChevronDown, Plus } from 'lucide-react';
import { Count } from './badge.js';
import { IconButton } from './button.js';
import { cn } from './cn.js';

export type AccordionProps = {
  title: string;
  count?: number;
  /** 주면 꺾쇠 앞에 + 버튼 */
  onAdd?: () => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** 좌우 여백을 없앤다 */
  flush?: boolean;
  children: ReactNode;
  className?: string;
};

/** 접고 펼치는 묶음. 머리 어디를 눌러도 접힌다. 여럿을 세로로 쌓아 쓴다 */
export function Accordion({ title, count, onAdd, open, defaultOpen = true, onOpenChange, flush, children, className }: AccordionProps) {
  const [own, setOwn] = useState(defaultOpen);
  const shown = open ?? own;
  const set = (next: boolean) => { setOwn(next); onOpenChange?.(next); };
  return (
    <Collapsible.Root open={shown} onOpenChange={(next) => set(next)} data-kion="accordion" className={cn('min-w-0', className)}>
      <div
        onClick={(e) => { if (!(e.target as HTMLElement).closest('button')) set(!shown); }}
        className={cn('group/head flex h-size-control-m min-w-0 cursor-pointer items-center gap-space-4 text-body-medium text-neutral-1', !flush && 'px-space-8')}
      >
        <span className="min-w-0 truncate">{title}</span>
        {count !== undefined && <Count>{count}</Count>}
        <span className="ms-auto flex flex-none items-center gap-space-4">
          {onAdd && <IconButton label={`${title} 추가`} variant="ghost" size="xs" onClick={onAdd}><Plus /></IconButton>}
          <Collapsible.Trigger render={<IconButton label={title} variant="ghost" size="xs" className="aria-expanded:bg-transparent group-hover/head:bg-neutral-1-hover [&>svg]:transition-transform aria-expanded:[&>svg]:rotate-180"><ChevronDown /></IconButton>} />
        </span>
      </div>
      <Collapsible.Panel>{children}</Collapsible.Panel>
    </Collapsible.Root>
  );
}
