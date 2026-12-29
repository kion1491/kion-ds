import type { ReactNode } from 'react';
import { AnchorNav } from 'kion-ds';

export type Spot = { id: string; label: string; level?: 1 | 2 };
/** 오른쪽에 목차가 붙는 본문. 좁은 자리에서는 목차가 사라진다 */
export function WithToc({ items, children }: { items: Spot[]; children: ReactNode }) {
  return (
    <div className="@container min-w-0">
      <div className="grid min-w-0 gap-space-40 @min-[1000px]:grid-cols-[minmax(0,1fr)_200px]">
        <div className="flex min-w-0 flex-col gap-space-48">{children}</div>
        <div className="hidden @min-[1000px]:block"><div className="scroll-area sticky top-0 toc-tall"><p className="pb-space-8 ps-space-12 text-caption-bold text-neutral-3">이 화면에서</p><AnchorNav label="이 화면의 목차" items={items} /></div></div>
      </div>
    </div>
  );
}

/** 목차에서 갈 수 있는 덩어리 */
export function Part({ id, title, note, end, children }: { id: string; title: string; note?: ReactNode; end?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-label={title} className="flex min-w-0 scroll-mt-space-16 flex-col gap-space-16 outline-none">
      <div className="flex flex-wrap items-end justify-between gap-space-8"><div className="min-w-0"><h2 className="text-heading-4-bold">{title}</h2>{note && <p className="mt-space-4 text-neutral-3">{note}</p>}</div>{end}</div>
      {children}
    </section>
  );
}
