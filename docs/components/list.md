# List

> 항목마다 볼 것이 하나둘일 때.
> 가져오는 이름: `List` · `ListItem` · `DragHandle` · `RowAction` · `LeadingTile`. 속성의 뜻과 기본값은 `dist/list.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 항목마다 볼 것이 하나둘 | `List` + `ListItem` |
| 여러 항목을 같은 칸으로 견준다 | `Table`(`table.md`) |
| 층이 있다 | `Tree`(`tree.md`) |

## 쓰는 법

```tsx
<List label="프로젝트" padding="inset">
  <ListItem title="디자인 시스템" leading={<ColorBar color="blue" />} current href="/p/1" trailing={<IconButton …/>} />
</List>
<ListItem title="메일 알림" toggle={<Toggle label="메일 알림" checked={on} onCheckedChange={setOn} />} />
```

## 규칙

- 줄을 누르는 방식은 `href` · `onClick` · `checkbox` · `toggle` 가운데 하나만.
- `trailing`의 버튼은 줄과 따로 눌린다. 크기를 적지 않는다.
- `padding`: 카드 · 창의 가장자리까지 닿으면 기본, 메뉴처럼 줄이 둥글면 `inset`.
- 지금 보고 있는 줄은 `current`, 읽지 않은 줄은 `strong`, 끝낸 일은 `done`.
- 줄 끝의 더보기는 `action={<Menu trigger={<RowAction />}>…</Menu>}`, 순서를 바꾸는 손잡이는 `handle={<DragHandle />}` — 끄는 동작은 쓰는 라이브러리가 한다.
- 비었으면 `List` 자리에 `EmptyState`를 둔다.

## 함께 지키는 화면 규칙

FBK-03 · FBK-04 · A11Y-01 — `../ui-rules.md`
