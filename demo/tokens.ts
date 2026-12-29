import dark from '../tokens/color-dark.json';
import primitive from '../tokens/color-primitive.json';
import role from '../tokens/color-role.json';
import gradient from '../tokens/gradient.json';
import layout from '../tokens/layout.json';
import motion from '../tokens/motion.json';
import opacity from '../tokens/opacity.json';
import responsive from '../tokens/responsive.json';
import scale from '../tokens/scale-primitive.json';
import scaleRole from '../tokens/scale-role.json';
import shadow from '../tokens/shadow.json';
import style from '../tokens/text-style.json';
import typography from '../tokens/typography.json';

type Raw = Record<string, { $value: string; $description?: string }>;
const table = (x: unknown) => Object.entries(x as Raw).filter(([k]) => !k.startsWith('$')).map(([name, v]) => ({ name, value: String(v.$value), use: v.$description ?? '' }));
const PRIM = primitive as unknown as Raw;
export const groupBy = <T>(list: T[], key: (t: T) => string) => { const m = new Map<string, T[]>(); for (const t of list) m.set(key(t), [...(m.get(key(t)) ?? []), t]); return [...m]; };
const hex2 = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const ref = (v: string) => v.match(/^\{([\w-]+)\}$/)?.[1];

export type Shade = { from: string; value: string };
function shade(v: string): Shade {
  const m = v.match(/^mix\(\{([\w-]+)\}, \{([\w-]+)\}, (\d+)\)$/);
  if (m) { const [a, b] = [hex2(PRIM[m[1]].$value), hex2(PRIM[m[2]].$value)]; const w = Number(m[3]) / 100; return { from: `${m[1]} ${m[3]}% + ${m[2]}`, value: `#${a.map((x, i) => Math.round(x * w + b[i] * (1 - w)).toString(16).padStart(2, '0')).join('')}` }; }
  const name = ref(v);
  if (!name) return { from: '', value: v };
  return PRIM[name] ? { from: name, value: PRIM[name].$value } : shade((role as unknown as Raw)[name].$value);
}
export type ColorToken = { name: string; kind: 'bg' | 'text' | 'border'; family: string; use: string; light: Shade; dark: Shade; hover?: [Shade, Shade]; pressed?: [Shade, Shade] };
const DARK = (dark as { role: Record<string, string> }).role;
const both = (k: string): [Shade, Shade] => { const light = (role as unknown as Raw)[k].$value; return [shade(light), shade(DARK[k] ?? light)]; };
/** 역할 색 — 클래스 이름으로 */
export const COLORS: ColorToken[] = table(role).filter((t) => !/-(hover|pressed)$/.test(t.name)).map((t) => {
  const [light, night] = both(t.name); const [kind, ...rest] = t.name.split('-'); const has = (s: string) => (`${t.name}-${s}` in role ? both(`${t.name}-${s}`) : undefined);
  return { name: `${kind === 'fg' ? 'text' : kind}-${rest.join('-')}`, kind: kind === 'fg' ? 'text' : (kind as 'bg'), family: rest[0] === 'palette' ? `palette-${rest[1]}` : rest[0], use: t.use, light, dark: night, hover: has('hover'), pressed: has('pressed') };
});
export const COLOR_COUNT = table(role).length;
export const PRIMITIVES = groupBy(table(primitive), (t) => t.name.slice(0, t.name.lastIndexOf('-')));

const SIZE = Object.fromEntries([...table(scale), ...table(scaleRole), ...table(layout)].map((t) => [t.name, t.value]));
const px = (v: string): string => { const r = ref(v); return r ? px(SIZE[r]) : v; };
const R = responsive as unknown as Record<string, Record<string, string>>;
const sized = (x: unknown) => table(x).map((t) => ({ name: t.name.replace(/^radius-/, 'rounded-'), use: t.use, from: ref(t.value), value: px(t.value), tablet: R.tablet[t.name], phone: R.phone[t.name], touch: R.touch[t.name] }));
export type SizeToken = ReturnType<typeof sized>[number];
const num = (v: string) => parseFloat(v);
export const SCALE = sized(scale).sort((a, b) => num(a.value) - num(b.value));
export const SCALE_ROLE = sized(scaleRole);
export const LAYOUT = sized(layout);
export const SHADOWS = table(shadow), GRADIENTS = table(gradient), MOTION = table(motion), OPACITY = table(opacity), FONT = table(typography), STYLES = table(style);
export const TOKEN_COUNT = [role, primitive, gradient, layout, motion, opacity, scale, scaleRole, shadow, style, typography].reduce((n, t) => n + table(t).length, 0);
