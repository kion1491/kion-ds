# Divider

> 나누는 선. 가운데에 글을 둘 수 있다.
> 가져오는 이름: `Divider`. 속성의 뜻과 기본값은 `dist/divider.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 나눈다 | `Divider` |
| 두 가지 방법 사이 · 대화의 날짜 | `Divider label="또는"` |
| 제목으로 나눈다 | `Section`(`page.md`) |

## 쓰는 법

```tsx
<Divider />
<Divider label="또는" />
```

## 규칙

- `variant`: `subtle`(기본) 같은 영역 안, `strong` 영역과 영역 사이, `brand` 강조.
- 간격으로 나눌 수 있으면 선을 긋지 않는다. `className`에는 바깥 여백만.
