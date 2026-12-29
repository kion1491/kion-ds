# Banner

> 화면에 계속 남는 안내.
> 가져오는 이름: `InlineBanner`. 속성의 뜻과 기본값은 `dist/banner.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 화면에 계속 남는 안내 | `InlineBanner` |
| 방금 한 일의 결과 | `toast()`(`toast.md`) |
| 답해야 하는 것 | `AlertDialog`(`alert-dialog.md`) |

## 쓰는 법

```tsx
<InlineBanner tone="warning" action={<LinkButton>저장 공간 늘리기</LinkButton>}>저장 공간이 거의 찼습니다.</InlineBanner>
```

## 규칙

- `tone`: `info`(기본) 알아 둘 것, `warning` 잃거나 막히는 것.
- 그 안내가 닿는 자리 바로 위에 둔다 — 화면 전체면 `Page`의 맨 위, 덩어리면 `Section` 안.
- 한 자리에 하나. 풀 방법이 있으면 `action`에 하나.

## 함께 지키는 화면 규칙

FBK-01 — `../ui-rules.md`
