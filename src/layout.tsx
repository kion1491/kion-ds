'use client';
import { useEffect, useState, type ComponentProps, type ReactNode } from 'react';
import { Dialog as Base } from '@base-ui/react/dialog';
import { Menu as MenuIcon, X } from 'lucide-react';
import { ButtonGroup, IconButton } from './button.js';
import { cn } from './cn.js';
import { Divider } from './divider.js';
import { List, ListItem } from './list.js';
import { FOCUS } from './styles.js';

export type AppShellProps = {
  /** 헤더 왼쪽 — 로고나 서비스 이름 */
  brand: ReactNode;
  /** 헤더의 나머지 — SearchField · IconButton · Avatar. 오른쪽으로 모인다 */
  header?: ReactNode;
  /** 헤더의 주요 메뉴 — 브랜드 바로 옆, 서비스의 큰 갈래 2 ~ 6개. 1024 미만에서는 서랍 맨 위로 간다 */
  menu?: { label: string; href: string; /** 지금 있는 갈래 */ current?: boolean }[];
  /** 주요 메뉴의 이름 */
  menuLabel?: string;
  /** 왼쪽 메뉴 — List padding="inset" · Accordion. 1024 미만에서는 서랍이 된다 */
  nav?: ReactNode;
  /** 왼쪽 메뉴의 이름 */
  navLabel?: string;
  /** full(기본) 화면 끝까지 · max 넓은 모니터에서 size-layout-max(1840)에 멈추고 가운데 둔다 — 문서처럼 읽는 화면 */
  width?: 'full' | 'max';
  /** <Page> 하나 */
  children: ReactNode;
};


/** 앱의 틀 — 헤더 · 왼쪽 메뉴 · 본문. 앱에 한 번 둔다 */
export function AppShell({ brand, header, menu, menuLabel = '주요 메뉴', nav, navLabel = '메뉴', width = 'full', children }: AppShellProps) {
  const max = width === 'max';
  const drawer = nav || menu;
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const wide = matchMedia('(width >= 1024px)');
    const close = () => { if (wide.matches) setOpen(false); };
    wide.addEventListener('change', close);
    return () => wide.removeEventListener('change', close);
  }, []);
  return (
    <div data-kion="app-shell" className={cn('flex h-dvh flex-col bg-neutral-1 text-body-regular text-neutral-1', max && (nav ? '[--page-max:calc(var(--spacing-size-layout-max)_-_var(--spacing-size-layout-lnb)_-_2_*_var(--spacing-space-layout-margin))]' : '[--page-max:calc(var(--spacing-size-layout-max)_-_2_*_var(--spacing-space-layout-margin))]'))}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-space-8 focus:left-space-8 focus:z-layer focus:rounded-4 focus:bg-inverse-2 focus:px-space-12 focus:py-space-8 focus:text-inverse-1">본문으로 건너뛰기</a>
      <header className="flex-none border-b border-neutral-2">
        <div className={cn('flex h-size-layout-header items-center gap-space-12 px-space-16', max && 'mx-auto max-w-size-layout-max')}>
        {drawer && (
          <Base.Root open={open} onOpenChange={(next) => setOpen(next)}>
            <Base.Trigger render={<IconButton label={`${navLabel} 열기`} variant="ghost" className={cn('-ms-space-4', nav ? 'lg:hidden' : 'md:hidden')}><MenuIcon /></IconButton>} />
            <Base.Portal>
              <Base.Backdrop className="fixed inset-0 z-layer bg-overlay-1" />
              <Base.Popup
                data-kion="nav-drawer" aria-label={navLabel}
                onClick={(e) => { if ((e.target as HTMLElement).closest('a, [data-row-link]')) setOpen(false); }}
                className="surface-raised fixed inset-y-0 start-0 z-layer flex w-size-layout-lnb max-w-[85vw] flex-col text-body-regular text-neutral-1 shadow-3 outline-none pb-[env(safe-area-inset-bottom)]"
              >
                <div className="flex h-size-layout-header flex-none items-center gap-space-8 px-space-16"><div className="min-w-0 flex-1">{brand}</div><Base.Close render={<IconButton label="닫기" variant="ghost"><X /></IconButton>} /></div>
                <div className="scroll-area flex min-h-0 flex-1 flex-col gap-space-12 p-space-16 pt-space-4">
                  {menu && <nav aria-label={menuLabel}><List label={menuLabel} padding="inset">{menu.map((m) => <ListItem key={m.href} title={m.label} href={m.href} current={m.current} />)}</List></nav>}
                  {menu && nav && <Divider />}
                  {nav && <nav aria-label={navLabel} className="flex flex-col gap-space-12">{nav}</nav>}
                </div>
              </Base.Popup>
            </Base.Portal>
          </Base.Root>
        )}
        <div className="flex-none">{brand}</div>
        {menu && (
          <nav aria-label={menuLabel} className={cn('ms-space-12 flex flex-none self-stretch', nav ? 'max-lg:hidden' : 'max-md:hidden')}>
            {menu.map((m) => (
              <a key={m.href} href={m.href} aria-current={m.current ? 'page' : undefined} data-kion="app-menu-item" className={cn('relative inline-flex items-center px-space-12 text-body-medium text-neutral-2 no-underline transition-colors after:absolute after:inset-x-space-12 after:bottom-0 after:h-space-2 hover:text-neutral-2-hover aria-[current=page]:text-body-bold aria-[current=page]:text-neutral-1 aria-[current=page]:after:bg-tab-active', FOCUS)}>
                <span data-text={m.label} className="bold-spacer">{m.label}</span>
              </a>
            ))}
          </nav>
        )}
        <div className="flex min-w-0 flex-1 items-center justify-end gap-space-gap-control-m">{header}</div>
        </div>
      </header>
      <div className={cn('flex min-h-0 flex-1', max && 'ps-[max(0px,calc((100vw_-_var(--spacing-size-layout-max))_/_2))]')}>
        {nav && <nav aria-label={navLabel} className="scroll-area flex w-size-layout-lnb flex-none flex-col gap-space-12 border-e border-neutral-2 p-space-16 max-lg:hidden">{nav}</nav>}
        {children}
      </div>
    </div>
  );
}

