'use client';
import { useEffect, useId, useLayoutEffect, useState, type ComponentProps, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactElement, type ReactNode } from 'react';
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
  /** 왼쪽 메뉴의 오른쪽 선을 끌어 폭을 바꾼다(200 ~ 480). 더블클릭하면 처음 폭. 바꾼 폭은 그 브라우저에 남는다 */
  navResizable?: boolean;
  /** full(기본) 화면 끝까지 · max 넓은 모니터에서 size-layout-max(1840)에 멈추고 가운데 둔다 — 문서처럼 읽는 화면 */
  width?: 'full' | 'max';
  /** <Page> 하나 */
  children: ReactNode;
};

const NAV_KEY = 'kion-nav-width', NAV_MIN = 200, NAV_MAX = 480;
const saveNav = (width: number | null) => { try { if (width === null) localStorage.removeItem(NAV_KEY); else localStorage.setItem(NAV_KEY, String(width)); } catch { /* 저장할 수 없는 브라우저에서는 이번 화면에만 */ } };

/** 왼쪽 메뉴와 본문 사이의 손잡이 */
function NavHandle({ label, controls, width, onChange }: { label: string; controls: string; width: number | null; onChange: (width: number | null) => void }) {
  const [base, setBase] = useState(256);
  const now = () => document.getElementById(controls)!.offsetWidth;
  const fit = (next: number) => Math.min(NAV_MAX, Math.max(NAV_MIN, Math.round(next)));
  // 처음 폭은 토큰이 정한다. 화면 읽기가 읽을 값만 잰다
  useEffect(() => { if (width === null && now()) setBase(now()); }, [width]);
  const set = (next: number | null) => { onChange(next); saveNav(next); };
  const drag = (e: PointerEvent<HTMLElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    const el = e.currentTarget, from = e.clientX, start = now();
    let last: number | null = null;
    el.setPointerCapture(e.pointerId);
    el.onpointermove = (m) => { last = fit(start + m.clientX - from); onChange(last); };
    el.onlostpointercapture = () => { el.onpointermove = null; el.onlostpointercapture = null; if (last !== null) saveNav(last); };
  };
  const nudge = (e: KeyboardEvent) => {
    const next = { ArrowLeft: now() - 16, ArrowRight: now() + 16, Home: NAV_MIN, End: NAV_MAX, Enter: null }[e.key];
    if (next === undefined) return;
    e.preventDefault(); set(next === null ? null : fit(next));
  };
  return (
    <span
      data-kion="nav-handle" role="separator" aria-orientation="vertical" aria-label={label} aria-controls={controls} aria-valuemin={NAV_MIN} aria-valuemax={NAV_MAX} aria-valuenow={width ?? base} tabIndex={0}
      onPointerDown={drag} onDoubleClick={() => set(null)} onKeyDown={nudge}
      className="absolute inset-y-0 -end-space-4 z-1 w-space-8 cursor-col-resize touch-none outline-none after:absolute after:inset-y-0 after:start-space-4 after:w-space-2 after:bg-tab-active after:opacity-0 after:transition-opacity hover:after:opacity-100 focus-visible:after:opacity-100 active:after:opacity-100 pointer-coarse:-end-space-16 pointer-coarse:w-space-20"
    />
  );
}

