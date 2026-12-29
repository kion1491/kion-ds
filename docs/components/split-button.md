# Split Button

> 자주 하는 행동 하나와 같은 종류의 다른 행동.
> 가져오는 이름: `SplitButton`. 속성의 뜻과 기본값은 `dist/split-button.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 자주 하는 행동 하나와 같은 종류의 다른 행동 | `SplitButton` |
| 종류가 다른 행동들 | `Menu`(`menu.md`) |

## 쓰는 법

```tsx
<SplitButton menuLabel="다른 추가 동작" menu={<><MenuItem>여러 업무 추가</MenuItem><MenuItem>엑셀로 추가</MenuItem></>}><Plus />업무 추가</SplitButton>
```

## 규칙

- 주 버튼은 가장 자주 하는 행동, 꺾쇠가 여는 줄은 **같은 종류의** 다른 행동(`MenuItem`)이다.
- `menuLabel`은 꺾쇠의 이름이다("다른 추가 동작"). `variant`는 `primary` · `secondary`뿐.

## 함께 지키는 화면 규칙

BTN-01 — `../ui-rules.md`
