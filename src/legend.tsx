import { cn } from './cn.js';
import { SOLID, type Color } from './styles.js';

/** 색이 무엇을 뜻하는지 — 시간표 · 달력 · 간트 위에. Chart는 범례를 스스로 그린다 */
export function Legend({ items, label = '색 설명', className }: { items: { label: string; color: Color | 'brand' }[]; label?: string; className?: string }) {
  return (
    <ul data-kion="legend" aria-label={label} className={cn('flex min-w-0 flex-wrap gap-x-space-16 gap-y-space-4 text-caption-regular text-neutral-2', className)}>
      {items.map((it) => <li key={it.label} className="flex items-center gap-space-6"><span aria-hidden="true" className={cn('size-space-10 flex-none rounded-2 forced-color-adjust-none', it.color === 'brand' ? 'bg-brand-1' : SOLID[it.color])} />{it.label}</li>)}
    </ul>
  );
}
