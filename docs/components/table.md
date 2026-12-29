# Table

> 여러 항목을 같은 칸으로 견준다.
> 가져오는 이름: `Table`. 속성의 뜻과 기본값은 `dist/table.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 여러 항목을 같은 칸으로 견준다 | `Table` |
| 항목마다 볼 것이 하나둘 | `List`(`list.md`) |
| 여러 일의 기간 | `GanttChart`(`gantt-chart.md`) |

## 쓰는 법

```tsx
<Table label="업무" rows={tasks} rowKey={(t) => t.id} onRowClick={open} selected={ids} onSelectedChange={setIds}
  sort={sort} onSortChange={setSort}
  columns={[
    { key: 'name', header: '업무명', sticky: true, sortable: true, width: 280 },
    { key: 'status', header: '상태', width: 100, align: 'center', cell: (t) => <StatusTag color="green">{t.status}</StatusTag> },
    { key: 'cost', header: '비용', align: 'right', cell: (t) => won(t.cost) },
  ]} />
```

## 규칙

- 글은 왼쪽, 상태 · 날짜 · 사진은 가운데, 금액과 수는 오른쪽.
- `width`는 px 숫자다. 이름 열은 비워 남은 폭을 채우고, 상태 110 · 사람 140 · 날짜 140 · 금액 140 · 수 80을 기준으로 한다.
- `sort`는 머리의 화살표만 바꾼다. 줄의 차례는 화면이 바꿔서 넘긴다.
- 자리가 480보다 좁으면 줄마다 쌓은 목록이 된다. 첫 열이 제목이다. 열끼리 견주는 것이 중요하면 `narrow="scroll"`.
- 묶음은 `rows` 대신 `groups`, 하위 줄은 `childRows`.
- 여럿을 고르면 `ActionBar`를 함께 띄운다.
- 높이를 주면(`className="md:min-h-0 md:flex-1"` · `max-h-…`) 머리가 붙은 채 안에서 스크롤된다. 화면 전체를 쓰는 목록은 `Page fill`과 함께.
- 줄이 없을 때는 `empty`에 `EmptyState`. 값이 없는 칸은 `—`.
- Next.js에서는 `rowKey` · `cell`이 함수라 `'use client'` 파일에서 쓴다.
- 설명 · 견주는 글처럼 자르면 안 되는 열에는 `wrap: true` — 줄을 바꾸고 그 줄이 높아진다. 나머지 열은 한 줄로 두고 잘린다.

## 함께 지키는 화면 규칙

FBK-02 · FBK-03 · FBK-04 · FBK-05 · TXT-02 · TXT-03 — `../ui-rules.md`
