# Scroll Area

> 넘칠 때만 막대가 생기는 자리.
> 가져오는 이름: `ScrollArea`. 속성의 뜻과 기본값은 `dist/scroll-area.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 정해진 높이 안에서 스크롤한다(약관 · 기록) | `ScrollArea` |
| 표 · 목록 · 창 본문 | 그대로 둔다 — 스스로 스크롤한다 |

## 쓰는 법

```tsx
<div className="rounded-8 border border-neutral-1 p-space-16">
  <ScrollArea label="이용 약관" className="max-h-dialog-xs">{terms}</ScrollArea>
</div>
```

## 규칙

- 화면 하나에 스크롤이 여럿이면 헷갈린다. 화면이 그냥 길어져도 되면 쓰지 않는다.
- `className`에는 높이와 폭만. 테두리와 안쪽 여백은 바깥 상자에 준다.
- `label`은 무엇이 스크롤되는지다. 키보드로 들어가 화살표로 움직일 수 있다.

## 함께 지키는 화면 규칙

A11Y-01 — `../ui-rules.md`
