# Color Picker

> 정해진 색 가운데 하나를 고른다.
> 가져오는 이름: `ColorPicker`. 속성의 뜻과 기본값은 `dist/color-picker.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 정해진 색 가운데 하나(프로젝트 색 · 일정 색) | `ColorPicker` |
| 상태를 고른다 | `StatusChip`을 `Menu`로(`status.md`) |

## 쓰는 법

```tsx
<ColorPicker label="프로젝트 색" value={color} onValueChange={setColor} />
```

## 규칙

- 정해진 12색에서 고른다. 색을 지어내지 않는다. 일부만 쓰려면 `colors`.
- 고른 값은 컴포넌트의 `color` 속성에 그대로 넘긴다(`Avatar`의 `project` · `ColorBar` · `Calendar` 일정).

## 함께 지키는 화면 규칙

A11Y-02 — `../ui-rules.md`
