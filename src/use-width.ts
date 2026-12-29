'use client';
import { useLayoutEffect, useRef, useState } from 'react';

/** 요소의 폭이 limit보다 좁은지. 화면이 아니라 놓인 자리의 폭을 본다 — 넓은 화면의 좁은 Panel에서도 맞게 */
export function useNarrow<T extends HTMLElement>(limit: number) {
  const ref = useRef<T>(null);
  const [narrow, setNarrow] = useState(false);
  useLayoutEffect(() => {
    const read = () => { const w = ref.current?.clientWidth; if (w) setNarrow(w < limit); };
    read();
    const size = new ResizeObserver(read);
    size.observe(ref.current!);
    return () => size.disconnect();
  }, [limit]);
  return [ref, narrow] as const;
}
