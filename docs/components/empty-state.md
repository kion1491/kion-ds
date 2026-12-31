# Empty State

> 비었거나 불러오지 못했을 때.
> 가져오는 이름: `EmptyState`. 속성의 뜻과 기본값은 `dist/empty-state.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 비었다 · 찾은 것이 없다 | `EmptyState` |
| 불러오지 못했다 | `EmptyState` + "다시 시도" 버튼 |
| 불러오는 중 | `Skeleton` · `Spinner`(`loading.md`) |

## 쓰는 법

```tsx
<EmptyState icon={<Inbox />} title="받은 업무가 없습니다" actions={<Button variant="secondary">업무 추가</Button>}>누군가 업무를 맡기면 여기에 보입니다.</EmptyState>
```

## 규칙

- 글은 왜 비었는지, `actions`는 다음에 할 행동 — 보조 버튼 하나둘. 할 일이 없으면 비운다.
- `size`: `s` 목록 안 한 줄, `m`(기본) 위젯 · 패널, `l` 화면 전체.
- `Page` 바로 안에 두면 남은 높이의 가운데에 놓인다. 위아래 여백을 따로 주지 않는다.
- 찾은 것이 없으면 조건을 푸는 버튼, 처음부터 비었으면 만드는 버튼.
- 불러오지 못했을 때도 그 자리에 둔다 — 무엇을 못 불러왔는지와 "다시 시도" 버튼.

## 함께 지키는 화면 규칙

FBK-03 · FBK-04 — `../ui-rules.md`
