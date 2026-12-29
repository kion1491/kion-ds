import type { ReactElement, ReactNode } from 'react';
import { ButtonGroup } from './button.js';
import { cn } from './cn.js';

export type HeroProps = {
  title: string;
  /** 제목 요소의 단계. 화면 제목을 겸하면 1 */
  level?: 1 | 2;
  /** 제목 위 짧은 말 — 서비스 이름 · 행사 이름 */
  eyebrow?: string;
  description?: ReactNode;
  /** 큰 버튼 하나나 둘 — 주요 버튼이 앞 */
  actions?: ReactNode;
  /** 오른쪽 그림 — <img alt="" /> */
  media?: ReactElement;
  /** solid(기본) 브랜드 색 면 · gradient 두 색이 이어지는 면 · soft 옅은 면 */
  tone?: 'solid' | 'gradient' | 'soft';
  /** 버튼 아래 — 믿을 만한 숫자, 조건 한 줄 */
  children?: ReactNode;
  className?: string;
};

/** 화면을 여는 큰 머리. 처음 만나는 화면(소개 · 요금제 · 로그인 옆면)에 하나만 */
export function Hero({ title, level = 2, eyebrow, description, actions, media, tone = 'solid', children, className }: HeroProps) {
  const Heading = `h${level}` as const;
  const strong = tone !== 'soft';
  return (
    <section
      data-kion="hero"
      className={cn('flex min-w-0 items-center gap-space-40 overflow-hidden rounded-16 px-space-48 py-space-64 max-lg:p-space-40 max-md:flex-col max-md:items-stretch max-md:gap-space-24 max-md:p-space-24',
        { solid: 'bg-brand-1 text-inverse-1', gradient: 'bg-gradient-brand-1 bg-[length:150%_100%] text-inverse-1', soft: 'bg-brand-2 text-neutral-1' }[tone], className)}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-space-12">
        {eyebrow && <p className={cn('text-body-bold', !strong && 'text-brand-2')}>{eyebrow}</p>}
        <Heading className="max-w-dialog-l text-heading-1-bold wrap-anywhere">{title}</Heading>
        {description && <div className={cn('max-w-dialog-m text-heading-5-regular', !strong && 'text-neutral-2')}>{description}</div>}
        {(actions || children) && (
          <div className={cn('mt-space-12 flex flex-col gap-space-16', strong && 'surface-strong')}>
            {actions && <ButtonGroup size="l" align="left" className="max-md:*:flex-1">{actions}</ButtonGroup>}
            {children}
          </div>
        )}
      </div>
      {media && <div className="min-w-0 flex-1 [&>img]:block [&>img]:w-full [&>img]:rounded-12">{media}</div>}
    </section>
  );
}
