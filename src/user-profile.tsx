import { Children, type ReactElement, type ReactNode } from 'react';
import { Avatar, type AvatarProps } from './avatar.js';
import { cn } from './cn.js';

/** 짧은 정보를 가는 세로선으로 잇는 한 줄 — 날짜 | 작성자 | 조회수 */
export function Meta({ children, icon, className }: { children: ReactNode; icon?: ReactElement; className?: string }) {
  return (
    <span data-kion="meta" className={cn('flex max-w-full min-w-0 items-center gap-space-4 text-caption-regular text-neutral-3 in-aria-disabled:text-neutral-disabled [&>svg]:size-space-12 [&>svg]:flex-none', className)}>
      {icon}
      {Children.toArray(children).map((c, i) => (
        <span key={i} className={cn('min-w-0 truncate', i > 0 && 'before:me-space-4 before:inline-block before:h-space-10 before:border-l before:border-neutral-1 before:align-middle')}>{c}</span>
      ))}
    </span>
  );
}

export type UserProfileProps = {
  name: string;
  /** 직책 */
  title?: string;
  /** 이름 아래 줄 — 소속 등 */
  sub?: ReactNode;
  /** 이름 옆 시각 */
  time?: string;
  src?: string;
  presence?: AvatarProps['presence'];
  /** xs 표 · s 목록 · m 카드 · l 글 작성자 · xl 프로필 창 */
  size?: 'xs' | 's' | 'm' | 'l' | 'xl';
  className?: string;
};

/** 사진 옆에 이름 · 직책 · 소속 */
export function UserProfile({ name, title, sub, time, src, presence, size = 's', className }: UserProfileProps) {
  const xl = size === 'xl';
  const [bold, regular] = xl ? ['text-heading-5-bold', 'text-heading-5-regular'] : size === 'xs' ? ['text-caption-bold', 'text-caption-regular'] : ['text-body-bold', 'text-body-regular'];
  return (
    <span data-kion="user-profile" className={cn('inline-flex max-w-full min-w-0 items-center align-middle text-neutral-1 in-aria-disabled:text-neutral-disabled', { xs: 'gap-space-6', s: 'gap-space-8', m: 'gap-space-10', l: 'gap-space-10', xl: 'flex-col gap-space-12 text-center' }[size], className)}>
      <Avatar src={src} size={size} presence={presence} />
      <span className={cn('flex min-w-0 flex-col', xl && 'max-w-full items-center')}>
        <span className="flex max-w-full min-w-0 items-center gap-space-4 whitespace-nowrap">
          <span className={cn('min-w-0 truncate', bold)}>{name}</span>
          {title && <span className={cn('flex-none', regular)}>{title}</span>}
          {time && <time className="ms-space-4 flex-none text-caption-regular text-neutral-3">{time}</time>}
        </span>
        {sub && <span className="flex min-w-0 items-center gap-space-4 text-caption-regular whitespace-nowrap text-neutral-3">{sub}</span>}
      </span>
    </span>
  );
}
