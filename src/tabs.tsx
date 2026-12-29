'use client';
import { createContext, useContext, useEffect, useRef, useState, type ReactElement, type ReactNode } from 'react';
import { Tabs as Base } from '@base-ui/react/tabs';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { IconButton } from './button.js';
import { cn } from './cn.js';
import { FOCUS } from './styles.js';

const Ctx = createContext<{ size: 'm' | 'l'; fill: boolean; vertical: boolean }>({ size: 'l', fill: false, vertical: false });

export type TabsProps = {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** l(기본) 화면 · m 창 · 패널 안 */
  size?: 'm' | 'l';
  /** 폭을 나눠 채운다 */
  fill?: boolean;
  vertical?: boolean;
  children: ReactNode;
  className?: string;
};

/** 다른 내용으로 옮겨 간다. 같은 내용의 보기 방식은 SegmentedControl */
export function Tabs({ onValueChange, size = 'l', fill = false, vertical = false, className, ...props }: TabsProps) {
  return (
    <Ctx value={{ size, fill, vertical }}>
      <Base.Root {...props} data-kion="tabs" orientation={vertical ? 'vertical' : 'horizontal'} onValueChange={onValueChange && ((next) => onValueChange(next as string))} className={cn(vertical && 'flex gap-space-24', className)} />
    </Ctx>
  );
}

export type TabListProps = { /** 무엇의 탭인지 */ label: string; children: ReactNode; /** 줄 오른쪽 끝의 버튼 */ end?: ReactNode; className?: string };

/** 탭들이 놓이는 줄 */
export function TabList({ label, children, end, className }: TabListProps) {
  const { vertical } = useContext(Ctx);
  const list = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState({ prev: false, next: false });

  useEffect(() => {
    const el = list.current;
    if (!el || vertical) return;
    const read = () => {
      const prev = el.scrollLeft > 1, next = el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
      setMore((p) => (p.prev === prev && p.next === next ? p : { prev, next }));
    };
    read();
    el.addEventListener('scroll', read, { passive: true });
    const size = new ResizeObserver(read);
    size.observe(el);
    return () => { el.removeEventListener('scroll', read); size.disconnect(); };
  }, [vertical, children]);

  const move = (way: number) => list.current?.scrollBy({ left: way * list.current.clientWidth * 0.7, behavior: 'smooth' });
  return (
    <div className={cn('flex min-w-0', vertical ? 'flex-none flex-col shadow-line-in-l' : 'max-w-full items-center shadow-line-in-b', className)}>
      {more.prev && <IconButton label="앞 탭 보기" variant="ghost" size="s" tabIndex={-1} onClick={() => move(-1)}><ChevronLeft /></IconButton>}
      <Base.List ref={list} aria-label={label} activateOnFocus={false} className={cn('flex min-w-0 flex-1 self-stretch', vertical ? 'flex-col' : '-m-space-4 overflow-x-auto overscroll-x-contain p-space-4 [scrollbar-width:none]')}>{children}</Base.List>
      {more.next && <IconButton label="뒤 탭 보기" variant="ghost" size="s" tabIndex={-1} onClick={() => move(1)}><ChevronRight /></IconButton>}
      {end && <div className={cn('flex flex-none gap-space-gap-control-s', vertical ? 'flex-col' : 'ms-auto items-center')}>{end}</div>}
    </div>
  );
}

export type TabProps = { value: string; children: string; count?: number; icon?: ReactElement; disabled?: never };

/** 탭 하나 */
export function Tab({ value, children, count, icon }: TabProps) {
  const { size, fill, vertical } = useContext(Ctx);
  const l = size === 'l' || vertical;
  return (
    <Base.Tab
      value={value}
      data-kion="tab"
      className={cn('group/tab relative inline-flex flex-none cursor-pointer items-center justify-center whitespace-nowrap text-body-medium text-neutral-2 transition-colors after:absolute hover:text-neutral-2-hover data-active:text-body-bold data-active:text-neutral-1 data-active:after:bg-tab-active [&>svg]:size-space-16 [&>svg]:flex-none', FOCUS,
        l ? 'h-size-control-l gap-space-gap-icon-l px-space-inset-control-l' : 'h-size-control-m gap-space-gap-icon-m px-space-inset-control-m',
        vertical ? 'w-full justify-start after:inset-y-0 after:left-0 after:w-space-2' : 'after:inset-x-0 after:bottom-0 after:h-space-2', fill && 'min-w-0 flex-1')}
    >
      {icon}
      <span data-text={children} className={cn('bold-spacer', vertical && 'items-start')}>{children}</span>
      {count !== undefined && <span className="-ms-space-4 text-body-regular text-neutral-3 group-data-active/tab:text-neutral-1">{count}</span>}
    </Base.Tab>
  );
}

/** 탭의 내용. value가 같은 탭을 고르면 보인다 */
export function TabPanel({ value, children, className }: { value: string; children: ReactNode; className?: string }) {
  return <Base.Panel value={value} className={cn('min-w-0 flex-1 rounded-4', FOCUS, className)}>{children}</Base.Panel>;
}
