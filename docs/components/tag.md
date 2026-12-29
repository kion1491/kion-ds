# Tag

> 이름 옆의 짧은 정보. 누를 수 없다.
> 가져오는 이름: `InfoTag`. 속성의 뜻과 기본값은 `dist/tag.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 이름 옆의 짧은 정보 | `InfoTag` |
| 상태 · 우선순위 | `StatusTag` · `Priority`(`status.md`) |
| 눌러서 거른다 | `Chip`(`chip.md`) |

## 쓰는 법

```tsx
<InfoTag>디자인</InfoTag>
<InfoTag tone="warning">곧 마감</InfoTag>
```

## 규칙

- 누를 수 없다. `tone`은 뜻이 있을 때만(`info` · `warning` · `danger`).
- 한 줄에 셋까지. 낱말 하나둘로 적는다.

## 함께 지키는 화면 규칙

A11Y-02 — `../ui-rules.md`
