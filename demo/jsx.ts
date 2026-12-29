import { Fragment, isValidElement, type ReactElement, type ReactNode } from 'react';
import * as KDS from 'kion-ds';
import gen from './props.gen.json';

// 화면에 그린 요소를 그대로 읽어 코드를 적는다 — 보기와 코드가 어긋날 수 없다

const NAMES = new Map<unknown, string>(Object.entries(KDS).filter(([k, v]) => /^[A-Z]/.test(k) && (typeof v === 'function' || typeof v === 'object')).map(([k, v]) => [v, k]));
const INFO = gen.components as unknown as Record<string, { props: { name: string; type: string; default?: string }[] } | undefined>;
const HELD = new WeakMap<object, string>();

/** 긴 값은 코드에 이름으로 적는다 */
export const named = <T extends object>(name: string, value: T): T => { HELD.set(value, name); return value; };
/** 함수는 이 글로 적는다 */
export const fn = <T extends (...a: never[]) => unknown>(src: string, f: T): T => named(src, f);

class Unknown extends Error {}
type Used = { ours: Set<string>; icons: Set<string> };
const WIDTH = 96;
const pad = (n: number) => '  '.repeat(n);
const str = (s: string) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n')}'`;

function nameOf(type: unknown, used: Used): string {
  if (typeof type === 'string') return type;
  const ours = NAMES.get(type);
  if (ours) { used.ours.add(ours); return ours; }
  const icon = (type as { displayName?: string })?.displayName;
  if (icon && /^[A-Z]\w+$/.test(icon) && typeof type === 'object') { used.icons.add(icon); return icon; }
  throw new Unknown();
}

function value(v: unknown, ind: number, used: Used): string {
  if (v && (typeof v === 'object' || typeof v === 'function') && HELD.has(v)) return HELD.get(v)!;
  if (typeof v === 'function') return '() => {…}';
  if (typeof v === 'string') return str(v);
  if (isValidElement(v)) return element(v, ind, used);
  const list = Array.isArray(v) ? v.map((x) => value(x, ind + 1, used)) : v && typeof v === 'object' ? Object.entries(v).filter(([, x]) => x !== undefined).map(([k, x]) => `${/^[\w$]+$/.test(k) ? k : str(k)}: ${value(x, ind + 1, used)}`) : null;
  if (!list) return String(v);
  const [a, b] = Array.isArray(v) ? ['[', ']'] : ['{ ', ' }'];
  const line = `${a}${list.join(', ')}${b}`;
  return line.length + ind * 2 <= WIDTH && !line.includes('\n') ? line : `${a.trim()}\n${list.map((x) => `${pad(ind + 1)}${x},`).join('\n')}\n${pad(ind)}${b.trim()}`;
}

function kids(children: ReactNode, ind: number, used: Used): string[] {
  const flat: ReactNode[] = [];
  const walk = (c: ReactNode) => { if (Array.isArray(c)) c.forEach(walk); else if (c !== null && c !== undefined && typeof c !== 'boolean') { if ((typeof c === 'string' || typeof c === 'number') && typeof flat.at(-1) === 'string') flat[flat.length - 1] = `${flat.at(-1)}${c}`; else flat.push(typeof c === 'number' ? String(c) : c); } };
  walk(children);
  return flat.map((c) => (isValidElement(c) ? element(c, ind, used) : typeof c === 'string' ? (/^\s|\s$|[{}<>]/.test(c) ? `{${str(c)}}` : c) : typeof c === 'function' ? `{${value(c, ind, used)}}` : ''));
}

function element(el: ReactElement, ind: number, used: Used): string {
  const props = el.props as Record<string, unknown>;
  const name = el.type === Fragment ? '' : nameOf(el.type, used);
  const info = INFO[name]?.props ?? [];
  const attrs = Object.entries(props).filter(([k, v]) => {
    if (k === 'children' || v === undefined || v === null || v === false && !info.some((p) => p.name === k && p.default === 'true')) return false;
    if (!NAMES.has(el.type)) return true;
    const given = info.find((p) => p.name === k)?.default;
    return !(given !== undefined && given === value(v, 0, used)) && !(k === 'size' && v === 'm' && given === undefined);
  }).map(([k, v]) => (v === true ? k : typeof v === 'string' && !/["\n\\]/.test(v) ? `${k}="${v}"` : `${k}={${value(v, ind + 1, used)}}`));
  const inside = kids(props.children as ReactNode, ind + 1, used);
  const flat = `<${[name, ...attrs].filter((x, i) => i || x).join(' ')}`;
  const short = inside.length ? `${flat}>${inside.join('')}</${name}>` : `${flat} />`;
  if (short.length + ind * 2 <= WIDTH && !short.includes('\n')) return short;
  const wide = flat.length + ind * 2 > WIDTH || flat.includes('\n');
  const open = wide && attrs.length > 1 ? `<${name}\n${attrs.map((a) => pad(ind + 1) + a).join('\n')}\n${pad(ind)}` : flat;
  if (!inside.length) return open.endsWith(' ') || open.includes('\n') && wide && attrs.length > 1 ? `${open}/>` : `${open} />`;
  return `${open}>\n${inside.map((c) => pad(ind + 1) + c).join('\n')}\n${pad(ind)}</${name}>`;
}

/** 코드 글. 이름을 모르는 부품이 있으면 null */
export function jsx(node: ReactNode, { imports = true } = {}): string | null {
  const used: Used = { ours: new Set(), icons: new Set() };
  try {
    const body = kids(node, 0, used).join('\n');
    const line = (names: Set<string>, from: string) => { if (!names.size) return []; const all = [...names].sort().join(', '); return [`import { ${all} } from '${from}';`]; };
    const head = imports ? [...line(used.icons, 'lucide-react'), ...line(used.ours, 'kion-ds')] : [];
    return head.length ? `${head.join('\n')}\n\n${body}` : body;
  } catch (e) { if (e instanceof Unknown) return null; throw e; }
}
