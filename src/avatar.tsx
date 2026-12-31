'use client';
import type { ReactElement } from 'react';
import { Avatar as Base } from '@base-ui/react/avatar';
import { LayoutGrid, User } from 'lucide-react';
import { cn } from './cn.js';
import { SOFT, type Color } from './styles.js';
import { Dot } from './status-indicator.js';

const SIZE = {
  xs: 'size-space-16 [&>svg]:size-space-8', s: 'size-space-24 [&>svg]:size-space-12', m: 'size-space-32 [&>svg]:size-space-16', l: 'size-space-40 [&>svg]:size-space-20', xl: 'size-space-80 [&>svg]:size-space-40 [&>svg]:icon-large',
};
const PRESENCE = { online: 'green', away: 'yellow', busy: 'red', offline: 'gray' } as const;
const PRESENCE_LABEL = { online: '접속 중', away: '자리 비움', busy: '다른 용무 중', offline: '접속 안 함' };

export type AvatarProps = {
  /** 사진 주소. 없거나 못 불러오면 사람 그림 */
  src?: string;
  /** 사람 이름. 옆에 이름 글이 보이면 비운다 */
  name?: string;
  size?: keyof typeof SIZE;
  /** 프로젝트 — 색과 프로젝트 그림 */
  project?: Color;
  /** 사람 그림 대신 */
  icon?: ReactElement;
  /** 접속 상태 점. xs에는 없다 */
  presence?: keyof typeof PRESENCE;
  className?: string;
};

/** 사람이나 프로젝트의 그림. 사진이 없으면 사람 그림 */
export function Avatar({ src, name, size = 'm', project, icon, presence, className }: AvatarProps) {
  const label = [name, presence && PRESENCE_LABEL[presence]].filter(Boolean).join(', ');
  return (
    <Base.Root
      data-kion="avatar"
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      className={cn('relative inline-flex flex-none items-center justify-center rounded-[40%] align-middle forced-color-adjust-none', SOFT[project ?? 'purple'], SIZE[size], className)}
    >
      {src && <Base.Image src={src} alt="" className="size-full rounded-[inherit] object-cover" />}
      <Base.Fallback render={icon ?? (project ? <LayoutGrid /> : <User />)} />
      {presence && size !== 'xs' && (
        <Dot color={PRESENCE[presence]} size={({ s: 's', m: 'm', l: 'l', xl: 'xl' } as const)[size]} className="absolute top-[88.28%] left-[88.28%] -translate-1/2 shadow-cutout" />
      )}
    </Base.Root>
  );
}

export type AvatarGroupProps = {
  /** 첫 사람부터 */
  people: { name: string; src?: string }[];
  /** stack(기본) 넷까지 겹치고, 다섯부터는 셋과 +수 · grid 네 명까지 나눠 담기(단체 채팅방) */
  layout?: 'stack' | 'grid';
  className?: string;
};

const GRID: Record<number, string[]> = {
  2: ['top-0 left-0', 'right-0 bottom-0 shadow-cutout'],
  3: ['top-space-2 left-1/2 -translate-x-1/2', 'bottom-space-2 left-space-2', 'right-space-2 bottom-space-2'],
  4: ['top-space-2 left-space-2', 'top-space-2 right-space-2', 'bottom-space-2 left-space-2', 'right-space-2 bottom-space-2'],
};

/** 여러 사람을 겹쳐 보인다. 넘치면 +수로 접는다 */
export function AvatarGroup({ people, layout = 'stack', className }: AvatarGroupProps) {
  const names = people.map((p) => p.name).join(', ');
  if (people.length < 2) return <Avatar {...people[0]} size={layout === 'grid' ? 'l' : 'm'} className={className} />;
  const root = { role: 'img', 'aria-label': names, 'data-kion': 'avatar-group' };
  if (layout === 'grid') {
    const shown = people.slice(0, 4);
    return (
      <span {...root} className={cn('relative inline-flex size-space-40 flex-none align-middle', className)}>
        {shown.map((p, i) => <Avatar key={i} src={p.src} size={shown.length === 2 ? 's' : 'xs'} className={cn('absolute', GRID[shown.length][i])} />)}
      </span>
    );
  }
  return (
    <span {...root} className={cn('relative inline-flex flex-none align-middle *:not-first:-ms-space-8 *:not-first:shadow-cutout', className)}>
      {people.slice(0, people.length > 4 ? 3 : 4).map((p, i) => <Avatar key={i} src={p.src} />)}
      {people.length > 4 && <span className="relative inline-flex size-space-32 flex-none items-center justify-center rounded-[40%] bg-neutral-4 text-caption-bold text-neutral-2">+{people.length - 3}</span>}
    </span>
  );
}
