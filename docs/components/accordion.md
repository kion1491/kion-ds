# Accordion · Divider

> 접고 펼치는 묶음과 나누는 선.
> 가져오는 이름: `Accordion` · `Divider`. 속성의 뜻과 기본값은 `dist/accordion.d.ts` · `dist/divider.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 접고 펼친다 | `Accordion` |
| 나눈다 | `Divider` |
| 제목이 붙은 덩어리(접지 않는다) | `Section` |

## 쓰는 법

```tsx
<Accordion title="즐겨찾기" count={2} onAdd={add}><List label="즐겨찾기" padding="inset">…</List></Accordion>
<Divider />
<Accordion title="참여 중" defaultOpen={false}>…</Accordion>
```

## 규칙

- `Accordion`은 여럿을 세로로 쌓아 쓴다. 머리 어디를 눌러도 접힌다.
- 꼭 봐야 하는 내용을 접어 두지 않는다. 기본은 펼쳐 있다.
- `onAdd`를 주면 꺾쇠 앞에 + 버튼이 생긴다.
- `Divider`의 `variant`: `subtle`(기본) 같은 영역 안, `strong` 영역과 영역 사이, `brand` 강조.
- 간격으로 나눌 수 있으면 선을 긋지 않는다. `Divider`의 `className`에는 바깥 여백만.
