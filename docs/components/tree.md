# Tree

> 층이 있는 목록 — 조직도 · 폴더. 화살표 키로 펼치고 접는다.
> 가져오는 이름: `Tree`. 속성의 뜻과 기본값은 `dist/tree.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 층이 있다(조직도 · 폴더) | `Tree` |
| 표 안의 층(하위 업무) | `Table`의 `childRows` |
| 층이 없는 메뉴 | `List` |

## 쓰는 법

```tsx
<Tree label="조직도" nodes={org} selected={id} onSelect={setId} defaultExpanded={['d1']} menu={(node) => <MenuItem>이름 바꾸기</MenuItem>} />
<Tree label="초대할 사람" nodes={org} checked={ids} onCheckedChange={setIds} />
```

## 규칙

- 하나를 고르면 `selected` · `onSelect`, 여럿이면 `checked` · `onCheckedChange` — `checked`에는 아래가 없는 것들의 id만 담긴다.
- `children`이 있으면(비어도) 펼칠 수 있다. 펼쳤는데 비었을 때 보일 글은 `emptyText`.
- 고를 수 없는 것은 `disabled`와 함께 까닭을 `message`에 적는다("이미 참여 중").
- 줄마다 하는 일은 `menu`로 — `MenuItem`들을 돌려준다.

## 함께 지키는 화면 규칙

A11Y-02 — `../ui-rules.md`
