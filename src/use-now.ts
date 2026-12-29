'use client';
import { useSyncExternalStore } from 'react';
import { today } from './date.js';

const tick = (go: () => void) => { const id = setInterval(go, 30_000); return () => clearInterval(id); };
const clock = () => { const d = new Date(); return `${today()}T${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };

/** 지금. 서버에서는 빈 글자 — 서버와 브라우저의 시간대가 달라도 첫 화면이 어긋나지 않는다 */
export function useNow() {
  const now = useSyncExternalStore(tick, clock, () => '');
  return { today: now.slice(0, 10), minutes: now ? +now.slice(11, 13) * 60 + +now.slice(14) : null };
}
