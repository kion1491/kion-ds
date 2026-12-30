# List

> 항목마다 볼 것이 하나둘일 때. 끌어서 순서도 바꾼다.
> 가져오는 이름: `List` · `ListItem` · `ListGroup` · `DragHandle` · `RowAction` · `LeadingTile`. 속성의 뜻과 기본값은 `dist/list.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 항목마다 볼 것이 하나둘 | `List` + `ListItem` |
| 날짜 · 갈래로 묶는다 | `ListGroup` |
| 여러 항목을 같은 칸으로 견준다 | `Table`(`table.md`) |
| 이름과 값이 짝이다 | `DescriptionList`(`description-list.md`) |
| 층이 있다 | `Tree`(`tree.md`) |

## 쓰는 법

```tsx
<List label="프로젝트" padding="inset">
  <ListItem title="디자인 시스템" leading={<ColorBar color="blue" />} current href="/p/1" trailing={<IconButton label="고치기" variant="ghost"><Pencil /></IconButton>} />
</List>
<List label="할 일 순서" outlined divided onMove={(id, index) => move(id, index)}>
  {todos.map((t) => <ListItem key={t.id} id={t.id} title={t.title} />)}
</List>
<ListGroup title="12월 29일 화요일" end="-23,400원"><ListItem title="점심" supporting="식비" trailing="-9,000원" /></ListGroup>
```

## 규칙

- 줄을 누르는 방식은 `href` · `onClick` · `checkbox` · `toggle` 가운데 하나만.
- `trailing`의 버튼은 줄과 따로 눌린다. 크기를 적지 않는다.
- `padding`: 카드 · 창의 가장자리까지 닿으면 기본, 메뉴처럼 줄이 둥글면 `inset`, 이미 여백이 있는 `Card` · `Section` 안이면 `none` — 글은 제목과 같은 줄에 맞고, 올렸을 때의 바탕만 양옆으로 8 나간다.
- 지금 보고 있는 줄은 `current`, 읽지 않은 줄은 `strong`, 끝낸 일은 `done`.
- **끌어서 순서를 바꾸려면 `List`에 `onMove`, `ListItem`마다 `id`.** 손잡이 · 화살표 키 · 자리 표시가 함께 붙는다. 끄는 라이브러리를 더하지 않는다. 저장은 화면이 한다.
- 줄 끝의 더보기는 `action={<Menu trigger={<RowAction />}>…</Menu>}`.
- 비었으면 `List` 자리에 `EmptyState`를 둔다.

## 함께 지키는 화면 규칙

FBK-03 · FBK-04 · A11Y-01 — `../ui-rules.md`
