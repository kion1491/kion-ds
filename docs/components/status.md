# Status

> 상태와 우선순위, 색으로 구별하는 점과 띠.
> 가져오는 이름: `StatusTag` · `StatusChip` · `Priority` · `Dot` · `ColorBar`. 속성의 뜻과 기본값은 `dist/status-indicator.d.ts` · `dist/tag.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 상태를 보인다 | `StatusTag` |
| 상태를 눌러 바꾼다 | `StatusChip`을 `Menu`의 `trigger`로 |
| 우선순위 | `Priority` |
| 색으로 구별하는 점 · 띠 | `Dot` · `ColorBar` |

## 쓰는 법

```tsx
<StatusTag color="green">진행</StatusTag>
<Menu trigger={<StatusChip color="green">진행</StatusChip>}>…</Menu>
<ListItem title="홈페이지 개편" leading={<ColorBar color="mint" />} count={4} />
```

## 규칙

- 상태 색: 요청 `sky` · 진행 `green` · 피드백 `orange` · 완료 `purple` · 보류 `gray`. 화면마다 바꾸지 않는다.
- 서비스의 상태 이름이 다르면 뜻이 가장 가까운 색을 고르고, 한 번 정한 짝을 모든 화면에서 지킨다.
- 색(`Dot` · `ColorBar` · `StatusTag`)만으로 알리지 않는다. 옆에 글이 함께 있어야 한다.

## 함께 지키는 화면 규칙

A11Y-02 — `../ui-rules.md`
