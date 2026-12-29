# Segmented Control

> 같은 내용을 보는 방식 둘에서 다섯.
> 가져오는 이름: `SegmentedControl`. 속성의 뜻과 기본값은 `dist/segmented-control.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 같은 내용을 보는 방식(목록 · 격자, 일 · 주 · 월) | `SegmentedControl` |
| 다른 내용으로 간다 | `Tabs`(`tabs.md`) |
| 목록을 거른다 | `ChipGroup`(`chip.md`) |

## 쓰는 법

```tsx
<SegmentedControl label="보기" value={view} onValueChange={setView} options={[{ value: 'list', label: '목록', icon: <List /> }, { value: 'grid', label: '격자', icon: <LayoutGrid /> }]} />
```

## 규칙

- 2~5개. 이름은 한두 낱말로.
- 폼의 값을 받을 때는 쓰지 않는다 — `RadioGroup`.
- `Toolbar`의 `end`나 위젯 제목 오른쪽(`Card`의 `control`)에 둔다.

## 함께 지키는 화면 규칙

A11Y-02 — `../ui-rules.md`
