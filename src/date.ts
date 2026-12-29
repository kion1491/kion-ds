// 날짜는 'YYYY-MM-DD', 시간은 'HH:mm' 글자로 주고받는다. 시간대에 끌려가지 않게 UTC로만 센다
const DAY = 86_400_000;
const two = (n: number) => String(n).padStart(2, '0');
const at = (iso: string) => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10));
const iso = (ms: number) => new Date(ms).toISOString().slice(0, 10);

export const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];
export const make = (y: number, m: number, d: number) => `${String(y).padStart(4, '0')}-${two(m)}-${two(d)}`;
export const year = (d: string) => +d.slice(0, 4);
export const month = (d: string) => +d.slice(5, 7);
export const day = (d: string) => +d.slice(8, 10);
export const weekday = (d: string) => new Date(at(d)).getUTCDay();
export const addDays = (d: string, n: number) => iso(at(d) + n * DAY);
export const diffDays = (from: string, to: string) => Math.round((at(to) - at(from)) / DAY);
export const lastDay = (y: number, m: number) => new Date(Date.UTC(y, m, 0)).getUTCDate();
/** 없는 날(2월 30일)은 그달 마지막 날 */
export function addMonths(d: string, n: number) {
  const total = year(d) * 12 + month(d) - 1 + n;
  const y = Math.floor(total / 12), m = (total % 12) + 1;
  return make(y, m, Math.min(day(d), lastDay(y, m)));
}
export const startOfWeek = (d: string) => addDays(d, -weekday(d));
export const startOfMonth = (d: string) => `${d.slice(0, 8)}01`;
export const days = (from: string, count: number) => Array.from({ length: count }, (_, i) => addDays(from, i));
export function today() {
  const now = new Date();
  return make(now.getFullYear(), now.getMonth() + 1, now.getDate());
}
/** 2026-12-29 (화) */
export const formatDate = (d: string) => `${d} (${WEEKDAYS[weekday(d)]})`;
/** 2026년 12월 29일 화요일 */
export const readDate = (d: string) => `${year(d)}년 ${month(d)}월 ${day(d)}일 ${WEEKDAYS[weekday(d)]}요일`;
export const minutes = (time: string) => +time.slice(0, 2) * 60 + +time.slice(3, 5);
export const toTime = (min: number) => `${two(Math.floor(min / 60))}:${two(min % 60)}`;
/** 적은 글을 시간으로. 930 → 09:30, 9 → 09:00, 틀리면 null */
export function parseTime(text: string) {
  const n = text.replace(/\D/g, '');
  if (!n || n.length > 4) return null;
  const h = +(n.length <= 2 ? n : n.slice(0, -2)), m = n.length <= 2 ? 0 : +n.slice(-2);
  return h < 24 && m < 60 ? `${two(h)}:${two(m)}` : null;
}
