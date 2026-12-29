# Split Button · Floating Button · Action Bar

> 버튼의 다른 모양 셋 — 나뉜 버튼, 떠 있는 버튼, 여럿을 골랐을 때 뜨는 막대.
> 가져오는 이름: `SplitButton` · `FloatingButton` · `ActionBar`. 속성의 뜻과 기본값은 `dist/split-button.d.ts` · `dist/floating-button.d.ts` · `dist/action-bar.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 자주 하는 행동 하나와 같은 종류의 다른 행동 | `SplitButton` |
| 내용 위에 떠 있다(맨 위로 · 채팅 · 새 글) | `FloatingButton` |
| 여럿을 골랐을 때 할 일 | `ActionBar` — `Table` · `List` 바로 다음에 |

## 쓰는 법

```tsx
<SplitButton menuLabel="다른 추가 동작" menu={<><MenuItem>여러 업무 추가</MenuItem><MenuItem>엑셀로 추가</MenuItem></>}><Plus />업무 추가</SplitButton>
<FloatingButton label="새 글 3개" icon={<Bell />} extended strong />
<Table … selected={ids} onSelectedChange={setIds} />
<ActionBar count={ids.length} onClear={() => setIds([])}>
  <Button variant="ghost">담당자 변경</Button><Button variant="ghost">삭제</Button>
</ActionBar>
```

## 규칙

- `SplitButton`의 주 버튼은 가장 자주 하는 행동, 꺾쇠가 여는 줄은 **같은 종류의** 다른 행동(`MenuItem`)이다. 종류가 다른 행동은 `Menu`로 따로 둔다.
- `menuLabel`은 꺾쇠의 이름이다("다른 추가 동작"). `variant`는 `primary` · `secondary`뿐.
- `FloatingButton`을 놓는 자리는 화면이 `className`으로 정한다 — 뜨는 영역 안에서 `absolute`, 끝에서 `space-layout-fab`만큼.
- `FloatingButton`의 `label`은 이름이다. `extended`면 글로도 보인다. 닫기 ×가 있어야 하는 것은 이 버튼이 아니다.
- `ActionBar`는 `Table` · `List` 바로 다음에 두면 그 아래 끝 가운데에 스스로 뜬다. `count`가 0이면 숨는다. 놓은 자리에 그대로 두려면 `inline`.
- `ActionBar` 안의 버튼은 모두 `Button variant="ghost"`. 삭제도 같다 — 누르면 `AlertDialog`로 묻는다.

## 함께 지키는 화면 규칙

DST-01 — `../ui-rules.md`
