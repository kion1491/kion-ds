'use client';
import { useLayoutEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronRight, Ellipsis } from 'lucide-react';
import { IconButton } from './button.js';
import { cn } from './cn.js';
import { Menu, MenuItem } from './menu.js';
import { FOCUS, type Color } from './styles.js';
import { ColorBar } from './tag.js';
import { Truncate } from './tooltip.js';

export type Crumb = {
  label: string;
  href?: string;
  onClick?: () => void;
  /** 프로젝트 색 띠 */
  color?: Color;
  /** 눌러서 다른 것으로 바꾼다(꺾쇠) — Popover · Menu를 여는 onClick과 함께 */
  picker?: boolean;
};

const ITEM = 'inline-flex h-size-control-xs max-w-[240px] min-w-0 items-center gap-space-gap-icon-xs rounded-4 px-space-inset-control-xs text-caption-regular whitespace-nowrap text-neutral-3 no-underline [&>svg]:size-space-12 [&>svg]:flex-none';

/** 지금 화면의 상위 경로. 넘치면 가운데를 …으로 줄인다. 지금 화면 자신은 넣지 않는다 */
export function Breadcrumb({ items, label = '경로', className }: { items: Crumb[]; label?: string; className?: string }) {
  const nav = useRef<HTMLElement>(null);
  const ghost = useRef<HTMLDivElement>(null);
  const [short, setShort] = useState(false);

  useLayoutEffect(() => {
    const read = () => setShort(items.length > 2 && ghost.current!.scrollWidth > nav.current!.clientWidth + 1);
    read();
    const size = new ResizeObserver(read);
    size.observe(nav.current!);
    return () => size.disconnect();
  }, [items]);

  const middle = short ? items.slice(1, -1) : [];
  const shown = short ? [items[0], items[items.length - 1]] : items;
  return (
    <nav ref={nav} data-kion="breadcrumb" aria-label={label} className={cn('relative -ms-space-6 min-w-0', className)}>
      <ol className="flex min-w-0 items-center gap-space-4">
        {shown.map((item, i) => (
          <li key={i} className={cn('flex min-w-0 items-center gap-space-4', i < shown.length - 1 && 'shrink-20')}>
            {i > 0 && <Sep />}
            {short && i === 1 && (
              <>
                <Menu trigger={<IconButton label="줄인 경로" variant="ghost" size="xs"><Ellipsis /></IconButton>}>
                  {middle.map((m, j) => <MenuItem key={j} onClick={m.onClick} render={m.href ? <a href={m.href} /> : undefined}>{m.label}</MenuItem>)}
                </Menu>
                <Sep />
              </>
            )}
            <Item {...item} />
          </li>
        ))}
      </ol>
      <div ref={ghost} aria-hidden="true" className="pointer-events-none invisible absolute inset-x-0 top-0 flex h-0 gap-space-4 overflow-hidden">
        {items.map((item, i) => <span key={i} className="flex flex-none items-center gap-space-4">{i > 0 && <Sep />}<span className={cn(ITEM, 'max-w-[240px]')}>{item.color && <ColorBar />}<span className="truncate">{item.label}</span></span></span>)}
      </div>
    </nav>
  );
}

const Sep = () => <ChevronRight aria-hidden="true" className="size-space-12 flex-none text-neutral-4" />;

function Item({ label, href, onClick, color, picker }: Crumb) {
  const inner = <>{color && <ColorBar color={color} className="self-center" />}<Truncate>{label}</Truncate>{picker && <ChevronDown aria-hidden="true" />}</>;
  const press = cn(ITEM, 'cursor-pointer transition-colors hover:bg-neutral-1-hover hover:text-neutral-3-hover active:bg-neutral-1-pressed active:text-neutral-3-pressed', FOCUS);
  if (href) return <a href={href} onClick={onClick} className={press}>{inner}</a>;
  if (onClick) return <button type="button" onClick={onClick} className={press}>{inner}</button>;
  return <span className={ITEM}>{inner}</span>;
}
