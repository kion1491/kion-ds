# Tag · Status · Badge

> 누를 수 없는 짧은 정보와, 눌러서 바꾸는 상태.
> 가져오는 이름: `InfoTag` · `StatusTag` · `StatusChip` · `Priority` · `NotificationBadge` · `Count` · `Dot` · `ColorBar`. 속성의 뜻과 기본값은 `dist/tag.d.ts` · `dist/status-indicator.d.ts` · `dist/badge.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 상태 · 우선순위 | 읽기만 `StatusTag`, 눌러 바꾸면 `StatusChip` · `Priority` |
| 이름 옆의 짧은 정보 | `InfoTag` |
| 읽지 않은 수 · 개수 | `NotificationBadge` · `Count` |
| 색으로 구별하는 점 · 띠 | `Dot` · `ColorBar` |

## 쓰는 법

```tsx
<StatusTag color="green">진행</StatusTag>
<Menu trigger={<StatusChip color="green">진행</StatusChip>}>…</Menu>
<InfoTag tone="warning">곧 마감</InfoTag>
<IconButton label="알림" variant="ghost" badge={3}><Bell /></IconButton>
<ListItem title="홈페이지 개편" leading={<ColorBar color="mint" />} count={4} />
```

## 규칙

- 상태 색: 요청 `sky` · 진행 `green` · 피드백 `orange` · 완료 `purple` · 보류 `gray`. 화면마다 바꾸지 않는다.
- 보기만 하면 `StatusTag`, 눌러서 바꾸면 `StatusChip`을 `Menu`의 `trigger`로.
- `InfoTag`는 누를 수 없다. `tone`은 뜻이 있을 때만(`info` · `warning` · `danger`).
- 아이콘 위에 얹는 수는 `IconButton`의 `badge`로. `NotificationBadge`는 999를 넘으면 "999+"가 된다.
- 색(`Dot` · `ColorBar` · `StatusTag`)만으로 알리지 않는다. 옆에 글이 함께 있어야 한다.

## 함께 지키는 화면 규칙

A11Y-02 — `../ui-rules.md`
