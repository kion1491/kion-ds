'use client';
import { useSyncExternalStore } from 'react';

export type Theme = 'light' | 'dark' | 'system';
const KEY = 'theme';
const EVENT = 'kion-theme';

/** 첫 그림 전에 저장된 모드를 건다 — 번쩍임을 막는다. <head>에 한 번. <html>에는 suppressHydrationWarning을 함께 적는다 */
export function ThemeScript({ defaultTheme = 'system' }: { defaultTheme?: Theme }) {
  const code = `try{document.documentElement.dataset.theme=localStorage.getItem('${KEY}')||'${defaultTheme}'}catch(e){document.documentElement.dataset.theme='${defaultTheme}'}`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem(KEY, theme); } catch { /* 저장할 수 없는 브라우저에서는 이번 화면에만 */ }
  dispatchEvent(new Event(EVENT));
}

const watch = (go: () => void) => {
  const system = matchMedia('(prefers-color-scheme: dark)');
  addEventListener(EVENT, go); system.addEventListener('change', go);
  return () => { removeEventListener(EVENT, go); system.removeEventListener('change', go); };
};
const read = () => (document.documentElement.dataset.theme as Theme | undefined) ?? 'light';
const isDark = () => read() === 'dark' || (read() === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);

/** 지금 모드. dark는 실제로 어두운지(system이면 기기 설정) */
export function useTheme() {
  const theme = useSyncExternalStore(watch, read, () => 'system' as Theme);
  const dark = useSyncExternalStore(watch, isDark, () => false);
  return { theme, dark, setTheme };
}
