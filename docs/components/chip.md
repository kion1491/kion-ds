# Chip

> 보이는 조건을 눌러 고르는 줄과, 고른 조건 · 사람을 보이고 빼는 조각.
> 가져오는 이름: `ChipGroup` · `Chip` · `InputChip` · `AvatarChip`. 속성의 뜻과 기본값은 `dist/chip.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 목록을 조건으로 거른다(2~6개가 늘 보인다) | `ChipGroup` + `Chip` |
| 고른 사람 · 조건을 보이고 뺀다 | `AvatarChip` · `InputChip` |
| 눌러서 목록이 열린다 | Chip이 아니라 `Dropdown` · `Menu` |

## 쓰는 법

```tsx
<ChipGroup label="상태" value={status} onValueChange={setStatus}>
  <Chip value="all">전체</Chip><Chip value="doing" count={4}>진행</Chip><Chip value="done">완료</Chip>
</ChipGroup>
<InputChip label="담당자" value="김하늘" onRemove={() => clear('owner')} />
{people.map((p) => <AvatarChip key={p} name={p} onRemove={() => remove(p)} />)}
```

## 규칙

- `ChipGroup`은 하나를 고른다. 여럿을 고르면 `multiple`. `label`은 화면 낭독기만 읽는다.
- 하나를 고르는 묶음에는 "전체"를 첫 칩으로 두고 기본값으로 준다.
- `InputChip` · `AvatarChip`은 ×로 뺀다(`onRemove` 필수). 포커스해서 Backspace · Delete로도 빠진다.
- `InputChip`을 눌러 값을 바꾸게 하려면 `onClick`으로 `Popover` · `Menu`를 연다.

## 함께 지키는 화면 규칙

FBK-04 — `../ui-rules.md`