export type PageProps = {
  /** 화면 제목(h1) */
  title: string;
  description?: ReactNode;
  /** 제목 위 — Breadcrumb */
  breadcrumb?: ReactNode;
  /** 제목 오른쪽 — Button들. 주요 버튼은 하나, 오른쪽 끝 */
  actions?: ReactNode;
  /** 제목 아래 — <Tabs><TabList>…</TabList></Tabs> */
  tabs?: ReactNode;
  /** full(기본) 목록 · 표 · 대시보드 · post 글 · 폼처럼 읽고 적는 화면(680) */
  width?: 'full' | 'post';
  /** 화면은 그대로 두고 안의 표 · 달력만 스크롤한다. 그 요소에 className="min-h-0 flex-1" */
  fill?: boolean;
  children: ReactNode;
};

/** 화면 하나 — 제목 줄과 본문. 여백은 폭에 맞춰 스스로 줄어든다 */
export function Page({ title, description, breadcrumb, actions, tabs, width = 'full', fill, children }: PageProps) {
  return (
    <main id="main" tabIndex={-1} data-kion="page" className={cn('scroll-area relative flex min-w-0 flex-1 flex-col overflow-x-hidden px-space-layout-margin pt-space-layout-top pb-space-layout-section outline-none', fill && 'md:overflow-hidden md:pb-space-layout-group')}>
      <div className={cn('flex w-full min-w-0 flex-col', fill && 'md:min-h-0 md:flex-1', width === 'post' ? 'max-w-size-layout-post' : 'max-w-(--page-max)')}>
        <div data-page-head="" className="mb-space-layout-group flex flex-none flex-col gap-space-8">
          {breadcrumb}
          <div className="flex flex-wrap items-center gap-x-space-16 gap-y-space-12">
            <div className="flex min-w-0 flex-1 basis-[240px] flex-col gap-space-4">
              <h1 className="text-heading-3-bold wrap-anywhere">{title}</h1>
              {description && <p className="text-neutral-3">{description}</p>}
            </div>
            {actions && <ButtonGroup className="flex-none">{actions}</ButtonGroup>}
          </div>
          {tabs}
        </div>
        {children}
      </div>
    </main>
  );
}

