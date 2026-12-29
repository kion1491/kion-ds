import { cn } from './cn.js';

export type DividerProps = {
  /** subtle(기본) 같은 영역 안 · strong 영역과 영역 사이 · brand 강조 */
  variant?: 'subtle' | 'strong' | 'brand';
  vertical?: boolean;
  /** 바깥 여백만 */
  className?: string;
};

export function Divider({ variant = 'subtle', vertical, className }: DividerProps) {
  return (
    <div
      data-kion="divider"
      role="separator"
      aria-orientation={vertical ? 'vertical' : undefined}
      className={cn('flex-none self-stretch', vertical ? 'border-l' : 'border-t', { subtle: 'border-neutral-2', strong: 'border-neutral-1', brand: 'border-brand-2' }[variant], className)}
    />
  );
}
