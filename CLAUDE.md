# Kion DS React — AI 지침

React 19 · Tailwind 4 프로젝트용 디자인시스템. 밝은 화면 · 어두운 화면, 휴대폰부터 데스크톱까지 지원한다. 여기는 길 안내만 한다. 값은 코드에 있다.

## 무엇을 할 때 어디를 읽나

| 작업 | 문서 |
|---|---|
| 화면을 새로 만든다 | `docs/layout.md`(짜임 · 여백 · 폭) → `docs/components.md`의 "무엇을 쓰나" → `docs/ui-rules.md` |
| 컴포넌트를 고르고 쓴다 | `docs/components.md`. 속성은 `dist/*.d.ts` |
| 아이콘을 넣는다 | `docs/icons.md` |
| 색을 직접 준다 · 어두운 화면 | `docs/color.md` |
| 없는 것을 토큰으로 짠다 | `docs/tokens.md`에서 이름을 찾는다 |

## 순서

1. 틀은 `AppShell` · `Page` · `Section` · `CardGrid` · `Toolbar` · `Form`으로 짠다. 그 안을 컴포넌트로 채운다.
2. 컴포넌트에 없는 것만 토큰 클래스로 직접 짠다. 보고에 "디자인시스템에 없는 부분"으로 적는다.
3. 지침에 답이 없어 스스로 정한 것이 있으면 보고에 "지침에 없어 정한 것"으로 적는다. 조용히 넘어가지 않는다.
4. 보여 주기 전에 `npx kion-check src --css <전역 CSS>`를 돌려 막힘을 0으로 만들고, 제안은 하나씩 보고 고치거나 까닭을 적는다.
5. 휴대폰(390) · 데스크톱(1440) 폭과 밝은 · 어두운 화면에서 본다. 못 본 것은 못 봤다고 적는다.

## 철칙

- `<button>` · `<input>` · `<textarea>` · `<select>` · `<table>` · `<dialog>` · `<div onClick>`을 화면에 쓰지 않는다.
- 컴포넌트의 `className`에는 자리(바깥 여백 · 폭)만 준다. 높이를 줄 수 있는 것은 `Card` · `Table` · `Calendar` · `Chart` · `Skeleton`뿐이다.
- Tailwind 기본 색 · 간격 · 글자 크기는 꺼져 있다. `p-4` · `text-sm` · `bg-gray-100`은 아무 모양도 내지 않는다.
- 임의 값(`p-[13px]`), `style`의 숫자와 색, `dark:` 색, `z-` 숫자를 쓰지 않는다.
- 아이콘에 `size` · `strokeWidth` · `color`를 적지 않는다.
- Next.js에서 함수를 넘기는 컴포넌트(`Table`의 `rowKey` · `cell`, `onClick` 등)는 `'use client'` 파일에서 쓴다. 서버 컴포넌트에서 쓰면 빌드는 되고 화면에서 터진다.
