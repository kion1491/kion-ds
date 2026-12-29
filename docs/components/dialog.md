# Dialog

> 만들기 · 고치기를 한 가지 끝내는 창과, 하려는 일을 한 번 더 묻는 창.
> 가져오는 이름: `Dialog` · `DialogClose` · `AlertDialog`. 속성의 뜻과 기본값은 `dist/dialog.d.ts` · `dist/sheet.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 만들기 · 고치기를 한 가지 끝낸다 | `Dialog` |
| 하려는 일을 한 번 더 묻는다 | `AlertDialog` |
| 목록을 보며 상세를 함께 본다 | `Panel`(`panel.md`) |
| 화면 전체를 쓰는 일 | 창이 아니라 페이지 |

## 쓰는 법

```tsx
<Dialog title="새 폴더 만들기" size="s" trigger={<Button>새 폴더</Button>}
  footer={<><DialogClose>취소</DialogClose><Button onClick={create}>만들기</Button></>}>
  <TextField label="폴더 이름" />
</Dialog>

<Dialog open={open} onOpenChange={(next, details) => {
  if (!next && dirty) { details.cancel(); setAsking(true); return; }
  setOpen(next);
}} …>
<AlertDialog open={asking} onOpenChange={setAsking} title="쓰던 내용을 두고 나갈까요?" confirmLabel="나가기" danger onConfirm={close} />

<AlertDialog title="업무를 삭제할까요?" description="삭제한 업무는 되돌릴 수 없습니다." confirmLabel="삭제" danger
  trigger={<Button variant="ghost">삭제</Button>} onConfirm={() => remove(id)} />
```

## 규칙

- `Dialog`는 뒤 화면을 막지 않는다. 바깥을 눌러도 닫히지 않고 ×, Esc, 버튼으로 닫힌다. 포커스와 스크롤 선은 창이 알아서 한다.
- `footer`에는 버튼만 넣는다. `ButtonGroup`으로 감싸거나 크기를 적지 않는다.
- 창 위에 `Dialog`를 겹치지 않는다. 겹칠 수 있는 것은 `AlertDialog` 하나.
- 단계가 바뀌어도 `size`를 바꾸지 않는다. 가장 큰 단계에 맞춘다(단계는 `panel.md`).
- 고치던 것이 있으면 닫기 전에 묻는다(위 둘째 예).
- `AlertDialog`의 제목은 무엇을 하려는지 묻는 한 문장, 설명은 결과와 되돌릴 수 있는지.
- 없애거나 떠나는 일은 되살릴 수 있어도 `danger`.
- `onConfirm`이 Promise를 돌려주면 끝날 때까지 버튼을 막고, 성공하면 닫는다. 실패하면 열린 채 남으니 화면이 오류를 알린다.
- `AlertDialog`는 `Dialog` 안이 아니라 옆에 형제로 둔다.
- 휴대폰에서 작은 창(`xs` · `s`)은 아래에서 올라온 시트, 큰 창(`m`부터)은 화면 전체가 된다 — 스스로 바뀐다.

## 함께 지키는 화면 규칙

DLG-01 · DLG-02 · DLG-03 · DST-01 · DST-02 · FRM-09 — `../ui-rules.md`
