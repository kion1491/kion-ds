'use client';
import { createContext, useContext, type ComponentProps, type ReactElement, type ReactNode } from 'react';
import { useRender } from '@base-ui/react/use-render';
import { cva } from 'class-variance-authority';
import { NotificationBadge } from './badge.js';
import { cn } from './cn.js';
import { Tooltip } from './tooltip.js';

export type ControlSize = 'xs' | 's' | 'm' | 'l' | 'xl';

/** 묶음의 크기. 안에 든 버튼은 size를 적지 않아도 묶음을 따른다 */
export const SizeContext = createContext<ControlSize | null>(null);

const BASE = 'inline-flex flex-none items-center justify-center rounded-4 border border-transparent align-middle no-underline cursor-pointer transition-colors outline-2 outline-transparent focus-visible:shadow-focus off:cursor-default [a]:off:pointer-events-none [&_svg]:shrink-0';
const GHOST = 'bg-transparent text-neutral-2 hover:bg-neutral-1-hover hover:text-neutral-2-hover active:bg-neutral-1-pressed active:text-neutral-2-pressed off:bg-transparent off:text-neutral-disabled';
const OUTLINE = 'border-neutral-1 bg-neutral-1 text-neutral-1 hover:bg-neutral-1-hover active:bg-neutral-1-pressed off:border-neutral-disabled off:bg-neutral-1 off:text-neutral-disabled';

const button = cva(`${BASE} whitespace-nowrap`, {
  variants: {
    variant: {
      primary: 'bg-brand-1 text-inverse-1 hover:bg-brand-1-hover active:bg-brand-1-pressed off:bg-neutral-disabled off:text-neutral-disabled',
      secondary: OUTLINE,
      ghost: GHOST,
      danger: 'bg-danger-1 text-inverse-1 hover:bg-danger-1-hover active:bg-danger-1-pressed off:bg-neutral-disabled off:text-neutral-disabled',
    },
    size: {
      xs: 'h-size-control-xs px-control-xs gap-space-gap-icon-xs text-caption-medium [&_svg]:size-space-12',
      s: 'h-size-control-s px-control-s gap-space-gap-icon-s text-caption-medium [&_svg]:size-space-12',
      m: 'h-size-control-m px-control-m gap-space-gap-icon-m text-body-medium [&_svg]:size-space-16',
      l: 'h-size-control-l px-control-l gap-space-gap-icon-l text-body-medium [&_svg]:size-space-16',
      xl: 'h-size-control-xl px-control-xl gap-space-gap-icon-xl text-heading-5-medium [&_svg]:size-space-20',
    },
  },
});

const iconButton = cva(BASE, {
  variants: {
    variant: {
      outline: `${OUTLINE} aria-expanded:bg-neutral-1-pressed`,
      ghost: `${GHOST} aria-expanded:bg-neutral-1-pressed aria-expanded:text-neutral-2-pressed`,
    },
    size: {
      xs: 'size-size-control-xs [&_svg]:size-space-16',
      s: 'size-size-control-s [&_svg]:size-space-16',
      m: 'size-size-control-m [&_svg]:size-space-20',
      l: 'size-size-control-l [&_svg]:size-space-24',
      xl: 'size-size-control-xl [&_svg]:size-space-28',
    },
  },
});

type Base = Omit<ComponentProps<'button'>, 'children'> & {
  /** 기본은 묶음의 크기, 묶음이 없으면 m */
  size?: ControlSize;
  /** 다른 요소로 그린다. 옮겨 가는 버튼: render={<a href="/new" />} · render={<Link href="/new" />} */
  render?: ReactElement;
  /** 자리(바깥 여백 · 폭)만. 색 · 높이 · 안쪽 여백은 variant와 size가 정한다 */
  className?: string;
};

export type ButtonProps = Base & {
  /** primary(기본) 가장 중요한 행동, 묶음에 하나 · secondary 다른 선택 · ghost 덜 중요한 행동 · danger 없애거나 떠나는 행동 */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  /** 글자. 아이콘은 lucide-react를 글자 앞에(다음으로 넘어가는 뜻일 때만 뒤에). 크기는 적지 않는다 */
  children: ReactNode;
};

/** 행동을 시작하는 버튼 */
export function Button({ variant = 'primary', size, render, className, ref, ...props }: ButtonProps) {
  const group = useContext(SizeContext);
  return useRender({
    defaultTagName: 'button',
    render,
    ref,
    props: {
      ...(render ? null : { type: 'button' }),
      ...props,
      'data-kion': 'button',
      className: cn(button({ variant, size: size ?? group ?? 'm' }), className),
    },
  });
}

