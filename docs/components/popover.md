# Popover

> 연 자리 옆에서 값을 고르거나 짧게 고친다.
> 가져오는 이름: `Popover` · `PopoverClose` · `EmojiCell` · `AppTile`. 속성의 뜻과 기본값은 `dist/popover.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 연 자리 옆에서 고르거나 짧게 고친다(필드 둘까지) | `Popover` |
| 필드가 셋 이상 | `Dialog`(`dialog.md`) |
| 누르면 바로 하는 일의 목록 | `Menu`(`menu.md`) |

## 쓰는 법

```tsx
<Popover title="이름 바꾸기" closable trigger={<Button variant="secondary">이름 바꾸기</Button>}
  footer={<><PopoverClose render={<Button variant="secondary">취소</Button>} /><Button onClick={save}>저장</Button></>}>
  <TextField label="폴더 이름" value={name} onChange={(e) => setName(e.target.value)} />
</Popover>
```

## 규칙

- `Popover`에 필드가 셋 이상이면 `Dialog`로 옮긴다.
- `title`은 꼭 적는다. 머리를 두지 않으려면 `hideTitle` — 이름은 화면 낭독기에 남는다.
- `footer`의 버튼은 폭을 나눠 채운다. 크기를 적지 않는다. 닫기만 하는 버튼은 `PopoverClose`.
- `EmojiCell` · `AppTile`은 `Popover` 안 격자에 놓는 칸이다.
