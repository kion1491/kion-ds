'use client';
import { useEffect, useRef, useState, type ReactElement, type ReactNode } from 'react';
import { Dialog as Base } from '@base-ui/react/dialog';
import { ChevronLeft, X } from 'lucide-react';
import { ButtonGroup, IconButton, SizeContext } from './button.js';
import { cn } from './cn.js';
import { Tabs } from './tabs.js';
import { InfoTag } from './tag.js';

/** Dialog와 Panel이 함께 쓰는 짜임 — 머리 · 고정 자리 · 스크롤되는 본문 · 끝내는 버튼 */
export type SheetProps = {
  /** 무엇을 하는 창인지. 한 줄 */
  title: string;
  /** 제목 자리에 대신 보이는 것 — Breadcrumb. title은 이름으로 남는다 */
  header?: ReactNode;
  /** 제목 아래 한 줄 설명 */
  description?: string;
  /** 제목 뒤 단계 — "1/2" */
  step?: string;
  /** 같은 창의 앞 화면으로 */
  onBack?: () => void;
  /** 닫기 × 앞의 IconButton ghost(최소화 등) */
  actions?: ReactNode;
  /** 여는 버튼. 코드로 열면 open · onOpenChange */
  trigger?: ReactElement;
  open?: boolean;
  /** 고치던 것이 있으면 details.cancel()로 닫기를 막고 AlertDialog로 묻는다 */
  onOpenChange?: (open: boolean, details: DialogChangeDetails) => void;
  /** 검색 · 탭처럼 본문을 고르는 컨트롤. 스크롤되지 않는다 */
  top?: ReactNode;
  children: ReactNode;
  /** 본문을 가장자리까지 채운다(목록) */
  flush?: boolean;
  /** 끝내는 버튼들. 취소 → 주요 순서. 묶음과 크기(l)는 창이 정한다. 취소는 <DialogClose>취소</DialogClose> */
  footer?: ReactNode;
  /** between: 첫 버튼(이전)만 왼쪽 끝 */
  footerAlign?: 'right' | 'between';
  /** footer 대신 버튼이 아닌 것 — MessageField */
  bottom?: ReactNode;
};

export type DialogChangeDetails = Base.Root.ChangeEventDetails;

export const FOCUSABLE = 'a[href], button:not(:disabled), input:not(:disabled), textarea:not(:disabled), select:not(:disabled), [tabindex="0"], [contenteditable="true"]';

export function Sheet({ name, className, trigger, open, onOpenChange, ...parts }: SheetProps & { name: string; className: string }) {
  return (
    <Base.Root modal={false} disablePointerDismissal open={open} onOpenChange={onOpenChange}>
      {trigger && <Base.Trigger render={trigger} />}
      <Base.Portal>
        {/* 여는 버튼이 든 묶음의 크기가 창 안으로 새지 않게 */}
        <SizeContext value={null}><Content name={name} className={className} {...parts} /></SizeContext>
      </Base.Portal>
    </Base.Root>
  );
}

function Content({ name, className, title, header, description, step, onBack, actions, top, children, flush, footer, footerAlign, bottom }: Omit<SheetProps, 'trigger' | 'open' | 'onOpenChange'> & { name: string; className: string }) {
  const body = useRef<HTMLDivElement>(null);
  const foot = useRef<HTMLDivElement>(null);
  const edge = useScrollEdge(body);
  const end = Boolean(footer || bottom);
  const line = header || (!top && edge.above);

  return (
    <Base.Popup
      data-kion={name}
      className={cn('z-layer flex flex-col overflow-hidden surface-raised text-left text-body-regular text-neutral-1 shadow-3 outline-none', className)}
      // 닫기 ×가 아니라 본문의 첫 컨트롤 → 끝내는 버튼 차례로. 손가락으로 열면 자판이 튀어나오지 않게 창에 둔다
      initialFocus={(type) => (type !== 'touch' && (body.current?.querySelector<HTMLElement>(FOCUSABLE) ?? foot.current?.querySelector<HTMLElement>(FOCUSABLE))) || true}
    >
      <div className={cn('relative z-1 flex flex-none items-start gap-space-4 bg-neutral-1 p-space-inset-container-m pb-space-16', line && 'shadow-line-b')}>
        {onBack && <IconButton label="뒤로" variant="ghost" onClick={onBack}><ChevronLeft /></IconButton>}
        <div className="flex min-w-0 flex-1 flex-col gap-space-2">
          <div className="flex min-h-size-control-m min-w-0 items-center gap-space-8">
            <Base.Title className={header ? 'sr-only' : 'truncate text-heading-4-bold'}>{title}</Base.Title>
            {header && <div className="min-w-0 flex-1">{header}</div>}
            {step && <InfoTag className="flex-none">{step}</InfoTag>}
          </div>
          {description && <Base.Description className="truncate text-neutral-3">{description}</Base.Description>}
        </div>
        <div className="flex flex-none gap-space-gap-control-m">
          {actions}
          <Base.Close render={<IconButton label="닫기" variant="ghost"><X /></IconButton>} />
        </div>
      </div>
      {top && <div className={cn('relative z-1 flex flex-none flex-col bg-neutral-1 px-space-inset-container-m', header && 'pt-space-16', !isTabs(top) && 'pb-space-16', edge.above && 'shadow-line-b')}>{top}</div>}
      <div
        ref={body}
        className={cn('scroll-container flex min-h-0 flex-1 flex-col pl-space-inset-container-m *:shrink-0', header && !top && 'pt-space-16', !end && 'pb-space-inset-container-m', flush && 'p-0')}
      >
        {children}
      </div>
      {end && (
        <div ref={foot} className={cn('relative z-1 flex-none bg-neutral-1 p-space-inset-container-m', edge.below && 'shadow-line-t')}>
          {footer ? <ButtonGroup size="l" align={footerAlign} className="max-md:*:flex-1">{footer}</ButtonGroup> : bottom}
        </div>
      )}
    </Base.Popup>
  );
}

/** 탭이면 아래 여백이 없다 — 탭 밑줄이 자리 끝에 닿는다 */
const isTabs = (node: ReactNode) => Boolean(node && typeof node === 'object' && 'type' in node && node.type === Tabs);

/** 본문 위 · 아래로 내용이 더 있는지 — 있을 때만 선을 보인다 */
function useScrollEdge(ref: { current: HTMLDivElement | null }) {
  const [edge, setEdge] = useState({ above: false, below: false });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => {
      const above = el.scrollTop > 0;
      const below = el.scrollTop + el.clientHeight < el.scrollHeight - 1;
      setEdge((p) => (p.above === above && p.below === below ? p : { above, below }));
    };
    read();
    el.addEventListener('scroll', read, { passive: true });
    const size = new ResizeObserver(read);
    size.observe(el);
    for (const child of el.children) size.observe(child);
    return () => { el.removeEventListener('scroll', read); size.disconnect(); };
  }, [ref]);
  return edge;
}
