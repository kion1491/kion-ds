'use client';
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from './cn.js';
import { FOCUS_IN } from './styles.js';

/** 넘칠 때만 막대가 생기는 자리. 키보드로도 스크롤된다. 표 · 목록 · 창 본문은 스스로 스크롤하니 이것이 필요 없다 */
export function ScrollArea({ label, children, className }: { /** 무엇이 스크롤되는지 */ label: string; children: ReactNode; /** 높이나 폭 — "h-…" · "max-h-…" */ className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [over, setOver] = useState(false);
  useLayoutEffect(() => {
    const el = box.current!;
    const read = () => setOver(el.scrollHeight > el.clientHeight || el.scrollWidth > el.clientWidth);
    read();
    const size = new ResizeObserver(read);
    size.observe(el);
    for (const child of el.children) size.observe(child);
    return () => size.disconnect();
  }, [children]);
  return <div ref={box} data-kion="scroll-area" role="region" aria-label={label} tabIndex={over ? 0 : undefined} className={cn('scroll-area min-h-0 min-w-0', FOCUS_IN, className)}>{children}</div>;
}
