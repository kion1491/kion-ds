# Dialog

> 만들기 · 고치기를 한 가지 끝내는 창. 단계도 둘 수 있다.
> 가져오는 이름: `Dialog` · `DialogClose`. 속성의 뜻과 기본값은 `dist/dialog.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 만들기 · 고치기를 한 가지 끝낸다 | `Dialog` |
| 여러 단계를 거쳐 한 가지를 끝낸다 | `Dialog`에 `step` · `onBack` |
| 하려는 일을 한 번 더 묻는다 | `AlertDialog`(`alert-dialog.md`) |
| 목록을 보며 상세를 함께 본다 | `Panel`(`panel.md`) |
| 화면 전체를 쓰는 일 | 창이 아니라 페이지 |

## 쓰는 법

```tsx
<Dialog title="새 폴더 만들기" size="s" trigger={<Button>새 폴더</Button>}
  footer={<><DialogClose>취소</DialogClose><Button onClick={create}>만들기</Button></>}>
  <TextField label="폴더 이름" />
</Dialog>

<Dialog title={step === 1 ? '사람 고르기' : '권한 정하기'} step={`${step}/2`} onBack={step === 2 ? () => setStep(1) : undefined}
  footerAlign="between" footer={step === 1 ? <><DialogClose>취소</DialogClose><Button onClick={() => setStep(2)}>다음</Button></> : <>…</>}>…</Dialog>

<Dialog open={open} onOpenChange={(next, details) => {
  if (!next && dirty) { details.cancel(); setAsking(true); return; }
  setOpen(next);
}} …>…</Dialog>
<AlertDialog open={asking} onOpenChange={setAsking} title="쓰던 내용을 두고 나갈까요?" confirmLabel="나가기" danger onConfirm={close} />
```

## 규칙

- 뒤 화면을 막지 않는다. 바깥을 눌러도 닫히지 않고 ×, Esc, 버튼으로 닫힌다. 포커스와 스크롤 선은 창이 알아서 한다.
- `footer`에는 버튼만 넣는다. `ButtonGroup`으로 감싸거나 크기를 적지 않는다.
- 창 위에 `Dialog`를 겹치지 않는다. 겹칠 수 있는 것은 `AlertDialog` 하나.
- 단계가 있으면 `step`과 `onBack`, 끝내는 버튼은 `footerAlign="between"` — 이전이 왼쪽, 다음이 오른쪽. 단계가 바뀌어도 `size`를 바꾸지 않고 가장 큰 단계에 맞춘다.
- 고치던 것이 있으면 닫기 전에 묻는다(위 셋째 예).
- 버튼이 아닌 아래 자리는 `bottom`, 탭은 `top`.
- 휴대폰에서 작은 창(`xs` · `s`)은 아래에서 올라온 시트, 큰 창(`m`부터)은 화면 전체가 된다 — 스스로 바뀐다.

## 함께 지키는 화면 규칙

DLG-01 · DLG-02 · DLG-03 · FRM-09 — `../ui-rules.md`
