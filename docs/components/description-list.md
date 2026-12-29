# Description List

> 주문 금액 · 상세 정보처럼 이름과 값이 짝인 줄들.
> 가져오는 이름: `DescriptionList` · `DescriptionItem`. 속성의 뜻과 기본값은 `dist/description-list.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 이름과 값이 짝이다(주문 정보 · 상세 · 금액) | `DescriptionList` + `DescriptionItem` |
| 여러 항목을 같은 칸으로 견준다 | `Table`(`table.md`) |
| 값을 고친다 | `Form`(`form.md`) · `InlineTextField` |

## 쓰는 법

```tsx
<DescriptionList columns={2}>
  <DescriptionItem label="받는 사람">김하늘</DescriptionItem>
  <DescriptionItem label="요청 사항">없음</DescriptionItem>
</DescriptionList>
<DescriptionList align="between">
  <DescriptionItem label="상품 금액">48,000원</DescriptionItem>
  <DescriptionItem label="할인" tone="danger">-5,000원</DescriptionItem>
  <DescriptionItem label="결제 금액" strong>43,000원</DescriptionItem>
</DescriptionList>
```

## 규칙

- `align`: `start`(기본) 이름 옆에 값, `between` 금액처럼 값을 오른쪽 끝에, `stack` 이름 아래에 값.
- 합계 한 줄만 `strong`. 줄이 많으면 `divided`.
- 값이 비면 비워 두지 않고 "없음"이나 `—`.
- 좁은 자리에서는 한 칸이 된다 — 스스로 바뀐다.

## 함께 지키는 화면 규칙

TXT-03 · FBK-05 — `../ui-rules.md`
