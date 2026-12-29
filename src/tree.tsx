'use client';
import { useMemo, useRef, useState, type KeyboardEvent, type ReactElement, type ReactNode } from 'react';
import { ChevronRight, Ellipsis } from 'lucide-react';
import { Checkbox } from './checkbox.js';
import { IconButton } from './button.js';
import { cn } from './cn.js';
import { Menu } from './menu.js';
import { Truncate } from './tooltip.js';

export type TreeNode = {
  id: string;
  label: string;
  /** 앞 — lucide-react 아이콘 · Avatar size="s" · ColorBar */
  icon?: ReactElement;
  count?: number;
  /** 있으면(비어도) 펼칠 수 있다 */
  children?: TreeNode[];
  disabled?: boolean;
  /** 고를 수 없는 까닭 — "이미 참여 중" */
  message?: string;
};

export type TreeProps = {
  /** 무엇의 나무인지 */
  label: string;
  nodes: TreeNode[];
  selected?: string | null;
  onSelect?: (id: string) => void;
  /** 펼친 것을 화면이 쥘 때 */
  expanded?: string[];
  defaultExpanded?: string[];
  onExpandedChange?: (ids: string[]) => void;
  /** 주면 체크박스가 붙는다. 아래가 없는 것들의 id */
  checked?: string[];
  onCheckedChange?: (ids: string[]) => void;
  /** 줄에 올리면 뜨는 …의 내용 — MenuItem들 */
  menu?: (node: TreeNode) => ReactNode;
  /** 펼쳤는데 비었을 때 */
  emptyText?: string;
  className?: string;
};

type Row = { node: TreeNode; level: number; parent: string | null; at: number; of: number; note?: boolean };

const leaves = (node: TreeNode): string[] => (node.children?.length ? node.children.flatMap(leaves) : node.disabled || node.children ? [] : [node.id]);

