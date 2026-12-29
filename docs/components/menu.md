# Menu

> 누르면 바로 하는 일의 목록.
> 가져오는 이름: `Menu` · `MenuItem` · `MenuSection` · `MenuDivider` · `MenuCheckItem` · `MenuRadioGroup` · `MenuRadioItem` · `MenuSub`. 속성의 뜻과 기본값은 `dist/menu.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 여러 행동을 접어 둔다 | `Menu` |
| 값을 골라 필드에 남긴다 | `Dropdown`(`dropdown.md`) |
| 연 자리 옆에서 짧게 고친다 | `Popover`(`popover.md`) |

## 쓰는 법

```tsx
<Menu trigger={<IconButton label="더보기" variant="ghost"><Ellipsis /></IconButton>}>
  <MenuItem icon={<Pencil />}>이름 바꾸기</MenuItem>
  <MenuSub label="옮기기" icon={<FileText />}><MenuItem>디자인 시스템</MenuItem></MenuSub>
  <MenuDivider />
  <MenuItem icon={<Trash2 />} danger onClick={() => setAsking(true)}>삭제</MenuItem>
</Menu>
<Menu trigger={<Button variant="secondary">보일 열</Button>}>
  <MenuSection label="열"><MenuCheckItem checked={on} onCheckedChange={setOn}>담당자</MenuCheckItem></MenuSection>
</Menu>
```

## 규칙

- `Menu`는 누르면 바로 하는 일이다. 값을 고르는 것은 `Dropdown`.
- 없애는 줄은 맨 아래, 선(`MenuDivider`) 다음에 `danger`로. 누르면 `AlertDialog`로 묻는다.
- 켜고 끄는 줄은 `MenuCheckItem`(눌러도 닫히지 않는다), 하나를 고르는 줄은 `MenuRadioGroup` + `MenuRadioItem`.
- 줄이 많으면 `MenuSection`으로 묶고, 한 단계 아래는 `MenuSub`.
- `trigger`에는 `Button` · `IconButton` · `StatusChip` · `RowAction`처럼 버튼인 것 하나를 넣는다.

## 함께 지키는 화면 규칙

DST-01 — `../ui-rules.md`
