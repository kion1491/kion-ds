# Alert Dialog

> 하려는 일을 한 번 더 묻는다. 답할 때까지 막는다.
> 가져오는 이름: `AlertDialog`. 속성의 뜻과 기본값은 `dist/dialog.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 하려는 일을 한 번 더 묻는다(없애기 · 떠나기) | `AlertDialog` |
| 되돌릴 수 있는 가벼운 일 | 묻지 않고 하고, `toast`에 "실행 취소"(`toast.md`) |
| 값을 적는다 | `Dialog`(`dialog.md`) |

## 쓰는 법

```tsx
<AlertDialog title="업무를 삭제할까요?" description="삭제한 업무는 되돌릴 수 없습니다." confirmLabel="삭제" danger
  trigger={<Button variant="ghost">삭제</Button>} onConfirm={() => remove(id)} />
```

## 규칙

- 제목은 무엇을 하려는지 묻는 한 문장, 설명은 결과와 되돌릴 수 있는지.
- 없애거나 떠나는 일은 되살릴 수 있어도 `danger`.
- `onConfirm`이 Promise를 돌려주면 끝날 때까지 버튼을 막고, 성공하면 닫는다. 실패하면 열린 채 남으니 화면이 오류를 알린다.
- `Dialog` 안이 아니라 옆에 형제로 둔다.

## 함께 지키는 화면 규칙

DST-01 · DST-02 · DLG-02 — `../ui-rules.md`
