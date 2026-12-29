# Kion DS React — AI 지침

React 19 · Tailwind 4 프로젝트용 디자인시스템. 밝은 화면 · 어두운 화면, 휴대폰부터 데스크톱까지 지원한다. 여기는 길 안내만 한다. 값은 코드에 있다.

## 무엇을 할 때 어디를 읽나

| 작업 | 문서 |
|---|---|
| 프로젝트에 처음 설치하고 잇는다 | `docs/start.md` |
| 화면을 새로 만든다 | `docs/patterns.md`(가까운 예) → `docs/layout.md`(짜임 · 여백 · 폭) → `docs/components.md`의 "무엇을 쓰나" → `docs/ui-rules.md` |
| 컴포넌트를 고르고 쓴다 | `docs/components.md`에서 고르고 → `docs/components/<이름>.md`를 읽는다. 속성은 `dist/*.d.ts` |
| 아이콘을 넣는다 | `docs/icons.md` |
| 색을 직접 준다 · 어두운 화면 | `docs/color.md` |
| 글자를 직접 준다 | `docs/typography.md` |
| 크기 · 둥글기 · 선 · 그림자를 직접 준다 | `docs/shape.md` |
| 없는 것을 토큰으로 짠다 | `docs/tokens.md`에서 이름을 찾는다 |
| 검사 결과를 읽고 고친다 | `docs/check.md` |

문서의 자리: `docs/`에 주제마다 한 파일, `docs/components/`에 컴포넌트마다 한 파일, 완성된 화면 예는 `demo/screens.tsx`. 같은 문서를 https://kion1491.github.io/kion-ds/ 에서 예시와 함께 볼 수 있다.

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
- 없는 컴포넌트 · 속성 · 토큰 이름을 지어내지 않는다. 문서와 타입에 없으면 없는 것이다.
- `node_modules/kion-ds/` 안의 파일을 고치지 않는다. 모자란 것은 보고에 적는다.

## 보고에 적는 것

화면을 만들거나 고친 뒤에는 아래를 빠짐없이 적는다. 없으면 "없음"이라고 적는다.

| 항목 | 내용 |
|---|---|
| 디자인시스템에 없는 부분 | 토큰 클래스로 직접 짠 것과 그 자리 |
| 지침에 없어 정한 것 | 스스로 정한 것과 까닭 |
| 표에 없는 아이콘 | 이름표에 없어 새로 고른 아이콘 |
| 검사 | `kion-check`의 막힘 · 제안 수와, 남긴 제안의 까닭 |
| 본 것 · 못 본 것 | 390 · 1440 폭, 밝은 · 어두운 화면 가운데 직접 본 것과 못 본 것 |