/** 초성 — 한글 자판에서는 글자가 아니라 ㄱ ㄴ ㄷ이 들어온다 */
const initials = (text: string) => [...text].map((c) => { const n = c.charCodeAt(0) - 0xac00; return n >= 0 && n < 11172 ? 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'[Math.floor(n / 588)] : c.toLowerCase(); }).join('');

/** 층이 있는 목록 — 조직도 · 폴더. 표 안의 층은 Table의 childRows */
export function Tree({ label, nodes, selected, onSelect, expanded, defaultExpanded = [], onExpandedChange, checked, onCheckedChange, menu, emptyText = '항목이 없습니다.', className }: TreeProps) {
  const [own, setOwn] = useState(defaultExpanded);
  const open = expanded ?? own;
  const root = useRef<HTMLDivElement>(null);
  const typed = useRef({ text: '', at: 0 });
  const rows = useMemo(() => {
    const out: Row[] = [];
    const walk = (list: TreeNode[], level: number, parent: string | null) => list.forEach((node, i) => {
      out.push({ node, level, parent, at: i + 1, of: list.length });
      if (node.children && open.includes(node.id)) {
        if (node.children.length) walk(node.children, level + 1, node.id);
        else out.push({ node, level: level + 1, parent: node.id, at: 0, of: 0, note: true });
      }
    });
    walk(nodes, 1, null);
    return out;
  }, [nodes, open]);
  const items = rows.filter((r) => !r.note);
  const [focus, setFocus] = useState<string | null>(null);
  const tab = items.some((r) => r.node.id === focus) ? focus : items.some((r) => r.node.id === selected) ? selected : items[0]?.node.id;

  const toggle = (id: string, next = !open.includes(id)) => { const ids = next ? [...open, id] : open.filter((x) => x !== id); setOwn(ids); onExpandedChange?.(ids); };
  const go = (id: string | null | undefined) => { if (id) { setFocus(id); root.current?.querySelector<HTMLElement>(`[data-id="${CSS.escape(id)}"]`)?.focus(); } };
  const check = (node: TreeNode) => {
    if (!checked) return;
    const all = leaves(node), on = all.every((id) => checked.includes(id));
    onCheckedChange?.(on ? checked.filter((id) => !all.includes(id)) : [...new Set([...checked, ...all])]);
  };
  const press = (node: TreeNode) => { if (node.disabled) return; if (checked) check(node); else if (onSelect) onSelect(node.id); else if (node.children) toggle(node.id); };

  const keys = (e: KeyboardEvent, { node, parent }: Row) => {
    if (e.target !== e.currentTarget) return;
    const i = items.findIndex((r) => r.node.id === node.id);
    const isOpen = Boolean(node.children) && open.includes(node.id);
    const act: Record<string, () => void> = {
      ArrowDown: () => go(items[i + 1]?.node.id), ArrowUp: () => go(items[i - 1]?.node.id),
      Home: () => go(items[0].node.id), End: () => go(items[items.length - 1].node.id),
      ArrowRight: () => { if (node.children && !isOpen) toggle(node.id, true); else if (isOpen) go(node.children![0]?.id); },
      ArrowLeft: () => { if (isOpen) toggle(node.id, false); else go(parent); },
      Enter: () => press(node), ' ': () => press(node),
    };
    if (act[e.key]) { e.preventDefault(); act[e.key](); return; }
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const now = Date.now();
      typed.current = { text: now - typed.current.at > 500 ? e.key : typed.current.text + e.key, at: now };
      const from = typed.current.text.length > 1 ? i : i + 1;
      go([...items.slice(from), ...items.slice(0, from)].find((r) => initials(r.node.label).startsWith(typed.current.text.toLowerCase()))?.node.id);
    }
  };

  return (
    <div ref={root} data-kion="tree" role="tree" aria-label={label} aria-multiselectable={checked ? true : undefined} className={cn('flex min-w-0 flex-col', className)}>
      {rows.map((row) => {
        const { node, level } = row;
        const indent = (level - 1) * 24;
        if (row.note) return <div key={`${node.id}-note`} role="none" className="flex h-size-control-m items-center text-body-regular text-neutral-3" style={{ paddingInlineStart: 8 + indent }}>{emptyText}</div>;
        const isOpen = open.includes(node.id);
        const all = checked ? leaves(node) : [];
        const on = checked ? all.filter((id) => checked.includes(id)).length : 0;
        const state = checked ? (on === 0 ? false : on === all.length ? true : 'mixed') : undefined;
        const off = node.disabled || (checked !== undefined && !all.length);
        return (
          <div
            key={node.id} data-id={node.id} role="treeitem" aria-label={[node.label, node.count, node.message].filter((x) => x !== undefined).join(' ')} aria-level={level} aria-posinset={row.at} aria-setsize={row.of}
            aria-expanded={node.children ? isOpen : undefined} aria-selected={checked ? undefined : node.id === selected} aria-checked={state} aria-disabled={off || undefined} tabIndex={node.id === tab ? 0 : -1}
            onFocus={(e) => { if (e.target === e.currentTarget) setFocus(node.id); }} onKeyDown={(e) => keys(e, row)} onClick={() => press(node)}
            className={cn('group/node relative flex h-size-control-m min-w-0 flex-none cursor-pointer items-center gap-space-8 rounded-4 pe-space-8 text-start text-body-regular outline-2 outline-transparent focus-visible:shadow-focus-in',
              off ? 'cursor-default text-neutral-disabled' : node.id === selected ? 'bg-brand-selected text-neutral-1 hover:bg-brand-selected-hover active:bg-brand-selected-pressed' : 'text-neutral-1 hover:bg-neutral-1-hover active:bg-neutral-1-pressed')}
            style={{ paddingInlineStart: 8 + indent }}
          >
            {Array.from({ length: level - 1 }, (_, i) => <span key={i} aria-hidden="true" className="pointer-events-none absolute inset-y-0 border-l border-neutral-1" style={{ insetInlineStart: 16 + i * 24 }} />)}
            {node.children
              ? <span aria-hidden="true" onClick={(e) => { e.stopPropagation(); toggle(node.id); }} className="-mx-space-4 flex size-size-control-xs flex-none items-center justify-center rounded-4 text-neutral-3 hover:bg-neutral-1-pressed"><ChevronRight className={cn('size-space-16 transition-transform motion-reduce:transition-none', isOpen && 'rotate-90')} /></span>
              : <span aria-hidden="true" className="flex size-space-16 flex-none items-center justify-center"><span className="size-space-4 rounded-full bg-neutral-6" /></span>}
            {checked && <span inert className="flex flex-none"><Checkbox aria-label={node.label} checked={state === true} indeterminate={state === 'mixed'} disabled={off} /></span>}
            {node.icon && <span className={cn('flex flex-none items-center self-stretch py-space-4 [&>svg]:size-space-16', off ? 'text-neutral-disabled' : 'text-neutral-2')}>{node.icon}</span>}
            <Truncate>{node.label}</Truncate>
            {node.count !== undefined && <span className={cn('-ms-space-4 flex-none', off ? '' : 'text-neutral-3')}>({node.count})</span>}
            {node.message && <span className="ms-auto flex-none text-caption-regular text-neutral-disabled">{node.message}</span>}
            {menu && !off && (
              <span className="invisible ms-auto flex flex-none group-focus-within/node:visible group-hover/node:visible group-focus-visible/node:visible has-aria-expanded:visible pointer-coarse:visible" onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>
                <Menu align="end" trigger={<IconButton label={`${node.label} 더보기`} variant="ghost" size="xs" tabIndex={node.id === tab ? 0 : -1}><Ellipsis /></IconButton>}>{menu(node)}</Menu>
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
