import { createContext, useContext, type ReactNode } from 'react';

/** 예시 묶음 가운데 하나만 보인다 — 컴포넌트 페이지가 쓴다 */
export const Only = createContext<string | null>(null);

export function Section({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  const only = useContext(Only);
  if (only && only !== title) return null;
  if (only) return <section id={title} className="flex flex-col gap-space-24">{children}</section>;
  return (
    <section id={title} className="scroll-mt-space-24 border-t border-neutral-2 pt-space-32">
      <h2 className="text-heading-4-bold">{title}</h2>
      <p className="mt-space-4 text-neutral-3">{note}</p>
      <div className="mt-space-24 flex flex-col gap-space-24">{children}</div>
    </section>
  );
}

export function Row({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-space-8 md:flex-row md:gap-space-24">
      <h3 className="w-space-120 flex-none text-body-medium text-neutral-3">{name}</h3>
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-space-12">{children}</div>
    </div>
  );
}

/** 좁은 자리에서 보는 컴포넌트 */
export function Box({ children, wide }: { children: ReactNode; wide?: boolean }) {
  return <div className={wide ? 'w-popover-l max-w-full' : 'w-popover-s max-w-full'}>{children}</div>;
}
