import type { ComponentProps } from 'react';
import { ArrowDown, ArrowUp, Minus, Siren } from 'lucide-react';
import { cn } from './cn.js';
import { FOCUS, INK, SOFT, type Color } from './styles.js';

/** 색으로 구별하는 점. 옆에 글을 함께 둔다 */
export function Dot({ color = 'gray', size = 's', className }: { color?: Color; size?: 's' | 'm' | 'l' | 'xl'; className?: string }) {
  return <span data-kion="dot" aria-hidden="true" className={cn('inline-block flex-none rounded-full bg-current align-middle forced-color-adjust-none', INK[color], { s: 'size-space-8', m: 'size-space-10', l: 'size-space-12', xl: 'size-space-20' }[size], className)} />;
}

/** 눌러서 바꾸는 상태 값. Menu의 trigger로 쓴다. 보기만 하면 StatusTag */
export function StatusChip({ color, children, className, ...props }: Omit<ComponentProps<'button'>, 'color' | 'children'> & { color: Color; children: string }) {
  return (
    <button type="button" {...props} data-kion="status-chip" className={cn('inline-flex h-size-control-xs max-w-full cursor-pointer items-center gap-space-4 rounded-4 px-space-inset-control-xs align-middle text-caption-medium', FOCUS, SOFT[color], className)}>
      <Dot color={color} />
      <span className="min-w-0 truncate">{children}</span>
    </button>
  );
}

/** 보기만 하는 상태 값 */
export function StatusTag({ color, children, className }: { color: Color; children: string; className?: string }) {
  return (
    <span data-kion="status-tag" className={cn('inline-flex h-space-24 max-w-full items-center gap-space-4 rounded-full border border-neutral-1 bg-neutral-1 px-control-s align-middle text-caption-medium text-neutral-2', className)}>
      <Dot color={color} />
      <span className="min-w-0 truncate">{children}</span>
    </span>
  );
}

const PRIORITY = {
  urgent: { label: '긴급', Icon: Siren, ink: 'text-danger-1' },
  high: { label: '높음', Icon: ArrowUp, ink: 'text-palette-orange-1' },
  medium: { label: '보통', Icon: Minus, ink: 'text-palette-green-1' },
  low: { label: '낮음', Icon: ArrowDown, ink: 'text-palette-blue-1' },
};

/** 우선순위. onClick이나 Menu의 trigger로 쓰면 버튼이 된다 */
export function Priority({ value, interactive, className, ...props }: Omit<ComponentProps<'button'>, 'value' | 'children'> & { value: keyof typeof PRIORITY; interactive?: boolean }) {
  const { label, Icon, ink } = PRIORITY[value];
  const cls = 'inline-flex items-center gap-space-4 align-middle text-body-regular whitespace-nowrap text-neutral-1';
  const inner = <><Icon aria-hidden="true" className={cn('size-space-16 flex-none', ink)} />{label}</>;
  if (!interactive && !props.onClick) return <span data-kion="priority" className={cn(cls, className)}>{inner}</span>;
  return <button type="button" {...props} data-kion="priority" className={cn(cls, 'cursor-pointer rounded-4', FOCUS, className)}>{inner}</button>;
}
