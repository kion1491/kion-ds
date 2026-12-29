# Panel

> 목록과 함께 보는 오른쪽 상세.
> 가져오는 이름: `Panel`. 속성의 뜻과 기본값은 `dist/panel.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 목록을 보며 상세를 함께 본다 | `Panel` |
| 주소가 따로 있는 상세 | `Page width="post"`(`page.md`) |
| 한 가지를 끝낸다 | `Dialog`(`dialog.md`) |

## 쓰는 법

```tsx
<Panel size="l" title="업무 상세" open={!!task} onOpenChange={(next) => !next && setTask(null)}
  header={<Breadcrumb items={[{ label: '디자인 시스템', color: 'blue', href: '/p/1' }]} />}
  bottom={<MessageField label="댓글" onSend={comment} />}>
  …
</Panel>
```

## 규칙

- `size`: `s`(기본) 알림 · 채팅, `l` 업무 · 글 상세.
- 뒤 화면을 막지 않는다. 목록의 다른 줄을 누르면 내용만 바뀐다 — 지금 연 줄은 `Table`의 `current`로 표시한다.
- 표의 오른쪽 열을 가리면 안 되면 `push` — 넓은 화면에서 본문이 그만큼 좁아진다.
- 댓글처럼 버튼이 아닌 아래 자리는 `bottom`, 탭은 `top`, 뒤로 가기는 `onBack`.
- 휴대폰에서는 화면 전체가 된다 — 스스로 바뀐다.
- 화면 맨 위에 헤더(`AppShell`)가 없으면 `belowHeader={false}`.

## 함께 지키는 화면 규칙

DLG-01 · DLG-03 — `../ui-rules.md`
