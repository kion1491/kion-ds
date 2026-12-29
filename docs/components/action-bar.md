# Action Bar

> 여럿을 골랐을 때 아래에 뜨는 막대.
> 가져오는 이름: `ActionBar`. 속성의 뜻과 기본값은 `dist/action-bar.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 여럿을 골랐을 때 할 일 | `ActionBar` — `Table` · `List` 바로 다음에 |
| 표 위의 검색과 거르기 | `Toolbar`(`toolbar.md`) |

## 쓰는 법

```tsx
<Table … selected={ids} onSelectedChange={setIds} />
<ActionBar count={ids.length} onClear={() => setIds([])}>
  <Button variant="ghost">담당자 변경</Button><Button variant="ghost">삭제</Button>
</ActionBar>
```

## 규칙

- `Table` · `List` 바로 다음에 두면 그 아래 끝 가운데에 스스로 뜬다. `count`가 0이면 숨는다. 놓은 자리에 그대로 두려면 `inline`.
- 안의 버튼은 모두 `Button variant="ghost"`. 삭제도 같다 — 누르면 `AlertDialog`로 묻는다.

## 함께 지키는 화면 규칙

DST-01 — `../ui-rules.md`
