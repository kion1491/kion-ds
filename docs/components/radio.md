# Radio

> 둘에서 넷 가운데 하나.
> 가져오는 이름: `RadioGroup` · `Radio`. 속성의 뜻과 기본값은 `dist/radio.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 2~4개 가운데 하나 | `RadioGroup` + `Radio` |
| 보는 방식 | `SegmentedControl`(`segmented-control.md`) |
| 목록 거르기 | `ChipGroup`(`chip.md`) |
| 5개부터 | `Dropdown`(`dropdown.md`) |

## 쓰는 법

```tsx
<RadioGroup label="공개 범위" value={scope} onValueChange={setScope}><Radio value="team">팀만</Radio><Radio value="all">모두</Radio></RadioGroup>
```

## 규칙

- 둘에서 넷. 다섯부터는 `Dropdown`.
- 늘 하나가 골라져 있게 기본값을 준다. 고르지 않아도 되면 "정하지 않음"을 한 줄로 둔다.
- `label`은 화면에 보인다.

## 함께 지키는 화면 규칙

FRM-02 — `../ui-rules.md`
