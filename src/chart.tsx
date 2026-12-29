'use client';
import { useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { cn } from './cn.js';
import { INK, type Color } from './styles.js';
import { useNarrow } from './use-width.js';

export type ChartColor = Color | 'brand';
export type Series = {
  name: string;
  /** categories와 같은 차례. 없는 값은 null */
  values: (number | null)[];
  /** 적지 않으면 차례대로 정해진 색 */
  color?: ChartColor;
  /** 견주는 지난 기간 — 점선(선에서만) */
  dashed?: boolean;
};

export type ChartProps = {
  /** 무엇의 차트인지 — "주별 처리 업무" */
  label: string;
  /** 차트가 보여 주는 결론 한 문장 — "12월 셋째 주가 80건으로 가장 많습니다" */
  summary: string;
  /** bar 크기 견주기 · horizontal-bar 이름이 길 때 · line 변화 · area 쌓인 양 · donut · pie 전체의 구성 · radar 여러 기준 */
  type: 'bar' | 'horizontal-bar' | 'line' | 'area' | 'donut' | 'pie' | 'radar';
  /** 항목 이름들 */
  categories: string[];
  /** 계열들. donut · pie는 하나 */
  series: Series[];
  /** 막대를 쌓는다. percent면 100%로 */
  stacked?: boolean | 'percent';
  /** donut · pie의 조각 색. 상태 색처럼 뜻이 있을 때 */
  colors?: ChartColor[];
  /** 기준선 */
  reference?: { value: number; label: string };
  /** 값 축을 0이 아니라 값에 맞춘다. 선에서만 */
  fit?: boolean;
  /** 안내와 표의 값 */
  format?: (value: number) => string;
  /** 값 축의 글. 적지 않으면 만 · 억으로 줄인다 */
  formatAxis?: (value: number) => string;
  size?: 's' | 'm' | 'l';
  /** 적지 않으면 계열이 둘 이상일 때 아래, donut · pie는 오른쪽 */
  legend?: 'bottom' | 'right' | false;
  className?: string;
};

const ORDER: ChartColor[] = ['blue', 'pink', 'purple', 'yellow', 'mint', 'brand', 'sky', 'orange', 'gray', 'green', 'red', 'black', 'silver'];
const ink = (color: ChartColor) => (color === 'brand' ? 'text-brand-1' : INK[color]);
const comma = (n: number) => n.toLocaleString('ko-KR');
const short = (n: number) => { const a = Math.abs(n); const cut = (d: number, u: string) => `${+(n / d).toFixed(1)}${u}`; return a >= 1e8 ? cut(1e8, '억') : a >= 1e4 ? cut(1e4, '만') : comma(+n.toFixed(4)); };

/** 1 · 2 · 5 단위로 둥근 눈금 */
export function ticks(min: number, max: number): number[] {
  if (min === max) { if (max === 0) max = 1; else if (max > 0) min = Math.min(0, min); else max = 0; }
  const raw = (max - min) / 4, base = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map((n) => n * base).find((s) => s >= raw * 0.999)!;
  const lo = Math.floor(min / step + 1e-9), hi = Math.ceil(max / step - 1e-9);
  return Array.from({ length: hi - lo + 1 }, (_, i) => +((lo + i) * step).toPrecision(12));
}

const HEIGHT = { s: 'h-[200px]', m: 'h-[280px]', l: 'h-[360px]' };

/** 여러 값을 그림으로 견준다. 숫자 하나는 Statistic, 막대 하나는 Meter. 같은 값의 표가 낭독기용으로 함께 들어간다 */
export function Chart(props: ChartProps) {
  const { label, summary, type, categories, series, colors, format = comma, size = 'm', className } = props;
  const round = type === 'donut' || type === 'pie';
  const keys = round ? categories : series.map((s) => s.name);
  const palette = keys.map((_, i) => (round ? colors?.[i] : series[i].color) ?? ORDER[i % ORDER.length]);
  const legend = props.legend ?? (round ? 'right' : series.length > 1 ? 'bottom' : false);
  const [hidden, setHidden] = useState<string[]>([]);
  const [strong, setStrong] = useState<number | null>(null);
  const shown = keys.map((k) => !hidden.includes(k));
  const sum = round ? series[0].values.reduce<number>((a, v, i) => a + (shown[i] ? v ?? 0 : 0), 0) : 0;
  const [body, box] = useSize();
  const [frame, small] = useNarrow<HTMLElement>(400);
  const side = legend === 'right' && !small;

  return (
    <figure ref={frame} data-kion="chart" aria-label={label} className={cn('relative m-0 flex min-w-0 gap-space-16', side ? 'flex-row items-center' : 'flex-col', legend === 'right' && small ? 'h-auto' : HEIGHT[size], className)}>
      <div ref={body} className={cn('relative min-h-0 min-w-0 self-stretch', legend === 'right' && small ? cn('flex-none', HEIGHT[size]) : 'flex-1')}>
        {box.w > 0 && (round ? <Round {...props} {...{ palette, shown, strong, sum, format, box, summary }} /> : type === 'radar' ? <Radar {...props} {...{ palette, shown, strong, format, box, summary }} /> : <Plot {...props} {...{ palette, shown, strong, format, box, summary }} />)}
      </div>
      {legend && (
        <div role="group" aria-label={round ? '보일 항목' : '보일 계열'} className={cn('flex min-w-0 flex-none gap-x-space-16 gap-y-space-8', side ? 'max-h-full w-[160px] flex-col items-start overflow-y-auto' : 'flex-wrap justify-center')}>
          {keys.map((k, i) => {
            const only = shown[i] && shown.filter(Boolean).length === 1;
            return (
              <button
                key={k} type="button" aria-pressed={shown[i]} aria-disabled={only || undefined} onClick={() => { if (!only) setHidden(shown[i] ? [...hidden, k] : hidden.filter((h) => h !== k)); }}
                onPointerEnter={() => setStrong(i)} onPointerLeave={() => setStrong(null)} onFocus={() => setStrong(i)} onBlur={() => setStrong(null)}
                className={cn('inline-flex max-w-full flex-none cursor-pointer items-center gap-space-6 rounded-4 px-space-4 py-space-2 text-caption-regular pointer-coarse:py-space-6 outline-2 outline-transparent hover:bg-neutral-1-hover focus-visible:shadow-focus-in', shown[i] ? 'text-neutral-2' : 'text-neutral-4')}
              >
                <Marker color={palette[i]} line={!round && (type === 'line' || type === 'area')} dashed={!round && series[i].dashed} off={!shown[i]} />
                <span className="min-w-0 truncate">{k}</span>
                {round && <span className={cn('flex-none text-caption-medium', shown[i] && 'text-neutral-1')}>{format(series[0].values[i] ?? 0)}{shown[i] && sum > 0 && ` · ${Math.round(((series[0].values[i] ?? 0) / sum) * 100)}%`}</span>}
              </button>
            );
          })}
        </div>
      )}
      <div className="sr-only">
        <table>
          <caption>{label}</caption>
          <thead><tr><th scope="col">항목</th>{series.map((s) => <th key={s.name} scope="col">{s.name}</th>)}</tr></thead>
          <tbody>{categories.map((c, i) => <tr key={c}><th scope="row">{c}</th>{series.map((s) => <td key={s.name}>{s.values[i] == null ? '없음' : format(s.values[i])}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </figure>
  );
}

function useSize() {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  useLayoutEffect(() => {
    const read = () => setBox({ w: ref.current!.clientWidth, h: ref.current!.clientHeight });
    read();
    const size = new ResizeObserver(read);
    size.observe(ref.current!);
    return () => size.disconnect();
  }, []);
  return [ref, box] as const;
}

function Marker({ color, line, dashed, off }: { color: ChartColor; line?: boolean; dashed?: boolean; off?: boolean }) {
  return <span aria-hidden="true" className={cn('inline-block flex-none forced-color-adjust-none', ink(color), dashed ? 'w-space-16 border-t border-dashed border-current' : line ? 'h-space-2 w-space-16 bg-current' : 'size-space-8 rounded-2 bg-current', off && 'opacity-30')} />;
}

type Inner = ChartProps & { palette: ChartColor[]; shown: boolean[]; strong: number | null; format: (n: number) => string; box: { w: number; h: number } };
type Spot = { i: number; x: number; y: number } | null;

/** 올린 항목의 안내. 포인터 오른쪽 위, 자리가 없으면 반대쪽 */
function Tip({ spot, box, title, items }: { spot: NonNullable<Spot>; box: { w: number; h: number }; title: string; items: { name: string; value: string; color: ChartColor }[] }) {
  const right = spot.x > box.w / 2, low = spot.y < box.h / 2;
  return (
    <div role="status" className="pointer-events-none absolute z-1 flex min-w-[160px] flex-col gap-space-4 rounded-8 bg-inverse-2 px-space-12 py-space-8 text-body-regular whitespace-nowrap text-inverse-1 shadow-2" style={{ [right ? 'right' : 'left']: (right ? box.w - spot.x : spot.x) + 8, [low ? 'top' : 'bottom']: (low ? spot.y : box.h - spot.y) + 8 }}>
      <span className="text-inverse-2">{title}</span>
      {items.map((t) => <span key={t.name} className="flex items-center gap-space-6"><Marker color={t.color} /><span className="min-w-0 flex-1 truncate">{t.name}</span><span className="flex-none text-body-bold">{t.value}</span></span>)}
    </div>
  );
}

function useSpot(count: number, place: (i: number) => { x: number; y: number }, vertical: boolean) {
  const [spot, setSpot] = useState<Spot>(null);
  const keys = (e: KeyboardEvent) => {
    const step = { [vertical ? 'ArrowUp' : 'ArrowLeft']: -1, [vertical ? 'ArrowDown' : 'ArrowRight']: 1 }[e.key];
    if (step) { e.preventDefault(); const i = spot ? (spot.i + step + count) % count : step > 0 ? 0 : count - 1; setSpot({ i, ...place(i) }); }
    if (e.key === 'Escape' && spot) { e.stopPropagation(); setSpot(null); }
  };
  return { spot, setSpot, on: { onKeyDown: keys, onBlur: () => setSpot(null), onPointerLeave: () => setSpot(null) } };
}

const SVG = 'absolute inset-0 size-full overflow-visible rounded-4 forced-color-adjust-none outline-2 outline-transparent focus-visible:shadow-focus';
const dim = (strong: number | null, i: number) => (strong !== null && strong !== i ? 0.3 : 1);

/** 막대 · 선 · 면 */
function Plot({ type, categories, series, stacked, reference, fit, formatAxis = short, format, palette, shown, strong, summary }: Inner) {
  const flat = type === 'horizontal-bar', bars = flat || type === 'bar';
  const stack = Boolean(stacked) && (bars || type === 'area');
  const percent = stacked === 'percent' && bars;
  const on = series.map((s, i) => ({ ...s, i })).filter((s) => shown[s.i]);
  const totals = categories.map((_, c) => on.reduce((a, s) => a + Math.abs(s.values[c] ?? 0), 0));
  // 쌓을 때는 0보다 큰 값은 위로, 작은 값은 아래로
  const piles = categories.map((_, c) => { let up = 0, down = 0; return on.map((s) => { let v = s.values[c]; if (v == null) return null; if (percent) v = totals[c] ? (v / totals[c]) * 100 : 0; if (!stack) return [0, v] as const; if (v >= 0) { up += v; return [up - v, up] as const; } down += v; return [down - v, down] as const; }); });
  const every = piles.flat().flatMap((p) => (p ? [p[1]] : []));
  const bound = [...every, ...(reference ? [reference.value] : [])];
  const free = fit && type === 'line' && bound.length > 0;
  const marks = percent ? [0, 25, 50, 75, 100].flatMap((v) => (every.some((e) => e < 0) ? [-v, v] : [v])).filter((v, i, a) => a.indexOf(v) === i).sort((a, b) => a - b) : ticks(free ? Math.min(...bound) : Math.min(0, ...bound), free ? Math.max(...bound) : Math.max(0, ...bound));
  const axis = (v: number) => (percent ? `${Math.abs(v)}%` : formatAxis(v));
  const [ref, box] = useSize();
  const aside = flat ? undefined : reference;
  const lo = marks[0], hi = marks[marks.length - 1];
  const length = (flat ? box.w : box.h) - 16;
  const at = (v: number) => (flat ? 8 + ((v - lo) / (hi - lo)) * length : 8 + ((hi - v) / (hi - lo)) * length);
  const room = flat ? box.h - 16 : box.w;
  const band = room / categories.length;
  const mid = (c: number) => (flat ? 8 : 0) + band * (c + 0.5);
  const lanes = stack ? 1 : on.length;
  const thick = Math.max(2, Math.min(stack || lanes === 1 ? 40 : 24, (band * 0.64 - (lanes - 1) * 2) / lanes));
  const { spot, setSpot, on: events } = useSpot(categories.length, (c) => (flat ? { x: box.w / 2, y: mid(c) } : { x: mid(c), y: box.h / 3 }), flat);
  const hover = (e: PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    setSpot({ i: Math.min(categories.length - 1, Math.max(0, Math.floor((flat ? y - 8 : x) / band))), x, y });
  };
  // 자리가 좁으면 항목 이름을 건너뛴다
  const skip = flat ? 1 : Math.max(1, Math.ceil(44 / Math.max(band, 1)));

  const line = (k: number) => {
    let out = '', pen = false;
    categories.forEach((_, c) => {
      const p = piles[c][k];
      if (!p) { pen = false; return; }
      out += `${pen ? 'L' : 'M'}${mid(c).toFixed(1)},${at(p[1]).toFixed(1)}`; pen = true;
    });
    return out;
  };
  const area = (k: number) => {
    // 없는 값에서 끊어 조각마다 바닥까지 닫는다
    const parts: number[][] = []; let part: number[] = [];
    categories.forEach((_, c) => { if (piles[c][k]) part.push(c); else if (part.length) { parts.push(part); part = []; } });
    if (part.length) parts.push(part);
    return parts.map((cs) => `M${cs.map((c) => `${mid(c)},${at(piles[c][k]![1])}`).join('L')}L${[...cs].reverse().map((c) => `${mid(c)},${at(piles[c][k]![0])}`).join('L')}Z`).join('');
  };

  const valueAxis = <div aria-hidden="true" className="relative h-space-16 min-w-0 text-caption-regular text-neutral-3">{marks.map((m) => <span key={m} className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: at(m) }}>{axis(m)}</span>)}</div>;
  return (
    <div className={cn('absolute inset-0 grid grid-rows-[minmax(0,1fr)_auto] gap-space-8', aside ? 'grid-cols-[auto_minmax(0,1fr)_auto]' : 'grid-cols-[auto_minmax(0,1fr)]')}>
      {flat
        ? <div aria-hidden="true" className="flex max-w-[160px] min-w-0 flex-col py-space-8 text-end text-caption-regular text-neutral-3">{categories.map((c) => <span key={c} className="flex min-h-0 flex-1 items-center justify-end"><span className="truncate">{c}</span></span>)}</div>
        : <div aria-hidden="true" className="flex flex-col-reverse justify-between text-end text-caption-regular whitespace-nowrap text-neutral-3">{marks.map((m) => <span key={m}>{axis(m)}</span>)}</div>}
      <div ref={ref} className="relative min-h-0 min-w-0">
        {box.w > 0 && (
          <svg role="img" aria-label={summary} tabIndex={0} className={SVG} onPointerMove={hover} {...events}>
            {spot && <rect {...(flat ? { x: 0, y: 8 + band * spot.i, width: box.w, height: band } : { x: band * spot.i, y: 0, width: band, height: box.h })} rx={4} className="fill-(--background-color-neutral-3)" />}
            <g>
              {marks.map((m) => { const p = Math.round(at(m)) + 0.5; const zero = m === 0 || (free && m === lo); return <line key={m} {...(flat ? { x1: p, x2: p, y1: 0, y2: box.h } : { x1: 0, x2: box.w, y1: p, y2: p })} className={zero ? 'stroke-(--border-color-neutral-3)' : 'stroke-(--border-color-neutral-2)'} />; })}
            </g>
            {on.map((s, k) => (
              <g key={s.name} className={cn('transition-opacity', ink(palette[s.i]))} opacity={dim(strong, s.i)}>
                {bars ? categories.map((_, c) => {
                  const p = piles[c][k];
                  if (!p || p[0] === p[1]) return null;
                  const a = at(p[0]), b = at(p[1]), from = Math.min(a, b), long = Math.max(1, Math.abs(a - b) - (stack && p[0] !== 0 ? 1 : 0));
                  const side = mid(c) - (lanes * thick + (lanes - 1) * 2) / 2 + (stack ? 0 : k * (thick + 2));
                  return <rect key={c} {...(flat ? { x: from, y: side, width: long, height: thick } : { x: side, y: from, width: thick, height: long })} rx={2} className="fill-current" />;
                }) : (
                  <>
                    {type === 'area' && <path d={area(k)} className="fill-current" fillOpacity={0.16} />}
                    <path d={line(k)} fill="none" strokeWidth={2} strokeLinejoin="round" strokeDasharray={s.dashed ? '4 4' : undefined} className="stroke-current" />
                    {categories.map((_, c) => { const p = piles[c][k]; const lone = p && !piles[c - 1]?.[k] && !piles[c + 1]?.[k]; return p && (spot?.i === c || lone || categories.length <= 12) ? <circle key={c} cx={mid(c)} cy={at(p[1])} r={spot?.i === c ? 5 : 4} className="fill-current" /> : null; })}
                  </>
                )}
              </g>
            ))}
          </svg>
        )}
        {reference && box.w > 0 && (flat
          ? <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 border-s border-dashed border-neutral-4 ps-space-4 text-caption-regular whitespace-nowrap text-neutral-3" style={{ left: at(reference.value) }}>{reference.label}</span>
          : <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 border-t border-dashed border-neutral-4" style={{ top: at(reference.value) }} />)}
        {spot && <Tip spot={spot} box={box} title={categories[spot.i]} items={on.filter((s) => s.values[spot.i] != null).map((s) => ({ name: s.name, value: format(s.values[spot.i]!) + (percent && totals[spot.i] ? ` (${Math.round((Math.abs(s.values[spot.i]!) / totals[spot.i]) * 100)}%)` : ''), color: palette[s.i] }))} />}
      </div>
      {/* 기준선의 글은 막대를 가리지 않게 그림 오른쪽에 자리를 따로 둔다 */}
      {aside && <span aria-hidden="true" className="relative text-caption-regular whitespace-nowrap text-neutral-3"><span className="invisible">{aside.label}</span><span className="absolute start-0 -translate-y-1/2" style={{ top: at(aside.value) }}>{aside.label}</span></span>}
      <span />
      {flat ? valueAxis : <div aria-hidden="true" className="flex h-space-16 min-w-0 text-caption-regular text-neutral-3">{categories.map((c, i) => <span key={c} className={cn('min-w-0 flex-1 text-center', skip === 1 ? 'truncate' : 'flex justify-center overflow-visible whitespace-nowrap')}>{i % skip === 0 && c}</span>)}</div>}
    </div>
  );
}

const polar = (cx: number, cy: number, r: number, turn: number) => [cx + r * Math.sin(turn * 2 * Math.PI), cy - r * Math.cos(turn * 2 * Math.PI)] as const;

/** 도넛 · 파이 */
function Round({ type, categories, series, palette, shown, strong, sum, format, box, summary }: Inner & { sum: number }) {
  const r = Math.min(box.w, box.h) / 2, cx = box.w / 2, cy = box.h / 2, hole = type === 'donut' ? r * 0.64 : 0;
  let from = 0;
  const slices = categories.map((c, i) => { const v = shown[i] ? Math.max(0, series[0].values[i] ?? 0) : 0; const part = { c, i, v, from, to: from + (sum ? v / sum : 0) }; from = part.to; return part; }).filter((s) => s.v > 0);
  const { spot, setSpot, on } = useSpot(slices.length, (n) => { const [x, y] = polar(cx, cy, (r + hole) / 2, (slices[n].from + slices[n].to) / 2); return { x, y }; }, false);
  const arc = ({ from: a, to: b }: { from: number; to: number }) => {
    const e = Math.min(b, a + 0.99999), big = e - a > 0.5 ? 1 : 0;
    const p = (rad: number, t: number) => polar(cx, cy, rad, t).map((n) => n.toFixed(2)).join(',');
    return hole ? `M${p(r, a)}A${r},${r} 0 ${big} 1 ${p(r, e)}L${p(hole, e)}A${hole},${hole} 0 ${big} 0 ${p(hole, a)}Z` : `M${cx},${cy}L${p(r, a)}A${r},${r} 0 ${big} 1 ${p(r, e)}Z`;
  };
  return (
    <>
      <svg role="img" aria-label={summary} tabIndex={0} className={SVG} {...on}>
        {slices.map((s, n) => (
          <path
            key={s.c} d={arc(s)} opacity={spot ? dim(spot.i, n) : dim(strong, s.i)} strokeWidth={slices.length > 1 ? 2 : 0} className={cn('fill-current stroke-(--background-color-neutral-1) transition-opacity', ink(palette[s.i]))}
            onPointerMove={(e) => { const at = e.currentTarget.ownerSVGElement!.getBoundingClientRect(); setSpot({ i: n, x: e.clientX - at.left, y: e.clientY - at.top }); }} onPointerLeave={() => setSpot(null)}
          />
        ))}
      </svg>
      {type === 'donut' && <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-caption-regular text-neutral-3"><span className="text-heading-3-bold text-neutral-1">{format(sum)}</span>전체</div>}
      {spot && slices[spot.i] && <Tip spot={spot} box={box} title={series[0].name} items={[{ name: slices[spot.i].c, value: `${format(slices[spot.i].v)} (${Math.round((slices[spot.i].v / sum) * 100)}%)`, color: palette[slices[spot.i].i] }]} />}
    </>
  );
}

/** 여러 기준을 한 번에 */
function Radar({ categories, series, palette, shown, strong, format, box, summary }: Inner): ReactNode {
  const r = Math.max(10, Math.min(box.w / 2 - 48, box.h / 2 - 22)), cx = box.w / 2, cy = box.h / 2, n = categories.length;
  const on = series.map((s, i) => ({ ...s, i })).filter((s) => shown[s.i]);
  const marks = ticks(0, Math.max(1, ...on.flatMap((s) => s.values.map((v) => v ?? 0))));
  const top = marks[marks.length - 1];
  const p = (i: number, v: number) => polar(cx, cy, (Math.max(0, v) / top) * r, i / n);
  const { spot, setSpot, on: events } = useSpot(n, (i) => { const [x, y] = p(i, top); return { x, y }; }, false);
  const shape = (values: (number | null)[]) => values.map((v, i) => p(i, v ?? 0).map((k) => k.toFixed(1)).join(',')).join(' ');
  return (
    <>
      <svg
        role="img" aria-label={summary} tabIndex={0} className={SVG} {...events}
        onPointerMove={(e) => { const at = e.currentTarget.getBoundingClientRect(), x = e.clientX - at.left, y = e.clientY - at.top; if (Math.hypot(x - cx, y - cy) > r + 24) { setSpot(null); return; } setSpot({ i: Math.round(((Math.atan2(x - cx, cy - y) / (2 * Math.PI) + 1) % 1) * n) % n, x, y }); }}
      >
        <g fill="none" className="stroke-(--border-color-neutral-2)">
          {marks.slice(1).map((m) => <polygon key={m} points={shape(categories.map(() => m))} />)}
          {categories.map((c, i) => { const [x, y] = p(i, top); return <line key={c} x1={cx} y1={cy} x2={x} y2={y} />; })}
        </g>
        {categories.map((c, i) => { const [x, y] = polar(cx, cy, r + 12, i / n); const s = Math.sin((i / n) * 2 * Math.PI); return <text key={c} x={x} y={y} dominantBaseline="middle" textAnchor={Math.abs(s) < 0.1 ? 'middle' : s > 0 ? 'start' : 'end'} className="fill-current text-caption-regular text-neutral-3">{c}</text>; })}
        {on.map((s) => (
          <g key={s.name} opacity={dim(strong, s.i)} className={cn('transition-opacity', ink(palette[s.i]))}>
            <polygon points={shape(s.values)} strokeWidth={2} strokeLinejoin="round" fillOpacity={0.16} className="fill-current stroke-current" />
            {s.values.map((v, i) => { const [x, y] = p(i, v ?? 0); return <circle key={i} cx={x} cy={y} r={spot?.i === i ? 4 : 3} className="fill-current" />; })}
          </g>
        ))}
      </svg>
      {spot && <Tip spot={spot} box={box} title={categories[spot.i]} items={on.map((s) => ({ name: s.name, value: s.values[spot.i] == null ? '없음' : format(s.values[spot.i]!), color: palette[s.i] }))} />}
    </>
  );
}
