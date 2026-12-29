import { extendTailwindMerge } from 'tailwind-merge';

// 토큰 이름을 알려 준다 — 그러지 않으면 text-body-medium(글자)과 text-neutral-1(색)을 같은 것으로 보고 하나를 지운다
const merge = extendTailwindMerge<'control-inset'>({
  extend: {
    theme: {
      color: [(v: string) => /^(neutral|inverse|brand|danger|success|warning|info|overlay|palette|spinner|disabled|tab|thumb|segment)-/.test(v)],
      spacing: [(v: string) => /^(space|size)-/.test(v)],
      radius: [(v: string) => /^\d+$/.test(v)],
      shadow: [(v: string) => /^(\d|focus(-\w+)?|line-[\w-]+|today|cutout)$/.test(v)],
      container: [(v: string) => /^(dialog|popover|menu|tooltip|toast)(-|$)/.test(v)],
    },
    classGroups: {
      'font-size': [{ text: [(v: string) => /^(heading-\d|body|caption)-/.test(v)] }],
      'control-inset': [{ 'px-control': [() => true] }],
    },
  },
});

export const cn = (...classes: unknown[]) => merge(classes.filter(Boolean).join(' '));
