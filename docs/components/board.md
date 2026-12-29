# Board

> 단계마다 열을 두고 카드를 끌어 옮긴다.
> 가져오는 이름: `Board`. 속성의 뜻과 기본값은 `dist/board.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 단계마다 열을 두고 카드를 옮긴다(칸반) | `Board` |
| 견줄 값이 많다 | `Table`(`table.md`) |
| 한 줄로 순서만 바꾼다 | `List onMove`(`list.md`) |
| 날짜가 중요하다 | `Calendar` · `GanttChart` |

## 쓰는 법

```tsx
<Board label="업무" columns={[{ id: 'todo', title: '요청', color: 'sky' }, { id: 'doing', title: '진행', color: 'green' }]}
  items={tasks} itemKey={(t) => t.id} itemColumn={(t) => t.status}
  card={(t) => ({ title: t.name, onClick: () => open(t.id), children: <Meta>{[t.owner, t.due]}</Meta> })}
  onMove={(id, column, index) => setTasks((list) => place(list, id, column, index))}
  menu={(t) => <MenuItem icon={<Trash2 />} danger onClick={() => ask(t.id)}>삭제</MenuItem>} />
```

## 규칙

- 끌기, 터치에서 길게 눌러 끌기, 카드마다의 "옮기기" 메뉴가 함께 들어 있다. 끄는 라이브러리를 더하지 않는다.
- `onMove`의 `index`는 옮길 카드를 뺀 열 안에서의 새 자리다. 차례를 바꾸고 저장하는 일은 화면이 한다. 저장하지 못하면 되돌리고 `toast`로 알린다.
- 열 색은 상태 색을 따른다(`status.md`). 열은 3~6개.
- 좁은 화면에서는 열을 옆으로 민다 — 스스로 바뀐다.
- 빈 열도 남긴다. 보일 글은 `emptyText`.

## 함께 지키는 화면 규칙

RSP-02 · FRM-09 · A11Y-02 — `../ui-rules.md`
