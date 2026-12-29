'use client';
import { useEffect, useState, type MouseEvent } from 'react';
import { Check, CircleAlert } from 'lucide-react';
import { cn } from './cn.js';
import { FOCUS } from './styles.js';

export type AnchorNavProps = {
  /** "이 화면의 목차" */
  label?: string;
  items: {
    /** 옮겨 갈 요소의 id */
    id: string;
    label: string;
    /** 2면 바로 위 항목에 딸린 것 — 들여 쓰고 글자가 작아진다 */
    level?: 1 | 2;
    /** 긴 양식에서 — done 다 적음 · error 빠지거나 틀린 것이 있음 */
    state?: 'done' | 'error';
  }[];
  className?: string;
};

/** 긴 화면의 목차. 지금 읽는 자리가 저절로 표시된다. 옆에 붙여 두려면 자리에 sticky를 준다 */
export function AnchorNav({ label = '이 화면의 목차', items, className }: AnchorNavProps) {
  const [now, setNow] = useState(items[0]?.id);
  const ids = items.map((it) => it.id).join('\n');
  useEffect(() => {
    const read = () => {
      // 덩어리들이 놓인 스크롤 영역 안에서 잰다 — 화면 전체가 아니라 상자만 스크롤될 수도 있다
      const end = document.getElementById(items.at(-1)?.id ?? '');
      let el = end?.parentElement; while (el && !/auto|scroll/.test(getComputedStyle(el).overflowY)) el = el.parentElement;
      const box = el ?? document.scrollingElement;
      if (!box) return;
      const line = el ? el.getBoundingClientRect().top + el.clientHeight / 3 : innerHeight / 3;
      let at = items[0]?.id;
      for (const it of items) { const top = document.getElementById(it.id)?.getBoundingClientRect().top; if (top !== undefined && top < line) at = it.id; }
      // 끝까지 내렸으면 마지막 것
      const last = box.scrollHeight > box.clientHeight && box.scrollTop + box.clientHeight >= box.scrollHeight - 2;
      setNow(last && end ? items.at(-1)!.id : at);
    };
    read();
    addEventListener('scroll', read, { capture: true, passive: true });
    addEventListener('resize', read);
    return () => { removeEventListener('scroll', read, true); removeEventListener('resize', read); };
  }, [ids]); // eslint-disable-line react-hooks/exhaustive-deps
  const go = (e: MouseEvent, id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    // 주소를 바꾸지 않는다 — 해시로 화면을 바꾸는 앱에서도 쓴다
    e.preventDefault();
    target.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
    target.focus({ preventScroll: true });
  };
  return (
    <nav data-kion="anchor-nav" aria-label={label} className={cn('min-w-0 text-body-regular', className)}>
      <ul className="flex flex-col border-s border-neutral-2">
        {items.map((it) => (
          <li key={it.id} className="min-w-0">
            <a href={`#${it.id}`} onClick={(e) => go(e, it.id)} aria-current={it.id === now ? 'location' : undefined}
              className={cn('-ms-px flex min-w-0 items-center gap-space-6 rounded-e-4 border-s border-transparent pe-space-8 no-underline transition-colors hover:text-neutral-1 aria-[current=location]:border-brand-1 aria-[current=location]:text-neutral-1',
                it.level === 2 ? 'py-space-2 ps-space-24 text-caption-regular text-neutral-3 aria-[current=location]:text-caption-bold' : 'py-space-4 ps-space-12 text-body-medium text-neutral-2 aria-[current=location]:text-body-bold', FOCUS)}>
              <span className="min-w-0 truncate">{it.label}</span>
              {it.state === 'done' && <Check role="img" aria-label="다 적음" className="size-space-16 flex-none text-success-1" />}
              {it.state === 'error' && <CircleAlert role="img" aria-label="고칠 것이 있음" className="size-space-16 flex-none text-danger-1" />}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
