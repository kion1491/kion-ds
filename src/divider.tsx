import { cn } from './cn.js';

export type DividerProps = {
  /** subtle(기본) 같은 영역 안 · strong 영역과 영역 사이 · brand 강조 */
  variant?: 'subtle' | 'strong' | 'brand';
  vertical?: boolean;
  /** 선 가운데 글 — 대화의 날짜. 가로에만 */
  label?: string;
  /** 바깥 여백만 */
  className?: string;
};

/** 영역을 나누는 선 */
export function Divider({ variant = 'subtle', vertical, label, className }: DividerProps) {
  const line = { subtle: 'border-neutral-2', strong: 'border-neutral-1', brand: 'border-brand-2' }[variant];
  if (label) return (
    <div data-kion="divider" role="separator" aria-label={label} className={cn('flex flex-none items-center gap-space-12 self-stretch text-caption-medium whitespace-nowrap text-neutral-3', className)}>
      <span className={cn('min-w-0 flex-1 border-t', line)} />{label}<span className={cn('min-w-0 flex-1 border-t', line)} />
    </div>
  );
  return (
    <div
      data-kion="divider"
      role="separator"
      aria-orientation={vertical ? 'vertical' : undefined}
      className={cn('flex-none self-stretch', vertical ? 'border-l' : 'border-t', line, className)}
    />
  );
}
