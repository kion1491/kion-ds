'use client';
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactNode, type RefObject } from 'react';

/** 놓으면 부른다. index는 끈 것을 뺀 뒤의 자리 */
export type Drop = (id: string, group: string, index: number) => void;

const ITEM = '[data-sort-id]', GROUP = '[data-sort-group]', LINE = 'sort-line';
const own = (group: Element, but?: Element) => [...group.querySelectorAll<HTMLElement>(ITEM)].filter((el) => el !== but && el.closest(GROUP) === group);

/**
 * 끌어서 순서와 자리를 바꾼다. 묶음에 data-sort-group, 끌 것에 data-sort-id를 적는다.
 * 마우스는 조금 움직이면, 손가락은 길게 누르면 시작한다(손잡이에서는 바로). Esc로 그만둔다.
 */
export function useSort(root: RefObject<HTMLElement | null>, onDrop: Drop | undefined, { handle, grid }: { /** 손잡이로만 끈다 */ handle?: boolean; /** 가로로도 늘어선 격자 */ grid?: boolean } = {}) {
  const [status, setStatus] = useState('');
  const drop = useRef(onDrop); drop.current = onDrop;
  const stop = useRef<(() => void) | null>(null);
  const dragged = useRef(false);
  useEffect(() => () => stop.current?.(), []);

  const down = (e: PointerEvent<HTMLElement>) => {
    if (!drop.current || e.button !== 0 || !root.current) return;
    const target = e.target as HTMLElement, grip = target.closest('[data-kion="drag-handle"]');
    const item = target.closest<HTMLElement>(ITEM);
    if (!item || (handle && !grip)) return;
    // 카드 안의 다른 버튼 · 입력을 누른 것은 끌기가 아니다. 카드 전체를 덮는 링크는 끈다
    if (!grip && target.closest('button:not([data-card-link]), input, textarea, select, [role="menuitem"]')) return;
    const touch = e.pointerType !== 'mouse', from = { x: e.clientX, y: e.clientY };
    const area = root.current;
    let ghost: HTMLElement | null = null, line: HTMLElement | null = null, frame = 0, at = from;
    let place: { group: HTMLElement; index: number } | null = null;
    dragged.current = false;

    const begin = () => {
      const box = item.getBoundingClientRect();
      ghost = item.cloneNode(true) as HTMLElement;
      ghost.removeAttribute('data-sort-id'); ghost.inert = true;
      Object.assign(ghost.style, { position: 'fixed', left: `${box.left}px`, top: `${box.top}px`, width: `${box.width}px`, height: `${box.height}px`, margin: '0', zIndex: '1000', pointerEvents: 'none', boxShadow: 'var(--shadow-3)', borderRadius: '8px', listStyle: 'none', background: 'var(--background-color-neutral-1)' });
      document.body.append(ghost);
      line = document.createElement('span');
      line.dataset.kion = LINE;
      Object.assign(line.style, { position: 'fixed', zIndex: '1000', pointerEvents: 'none', borderRadius: '2px', background: 'var(--background-color-brand-1)' });
      document.body.append(line);
      item.style.opacity = '0.4';
      document.documentElement.style.cursor = 'grabbing';
      dragged.current = true;
      getSelection()?.removeAllRanges();
      frame = requestAnimationFrame(tick);
    };
    const find = () => {
      const groups = [...(area.matches(GROUP) ? [area] : []), ...area.querySelectorAll<HTMLElement>(GROUP)];
      const near = (el: Element) => { const b = el.getBoundingClientRect(); return Math.max(b.left - at.x, 0, at.x - b.right) + Math.max(b.top - at.y, 0, at.y - b.bottom) / 4; };
      const group = groups.sort((a, b) => near(a) - near(b))[0];
      const list = own(group, item), boxes = list.map((el) => el.getBoundingClientRect());
      let index = boxes.findIndex((b) => (grid ? at.y < b.top || (at.y < b.bottom && at.x < b.left + b.width / 2) : at.y < b.top + b.height / 2));
      if (index < 0) index = list.length;
      place = { group, index };
      const g = group.getBoundingClientRect(), before = boxes[index], after = boxes[index - 1], s = line!.style;
      if (grid) {
        const b = before ?? after ?? g;
        Object.assign(s, { left: `${(before ? b.left - 9 : b.right + 7)}px`, top: `${b.top}px`, width: '2px', height: `${b.height}px` });
      } else {
        const b = before ?? after, y = before && after ? (after.bottom + before.top) / 2 : before ? before.top - 4 : after ? after.bottom + 4 : g.top + 8;
        Object.assign(s, { left: `${b?.left ?? g.left + 8}px`, top: `${y - 1}px`, width: `${b?.width ?? g.width - 16}px`, height: '2px' });
      }
    };
    // 가장자리에 가까이 가면 그쪽으로 밀어 준다
    const tick = () => {
      for (let el = document.elementFromPoint(Math.min(innerWidth - 1, Math.max(0, at.x)), Math.min(innerHeight - 1, Math.max(0, at.y))) as HTMLElement | null; el; el = el.parentElement) {
        const b = el.getBoundingClientRect(), style = getComputedStyle(el), edge = 48;
        const can = (v: string) => v === 'auto' || v === 'scroll';
        if (can(style.overflowX) && el.scrollWidth > el.clientWidth) { if (at.x < b.left + edge) el.scrollLeft -= 10; else if (at.x > b.right - edge) el.scrollLeft += 10; }
        if (can(style.overflowY) && el.scrollHeight > el.clientHeight) { if (at.y < b.top + edge) el.scrollTop -= 10; else if (at.y > b.bottom - edge) el.scrollTop += 10; }
      }
      find();
      frame = requestAnimationFrame(tick);
    };
    const end = (save: boolean) => {
      clearTimeout(timer); cancelAnimationFrame(frame);
      removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', cancel); removeEventListener('keydown', esc, true); removeEventListener('touchmove', hold); removeEventListener('contextmenu', hold);
      stop.current = null;
      ghost?.remove(); line?.remove(); item.style.opacity = ''; document.documentElement.style.cursor = '';
      if (ghost && save && place) {
        const same = item.closest(GROUP) === place.group && own(place.group).indexOf(item) === place.index;
        if (!same) drop.current?.(item.dataset.sortId!, place.group.dataset.sortGroup!, place.index);
      }
      if (ghost) setTimeout(() => { dragged.current = false; });
    };
    const move = (m: globalThis.PointerEvent) => {
      at = { x: m.clientX, y: m.clientY };
      const far = Math.hypot(at.x - from.x, at.y - from.y);
      if (!ghost) { if (touch && !grip) { if (far > 10) end(false); return; } if (far < 5) return; begin(); }
      ghost!.style.transform = `translate(${at.x - from.x}px, ${at.y - from.y}px)`;
    };
    const up = () => end(true), cancel = () => end(false);
    const esc = (k: globalThis.KeyboardEvent) => { if (k.key === 'Escape' && ghost) { k.stopPropagation(); k.preventDefault(); end(false); } };
    const hold = (h: Event) => { if (ghost) h.preventDefault(); };
    const timer = touch && !grip ? setTimeout(begin, 300) : undefined;
    addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', cancel); addEventListener('keydown', esc, true); addEventListener('touchmove', hold, { passive: false }); addEventListener('contextmenu', hold);
    stop.current = cancel;
  };

  const step = (item: HTMLElement, by: number) => {
    const group = item.closest<HTMLElement>(GROUP)!, list = own(group), to = list.indexOf(item) + by;
    if (to < 0 || to >= list.length) return;
    drop.current?.(item.dataset.sortId!, group.dataset.sortGroup!, to);
    setStatus(`${list.length}개 가운데 ${to + 1}번째로 옮겼습니다`);
    const id = item.dataset.sortId!;
    requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(`[data-sort-id="${CSS.escape(id)}"] [data-kion="drag-handle"]`)?.focus());
  };
  const keys = (e: KeyboardEvent<HTMLElement>) => {
    const by = { ArrowUp: -1, ArrowDown: 1, ...(grid && { ArrowLeft: -1, ArrowRight: 1 }) }[e.key];
    const item = (e.target as HTMLElement).closest('[data-kion="drag-handle"]')?.closest<HTMLElement>(ITEM);
    if (by && item && drop.current) { e.preventDefault(); step(item, by); }
  };
  const click = (e: MouseEvent) => { if (dragged.current) { e.preventDefault(); e.stopPropagation(); } };
  // 링크와 그림은 브라우저가 스스로 끌려 한다
  const native = (e: { preventDefault: () => void; target: EventTarget }) => { if ((e.target as HTMLElement).closest(ITEM)) e.preventDefault(); };
  return {
    bind: onDrop ? { onPointerDown: down, onKeyDown: keys, onClickCapture: click, onDragStart: native } : {},
    say: setStatus,
    status: (onDrop && <span role="status" className="sr-only">{status}</span>) as ReactNode,
  };
}
