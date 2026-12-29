# Form

> 필드를 쌓고, 끝내는 버튼을 붙인다.
> 가져오는 이름: `Form` · `FormRow` · `SaveBar`. 속성의 뜻과 기본값은 `dist/layout.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 필드를 쌓는다 | `Form` |
| 필드 둘을 나란히 | `FormRow` |
| 한 화면보다 긴 양식의 저장 버튼 | `Form saveBar` · 양식이 아닌 화면이면 `SaveBar` |
| 창 안의 끝내는 버튼 | `Dialog`의 `footer`(`dialog.md`) |

## 쓰는 법

```tsx
<Page title="프로젝트 설정" width="post">
  <Form onSubmit={save} saveBar={dirty ? '저장하지 않은 것이 있습니다' : true} footer={<><Button variant="secondary" onClick={reset}>되돌리기</Button><Button type="submit">저장</Button></>}>
    <TextField label="프로젝트 이름" error={error} />
    <FormRow><Dropdown label="관리자" options={people} /><DateField label="시작일" /></FormRow>
  </Form>
</Page>
```

## 규칙

- 폭은 `Form`이 아니라 `Page width="post"`나 `Dialog`가 정한다. 필드 사이 간격을 직접 주지 않는다.
- `footer`는 취소 → 저장 순서. 없애는 버튼은 여기 두지 않고 폼 아래 다른 `Section`에.
- 한 화면에 다 보이면 `footer`만, 스크롤해야 저장 버튼이 보이면 `saveBar` — 화면 아래에 붙어 늘 보인다.
- `saveBar`에 글을 주면 지금 상태가 버튼 왼쪽에 보인다. 저장을 막아 두었다면 왜 막혔는지를 꼭 적는다("빠진 곳 2곳").
- 긴 양식은 `Section`으로 나누고 옆에 `AnchorNav`(`anchor-nav.md`)를 둔다.

## 함께 지키는 화면 규칙

BTN-02 · FRM-03 · FRM-05 · FRM-06 · FRM-09 · DST-05 — `../ui-rules.md`
