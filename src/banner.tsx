'use client';
import type { ReactNode } from 'react';
import { Info, TriangleAlert, X } from 'lucide-react';
import { IconButton } from './button.js';
import { cn } from './cn.js';

export type InlineBannerProps = {
  children: ReactNode;
  /** info(기본) 알아 둘 것 · warning 잃거나 막히는 것 */
  tone?: 'info' | 'warning';
  /** 글 아래 LinkButton 하나 */
  action?: ReactNode;
  /** 주면 닫기 ×가 생긴다 */
  onClose?: () => void;
  className?: string;
};

/** 화면 안에 계속 떠 있는 안내. 방금 한 일의 결과는 toast */
export function InlineBanner({ children, tone = 'info', action, onClose, className }: InlineBannerProps) {
  const Icon = tone === 'info' ? Info : TriangleAlert;
  return (
    <div data-kion="inline-banner" className={cn('flex w-full items-start gap-space-gap-icon-l rounded-8 px-space-inset-container-s py-space-12 text-body-regular text-neutral-1 outline-1 outline-transparent', tone === 'info' ? 'bg-info-2' : 'bg-warning-2', className)}>
      <Icon aria-hidden="true" className={cn('h-[1lh] w-space-16 flex-none', tone === 'info' ? 'text-info-1' : 'text-warning-1')} />
      <div className="flex min-w-0 flex-1 flex-col items-start gap-space-4">
        <p className="wrap-anywhere break-keep">{children}</p>
        {action}
      </div>
      {onClose && <IconButton label="안내 닫기" variant="ghost" size="xs" onClick={onClose}><X /></IconButton>}
    </div>
  );
}