export type SectionProps = {
  /** 묶음의 제목(h2) */
  title: string;
  description?: ReactNode;
  /** 제목 오른쪽 — Button size="s" */
  actions?: ReactNode;
  children: ReactNode;
};

/** 화면 안에서 제목이 붙은 덩어리. 섹션 안에 섹션을 넣지 않는다 */
export function Section({ title, description, actions, children }: SectionProps) {
  return (
    <section data-kion="section" className="min-w-0 not-first:mt-space-layout-section [[data-page-head]+&]:mt-0">
      <div className="mb-space-layout-section-title flex flex-wrap items-center gap-space-8">
        <div className="min-w-0 flex-1"><h2 className="text-heading-4-bold">{title}</h2>{description && <p className="mt-space-4 text-neutral-3">{description}</p>}</div>
        {actions && <ButtonGroup size="s" className="flex-none">{actions}</ButtonGroup>}
      </div>
      {children}
    </section>
  );
}

const COLUMNS = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-2 lg:grid-cols-3', 4: 'md:grid-cols-2 lg:grid-cols-4' };

/** 카드 격자. 휴대폰은 한 줄, 태블릿은 둘, 데스크톱은 columns만큼. 3이 기본, 숫자 하나뿐인 카드는 4, 글과 차트가 넓은 카드는 2 */
export function CardGrid({ columns = 3, children }: { columns?: 2 | 3 | 4; children: ReactNode }) {
  return <div data-kion="card-grid" className={cn('grid min-w-0 gap-space-layout-gutter', COLUMNS[columns])}>{children}</div>;
}

/** 표 · 목록 위의 한 줄 — 검색 · 거르기는 왼쪽부터, 정렬 · 보기는 end. 레이블은 hideLabel로 숨긴다 */
export function Toolbar({ children, end, label = '거르기' }: { children: ReactNode; end?: ReactNode; label?: string }) {
  return (
    <div data-kion="toolbar" role="group" aria-label={label} className="flex flex-none flex-wrap items-center gap-space-gap-control-m pb-space-16 md:[&>[data-kion=search-field]]:w-size-layout-lnb max-md:[&>[data-kion=search-field]]:w-full md:[&>[data-kion=dropdown]]:w-menu-min max-md:[&>[data-kion=dropdown]]:flex-1 max-md:[&>[data-kion=date-range-field]]:w-full">
      {children}
      {end && <div className="ms-auto flex items-center gap-space-gap-control-m">{end}</div>}
    </div>
  );
}

export type FormProps = Omit<ComponentProps<'form'>, 'className'> & {
  /** 끝내는 버튼들 — 취소 → 저장 순서. 없애는 버튼은 여기 두지 않고 폼 아래 다른 Section에 */
  footer?: ReactNode;
};

/** 위아래로 쌓은 필드들. 폭은 Page width="post"나 Dialog가 정한다 */
export function Form({ footer, children, ...props }: FormProps) {
  return (
    <form noValidate {...props} data-kion="form" className="flex min-w-0 flex-col gap-space-24">
      {children}
      {footer && <ButtonGroup>{footer}</ButtonGroup>}
    </form>
  );
}

/** 나란히 놓는 필드들. 휴대폰에서는 위아래로 쌓인다 */
export function FormRow({ children }: { children: ReactNode }) {
  return <div data-kion="form-row" className="grid min-w-0 gap-space-24 md:auto-cols-fr md:grid-flow-col md:gap-space-16">{children}</div>;
}
