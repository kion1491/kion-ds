import { createContext, useContext, useLayoutEffect, useRef, useState, type ReactElement, type ReactNode } from 'react';
import { ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { Button, useTheme } from 'kion-ds';
import { jsx } from './jsx';
import { Code } from './md';
import type { Play } from './play';

/** 한 화면에 모두 볼 때 — 코드 버튼을 빼고 촘촘히 */
export const Compact = createContext(false);

export type Part = {
  /** 만져 보기 */
  play: Play;
  /** 목록의 카드에 보이는 작은 그림. 비우면 만져 보기의 첫 모양 */
  thumb?: ReactNode;
  /** 작은 그림을 넓은 자리에 그려 반으로 줄인다 */
  small?: boolean;
  Examples: () => ReactNode;
};

/** 예시 하나 — 이름, 보기, 그 보기의 코드 */
export function Ex({ title, note, children, block, code }: { title: string; note?: ReactNode; children: ReactNode; /** 자리를 가득 채운다 */ block?: boolean; /** 스스로 읽어 낼 수 없을 때 적는 코드 */ code?: string }) {
  const compact = useContext(Compact);
  const [open, setOpen] = useState(false);
  const source = compact ? null : code ?? jsx(children);
  return (
    <div className="flex min-w-0 flex-col gap-space-12">
      <div className="flex min-h-size-control-s items-center justify-between gap-space-12">
        <div className="min-w-0"><h3 className="text-body-bold">{title}</h3>{note && <p className="mt-space-2 text-neutral-3">{note}</p>}</div>
        {source && <Button variant="ghost" size="s" aria-expanded={open} aria-label={`${title} 코드`} onClick={() => setOpen(!open)}>{open ? <ChevronUp /> : <ChevronDown />}코드</Button>}
      </div>
      <div className={`min-w-0 rounded-8 border border-neutral-2 p-space-24 max-md:p-space-16 ${block ? '' : 'flex flex-wrap items-center gap-space-12'}`}>{children}</div>
      {open && source && <Code>{source}</Code>}
    </div>
  );
}

/** 좁은 자리에서 보는 컴포넌트 */
export function Box({ children, wide }: { children: ReactNode; wide?: boolean }) {
  return <div className={wide ? 'w-popover-l max-w-full' : 'w-popover-s max-w-full'}>{children}</div>;
}

const WIDE = 1280;
/** 화면 전체를 쓰는 것은 따로 띄운 작은 창에서 본다 — 이 사이트의 틀 안에 또 틀을 넣지 않는다. 데스크톱은 1280 폭을 줄여 그린다 */
export function Frame({ id, title, phone, view, tall }: { id: string; title: string; phone?: boolean; /** 상태가 여럿일 때 보일 것 */ view?: string; tall?: boolean }) {
  const compact = useContext(Compact);
  const { theme } = useTheme();
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    if (!box.current) return;
    const size = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    size.observe(box.current);
    return () => size.disconnect();
  }, [compact]);
  const url = `?frame=${id}&theme=${theme}${view ? `&v=${view}` : ''}`;
  const link = <Button variant="secondary" size="s" render={<a href={url} target="_blank" rel="noreferrer" />}><ExternalLink />새 창에서 보기</Button>;
  if (compact) return link;
  // 휴대폰 폭으로 보면 줄이지 않고 그 폭의 화면을 그린다
  const small = phone || (width > 0 && width < 600);
  const scale = small ? 1 : Math.min(1, width / WIDE);
  return (
    <div className="flex w-full min-w-0 flex-col items-start gap-space-12">
      <div ref={box} className={`${tall ? 'frame-tall' : 'frame'} min-w-0 max-w-full overflow-hidden rounded-8 border border-neutral-1 bg-neutral-1 ${phone ? 'frame-phone' : 'w-full'}`}>
        {width > 0 && <iframe key={url} src={url} title={title} loading="lazy" className="block origin-top-left" style={small ? { width: '100%', height: '100%' } : { width: `${100 / scale}%`, height: `${100 / scale}%`, transform: `scale(${scale})` }} />}
      </div>
      {link}
    </div>
  );
}

export type Frames = Record<string, () => ReactElement>;