/** 지금 있는 메뉴가 바뀌었는데 보이지 않으면 가운데로 데려온다 — 검색이나 본문의 링크로 들어왔을 때. 이미 보이면 가만히 둔다 */
function follow(box: HTMLElement | null) {
  if (!box) return;
  let last: string | null = null;
  const look = () => {
    if (!box.clientHeight) return;
    const all = (query: string) => [...box.querySelectorAll<HTMLElement>(query)].at(-1); // 큰 갈래와 그 안의 메뉴가 함께 켜지면 안쪽의 것
    const at = all('[aria-current=page]') ?? all('[aria-current]:not([aria-current=false])');
    const row = at?.closest('li') ?? at;
    const key = row?.getClientRects().length ? at!.getAttribute('href') ?? at!.textContent : null;
    if (key === last) return;
    last = key;
    if (key === null) return;
    const a = row!.getBoundingClientRect(), b = box.getBoundingClientRect();
    if (a.top < b.top || a.bottom > b.bottom) box.scrollTop += (a.top + a.bottom - b.top - b.bottom) / 2;
  };
  look();
  const changed = new MutationObserver(look), sized = new ResizeObserver(look);
  changed.observe(box, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-current', 'hidden'] });
  sized.observe(box);
  return () => { changed.disconnect(); sized.disconnect(); };
}

/** 앱의 틀 — 헤더 · 왼쪽 메뉴 · 본문. 앱에 한 번 둔다 */
export function AppShell({ brand, header, menu, menuLabel = '주요 메뉴', nav, navLabel = '메뉴', navResizable, width = 'full', children }: AppShellProps) {
  const max = width === 'max';
  const drawer = nav || menu;
  const [open, setOpen] = useState(false);
  const navId = useId();
  const [navWidth, setNavWidth] = useState<number | null>(null);
  // 첫 그림 전에 읽어 메뉴가 움찔하지 않게 한다
  useLayoutEffect(() => {
    if (!navResizable) { setNavWidth(null); return; }
    try { const kept = Number(localStorage.getItem(NAV_KEY)); if (kept >= NAV_MIN && kept <= NAV_MAX) setNavWidth(kept); } catch { /* 읽을 수 없으면 처음 폭 */ }
  }, [navResizable]);
  useEffect(() => {
    const wide = matchMedia('(width >= 1024px)');
    const close = () => { if (wide.matches) setOpen(false); };
    wide.addEventListener('change', close);
    return () => wide.removeEventListener('change', close);
  }, []);
  return (
    <div data-kion="app-shell" style={navWidth === null ? undefined : { '--app-nav': `${navWidth}px` } as CSSProperties} className={cn('flex h-dvh flex-col bg-neutral-1 text-body-regular text-neutral-1 [--app-nav:var(--spacing-size-layout-lnb)]', max && (nav ? '[--page-max:calc(var(--spacing-size-layout-max)_-_var(--app-nav)_-_2_*_var(--spacing-space-layout-margin))]' : '[--page-max:calc(var(--spacing-size-layout-max)_-_2_*_var(--spacing-space-layout-margin))]'))}>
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
                <div ref={follow} className="scroll-area flex min-h-0 flex-1 flex-col gap-space-12 p-space-16 pt-space-4">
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
        {nav && (
          <nav id={navId} aria-label={navLabel} className="relative flex w-(--app-nav) flex-none border-e border-neutral-2 max-lg:hidden">
            <div ref={follow} className="scroll-area flex min-w-0 flex-1 flex-col gap-space-12 p-space-16">{nav}</div>
            {navResizable && <NavHandle label={`${navLabel} 폭`} controls={navId} width={navWidth} onChange={setNavWidth} />}
          </nav>
        )}
        {/* 옆으로 비켜서는 Panel(push)이 열리면 그 폭만큼 자리를 비운다 */}
        <div className="flex min-w-0 flex-1 lg:pe-(--app-panel,0px)">{children}</div>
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
  /** full(기본) 목록 · 표 · 대시보드 · post 글 · 폼처럼 읽고 적는 화면(680). 넓은 화면에서는 가운데 놓인다 */
  width?: 'full' | 'post';
  /** 화면은 그대로 두고 안의 표 · 달력만 스크롤한다. 그 요소에 className="min-h-0 flex-1" */
  fill?: boolean;
  /** 본문은 스크롤되고 이것은 화면 아래에 늘 붙어 있다 — 대화의 MessageField. 제목도 위에 남는다 */
  bottom?: ReactNode;
  children: ReactNode;
};

/** 화면 하나 — 제목 줄과 본문. 여백은 폭에 맞춰 스스로 줄어든다 */
export function Page({ title, description, breadcrumb, actions, tabs, width = 'full', fill, bottom, children }: PageProps) {
  const room = width === 'post' ? 'mx-auto max-w-size-layout-post' : 'max-w-(--page-max)';
  const head = (
        <div data-page-head="" className={cn('flex flex-none flex-col gap-space-8', bottom ? 'mb-space-12' : 'mb-space-layout-group')}>
          {breadcrumb}
          <div className="flex flex-wrap items-center gap-x-space-16 gap-y-space-12">
            <div className="flex min-w-0 flex-1 basis-[160px] flex-col gap-space-4">
              <h1 className="text-heading-3-bold wrap-anywhere">{title}</h1>
              {description && <p className="text-neutral-3">{description}</p>}
            </div>
            {actions && <ButtonGroup className="flex-none">{actions}</ButtonGroup>}
          </div>
          {tabs}
        </div>
  );
  if (bottom) return (
    <main id="main" tabIndex={-1} data-kion="page" className="relative flex min-w-0 flex-1 flex-col pt-space-layout-top outline-none">
      <div className="flex-none border-b border-neutral-2 px-space-layout-margin"><div className={cn('w-full', room)}>{head}</div></div>
      <div className="scroll-area flex min-h-0 flex-1 flex-col overflow-x-hidden px-space-layout-margin py-space-16"><div className={cn('flex w-full min-w-0 flex-1 flex-col *:shrink-0', room)}>{children}</div></div>
      <div className="flex-none px-space-layout-margin pt-space-8 pb-[calc(var(--spacing-space-16)+env(safe-area-inset-bottom))]"><div className={cn('w-full', room)}>{bottom}</div></div>
    </main>
  );
  return (
    <main id="main" tabIndex={-1} data-kion="page" className={cn('scroll-area relative flex min-w-0 flex-1 flex-col overflow-x-hidden px-space-layout-margin pt-space-layout-top pb-space-layout-section outline-none has-[[data-kion=floating-button][data-fixed]]:pb-space-96', fill && 'md:overflow-hidden md:pb-space-layout-group')}>
      <div className={cn('flex w-full min-w-0 flex-none grow flex-col [&>[data-kion=empty-state]]:flex-auto', fill && 'md:min-h-0 md:flex-1', room)}>
        {head}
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
    <section data-kion="section" className="min-w-0 not-first:mt-space-layout-section [[data-page-head]+&]:mt-0 [[data-kion=form]>&]:not-first:mt-space-24">
      <div className="mb-space-layout-section-title flex flex-wrap items-center gap-space-8">
        <div className="min-w-0 flex-1"><h2 className="text-heading-4-bold">{title}</h2>{description && <p className="mt-space-4 text-neutral-3">{description}</p>}</div>
        {actions && <ButtonGroup size="s" className="flex-none">{actions}</ButtonGroup>}
      </div>
      {children}
    </section>
  );
}

const COLUMNS = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-2 lg:grid-cols-3', 4: 'md:grid-cols-2 lg:grid-cols-4', '2:1': 'lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]' };

/** 카드 격자. 휴대폰은 한 줄, 태블릿은 둘, 데스크톱은 columns만큼. 3이 기본, 숫자 하나뿐인 카드는 4, 글과 차트가 넓은 카드는 2. '2:1'은 넓은 카드(차트)와 좁은 카드(비율 · 할 일)를 나란히 */
export function CardGrid({ columns = 3, children }: { columns?: 2 | 3 | 4 | '2:1'; children: ReactNode }) {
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
  /** footer를 화면 아래에 붙인다. 한 화면보다 긴 양식에. 글은 지금 상태 — "저장하지 않은 것이 있습니다" */
  saveBar?: boolean | string;
};

/** 위아래로 쌓은 필드들. 폭은 Page width="post"나 Dialog가 정한다 */
export function Form({ footer, saveBar, children, ...props }: FormProps) {
  return (
    <form noValidate {...props} data-kion="form" className="flex min-w-0 flex-col gap-space-24">
      {children}
      {footer && (saveBar ? <SaveBar status={saveBar === true ? undefined : saveBar}>{footer}</SaveBar> : <ButtonGroup>{footer}</ButtonGroup>)}
    </form>
  );
}

export type SaveBarProps = {
  /** 지금 상태와 저장할 수 없는 까닭 — "바꾼 것이 없습니다" · "빠진 곳 2곳" */
  status?: ReactNode;
  /** 취소(되돌리기) → 저장 순서의 Button들 */
  children: ReactNode;
};

/** 화면 아래에 늘 붙어 있는 저장 줄. 긴 양식과 설정에서. Page 안 맨 끝에 둔다 */
export function SaveBar({ status, children }: SaveBarProps) {
  return (
    <div data-kion="save-bar" role="group" aria-label="저장" className="sticky bottom-0 z-3 mt-space-24 flex flex-none flex-wrap items-center gap-x-space-16 gap-y-space-8 border-t border-neutral-1 bg-neutral-1 pt-space-12 pb-[calc(var(--spacing-space-12)+env(safe-area-inset-bottom))] in-data-[kion=page]:-bottom-space-layout-section in-data-[kion=page]:-mb-space-layout-section in-data-[kion=page]:border-transparent in-data-[kion=page]:before:absolute in-data-[kion=page]:before:inset-y-0 in-data-[kion=page]:before:-inset-x-[100vw] in-data-[kion=page]:before:-z-1 in-data-[kion=page]:before:border-t in-data-[kion=page]:before:border-neutral-1 in-data-[kion=page]:before:bg-neutral-1">
      {/* 바뀔 때 읽어 주도록 자리는 늘 있다 */}
      <span role="status" className="min-w-0 flex-1 text-neutral-2 max-md:basis-full max-md:empty:hidden">{status}</span>
      <ButtonGroup className="ms-auto max-md:flex-1 max-md:*:flex-1">{children}</ButtonGroup>
    </div>
  );
}

export type CenterPageProps = {
  /** 서비스 로고나 이름 */
  brand?: ReactNode;
  /** 화면 제목(h1) */
  title: string;
  description?: ReactNode;
  /** 1024 이상에서 왼쪽 절반을 채우는 것 — <Hero /> · <img alt="" />. 처음 만나는 화면의 인상을 정한다 */
  aside?: ReactElement;
  /** 상자 아래 — 가입 · 문의 링크 */
  footer?: ReactNode;
  /** Form 하나 */
  children: ReactNode;
};

/** 가운데 한 칸만 있는 화면 — 로그인 · 가입 · 비밀번호 찾기 · 초대 수락. AppShell 없이 쓴다 */
export function CenterPage({ brand, title, description, aside, footer, children }: CenterPageProps) {
  return (
    <div data-kion="center-page" className="flex min-h-dvh bg-neutral-1 text-body-regular text-neutral-1 md:bg-neutral-2">
      {aside && <aside aria-label="소개" className="relative min-w-0 flex-1 max-lg:hidden [&>*]:absolute [&>*]:inset-0 [&>*]:size-full [&>*]:rounded-none [&>img]:object-cover">{aside}</aside>}
      <main id="main" tabIndex={-1} className={cn('flex min-w-0 flex-1 flex-col items-center justify-center gap-space-24 px-space-layout-margin py-space-32 outline-none', aside && 'lg:bg-neutral-1')}>
        <div className={cn('flex w-full max-w-dialog-s flex-col gap-space-32 md:rounded-16 md:border md:border-neutral-1 md:bg-neutral-1 md:p-space-40', aside && 'lg:border-transparent')}>
          <div className="flex flex-col gap-space-8">
            {brand && <div className="mb-space-16 flex items-center">{brand}</div>}
            <h1 className="text-heading-2-bold wrap-anywhere">{title}</h1>
            {description && <p className="text-neutral-2">{description}</p>}
          </div>
          {children}
        </div>
        {footer && <div className="text-neutral-2">{footer}</div>}
      </main>
    </div>
  );
}

/** 나란히 놓는 필드들. 휴대폰에서는 위아래로 쌓인다 */
export function FormRow({ children }: { children: ReactNode }) {
  return <div data-kion="form-row" className="grid min-w-0 gap-space-24 md:auto-cols-fr md:grid-flow-col md:gap-space-16">{children}</div>;
}