export type IconButtonProps = Omit<Base, 'aria-label' | 'title'> & {
  /** 버튼의 이름. 화면에 보이지 않으므로 반드시 적는다 */
  label: string;
  /** outline(기본) 툴바 · ghost 머리 · 목록 줄 */
  variant?: 'outline' | 'ghost';
  /** 읽지 않은 수. 0이면 숨는다 */
  badge?: number | string;
  /** lucide-react 아이콘 하나 */
  children: ReactElement;
};

const BADGE_AT = { xs: 'top-space-4 right-space-4', s: 'top-space-6 right-space-6', m: 'top-space-6 right-space-6', l: 'top-space-8 right-space-8', xl: 'top-space-10 right-space-10' };

/** 아이콘만 있는 버튼. label이 이름이자 툴팁이 된다 */
export function IconButton({ label, variant = 'outline', size, badge, render, className, ref, children, ...props }: IconButtonProps) {
  const group = useContext(SizeContext);
  const at = size ?? group ?? 'm';
  const element = useRender({
    defaultTagName: 'button',
    render,
    ref,
    props: {
      ...(render ? null : { type: 'button' }),
      ...props,
      'aria-label': badge ? `${label}, 새 알림 ${badge}` : label,
      'data-kion': 'icon-button',
      className: cn(iconButton({ variant, size: at }), badge && 'relative', className),
      children: badge ? <>{children}<span aria-hidden="true" className={cn('absolute flex translate-x-1/2 -translate-y-1/2', BADGE_AT[at])}><NotificationBadge>{badge}</NotificationBadge></span></> : children,
    },
  });
  return <Tooltip content={label} disabled={props.disabled}>{element}</Tooltip>;
}

export type LinkButtonProps = Omit<ComponentProps<'button'>, 'children'> & {
  /** brand(기본) · neutral 덜 눈에 띄게 */
  variant?: 'brand' | 'neutral';
  size?: 's' | 'm';
  /** 옮겨 가는 링크: render={<a href="…" />} */
  render?: ReactElement;
  children: ReactNode;
};

/** 글 속에서 누르는 밑줄 글 */
export function LinkButton({ variant = 'brand', size = 'm', render, className, ref, ...props }: LinkButtonProps) {
  return useRender({
    defaultTagName: 'button',
    render,
    ref,
    props: {
      ...(render ? null : { type: 'button' }),
      ...props,
      'data-kion': 'link-button',
      className: cn('inline cursor-pointer rounded-4 box-decoration-clone text-start transition-colors outline-2 outline-transparent focus-visible:shadow-focus off:cursor-default off:text-neutral-disabled',
        size === 'm' ? 'text-body-link' : 'text-caption-link',
        variant === 'brand' ? 'text-brand-1 hover:text-brand-1-hover active:text-brand-1-pressed' : 'text-neutral-2 hover:text-neutral-2-hover active:text-neutral-2-pressed', className),
    },
  });
}

const group = cva('flex items-center', {
  variants: {
    align: {
      right: 'flex-wrap justify-end',
      left: 'flex-wrap justify-start',
      center: 'flex-wrap justify-center',
      between: 'justify-start *:first:me-auto',
      fill: 'justify-start *:min-w-0 *:flex-1',
    },
    size: {
      xs: 'gap-space-gap-control-xs',
      s: 'gap-space-gap-control-s',
      m: 'gap-space-gap-control-m',
      l: 'gap-space-gap-control-l',
      xl: 'gap-space-gap-control-xl',
    },
  },
});

export type ButtonGroupProps = ComponentProps<'div'> & {
  /** right(기본) 창 · 카드 아래 · left 본문 흐름 · center 빈 화면 · between 첫 버튼(이전)만 왼쪽 끝 · fill 폭을 나눠 채움 */
  align?: 'right' | 'left' | 'center' | 'between' | 'fill';
  /** 안에 든 버튼의 크기까지 함께 정한다 */
  size?: ControlSize;
};

/** 나란히 놓는 버튼들. 크기와 간격을 묶음이 정한다 */
export function ButtonGroup({ align = 'right', size = 'm', className, ...props }: ButtonGroupProps) {
  return (
    <SizeContext value={size}>
      <div {...props} data-kion="button-group" className={cn(group({ align, size }), className)} />
    </SizeContext>
  );
}
