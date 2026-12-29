import type { ReactNode } from 'react';

/** 여러 컴포넌트가 함께 쓰는 클래스 묶음 */
export const FOCUS = 'outline-2 outline-transparent focus-visible:shadow-focus';
export const FOCUS_IN = 'outline-2 outline-transparent focus-visible:shadow-focus-in';
export const POPUP = 'rounded-8 border border-neutral-1 surface-raised text-left text-body-regular text-neutral-1 shadow-2 outline-none';

export const COLORS = ['red', 'orange', 'yellow', 'green', 'mint', 'sky', 'blue', 'purple', 'pink', 'gray', 'silver', 'black'] as const;
/** 뜻 없이 구별하는 색 — 프로젝트 · 상태 · 일정 */
export type Color = (typeof COLORS)[number];
export const COLOR_NAMES: Record<Color, string> = { red: '빨강', orange: '주황', yellow: '노랑', green: '초록', mint: '민트', sky: '하늘', blue: '파랑', purple: '보라', pink: '분홍', gray: '회색', silver: '은색', black: '검정' };

/** 진한 바탕 */
export const SOLID: Record<Color, string> = {
  red: 'bg-palette-red-1', orange: 'bg-palette-orange-1', yellow: 'bg-palette-yellow-1', green: 'bg-palette-green-1', mint: 'bg-palette-mint-1', sky: 'bg-palette-sky-1',
  blue: 'bg-palette-blue-1', purple: 'bg-palette-purple-1', pink: 'bg-palette-pink-1', gray: 'bg-palette-gray-1', silver: 'bg-palette-silver-1', black: 'bg-palette-black-1',
};
export const SOLID_HOVER: Record<Color, string> = {
  red: 'hover:bg-palette-red-1-hover', orange: 'hover:bg-palette-orange-1-hover', yellow: 'hover:bg-palette-yellow-1-hover', green: 'hover:bg-palette-green-1-hover', mint: 'hover:bg-palette-mint-1-hover', sky: 'hover:bg-palette-sky-1-hover',
  blue: 'hover:bg-palette-blue-1-hover', purple: 'hover:bg-palette-purple-1-hover', pink: 'hover:bg-palette-pink-1-hover', gray: 'hover:bg-palette-gray-1-hover', silver: 'hover:bg-palette-silver-1-hover', black: 'hover:bg-palette-black-1-hover',
};
/** 연한 바탕 + 같은 색 글자 */
export const SOFT: Record<Color, string> = {
  red: 'bg-palette-red-2 text-palette-red-2', orange: 'bg-palette-orange-2 text-palette-orange-2', yellow: 'bg-palette-yellow-2 text-palette-yellow-2', green: 'bg-palette-green-2 text-palette-green-2', mint: 'bg-palette-mint-2 text-palette-mint-2', sky: 'bg-palette-sky-2 text-palette-sky-2',
  blue: 'bg-palette-blue-2 text-palette-blue-2', purple: 'bg-palette-purple-2 text-palette-purple-2', pink: 'bg-palette-pink-2 text-palette-pink-2', gray: 'bg-palette-gray-2 text-palette-gray-2', silver: 'bg-palette-silver-2 text-palette-silver-2', black: 'bg-palette-black-2 text-palette-black-2',
};
/** 글자 색(점은 bg-current로 칠한다) */
export const INK: Record<Color, string> = {
  red: 'text-palette-red-1', orange: 'text-palette-orange-1', yellow: 'text-palette-yellow-1', green: 'text-palette-green-1', mint: 'text-palette-mint-1', sky: 'text-palette-sky-1',
  blue: 'text-palette-blue-1', purple: 'text-palette-purple-1', pink: 'text-palette-pink-1', gray: 'text-palette-gray-1', silver: 'text-palette-silver-1', black: 'text-palette-black-1',
};
/** 테두리 색 */
export const LINE: Record<Color, string> = {
  red: 'border-palette-red-1', orange: 'border-palette-orange-1', yellow: 'border-palette-yellow-1', green: 'border-palette-green-1', mint: 'border-palette-mint-1', sky: 'border-palette-sky-1', blue: 'border-palette-blue-1', purple: 'border-palette-purple-1', pink: 'border-palette-pink-1', gray: 'border-palette-gray-1', silver: 'border-palette-silver-1', black: 'border-palette-black-1',
};
/** 진한 바탕 위 글자 */
export const ON: Record<Color, string> = {
  red: 'text-inverse-1', orange: 'text-palette-on-light', yellow: 'text-palette-on-light', green: 'text-inverse-1', mint: 'text-palette-on-light', sky: 'text-palette-on-light',
  blue: 'text-inverse-1', purple: 'text-inverse-1', pink: 'text-inverse-1', gray: 'text-inverse-1', silver: 'text-palette-on-light', black: 'text-palette-on-black',
};

export type Option = { value: string; label: string; icon?: ReactNode; disabled?: boolean };
