# Text Area · Search · Message

> 글을 적는 다른 필드들 — 여러 줄, 찾기, 줄 안에서 고치기, Enter로 보내기.
> 가져오는 이름: `TextArea` · `SearchField` · `ExpandableSearch` · `InlineTextField` · `MessageField`. 속성의 뜻과 기본값은 `dist/text-field.d.ts` · `dist/message-field.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 저장하는 여러 줄 글 | `TextArea` |
| 찾기 | `SearchField` · 자리가 좁으면 `ExpandableSearch` |
| 표 · 상세 줄 안에서 바로 고친다 | `InlineTextField` |
| Enter로 보내는 글(댓글 · 채팅) | `MessageField` |

## 쓰는 법

```tsx
<TextArea label="설명" optional maxLength={200} showCount />
<Toolbar><SearchField label="업무 검색" /></Toolbar>
<InlineTextField label="업무명" defaultValue="컴포넌트 옮기기" />
<MessageField label="댓글" avatar={<Avatar size="l" />} hideSend onSend={(text) => add(text)}
  actions={<IconButton label="파일 첨부" variant="ghost"><Paperclip /></IconButton>} />
```

## 규칙

- `TextArea`는 적는 만큼 늘어난다. 높이를 주지 않는다.
- `SearchField`의 `label`은 무엇을 찾는지("업무 검색"). `Toolbar` 안에서는 폭을 `Toolbar`가 정한다. Esc는 적은 값만 지운다.
- `InlineTextField`는 평소에 글처럼 보이고, 올리거나 포커스하면 테두리가 보인다. 폼에는 쓰지 않는다.
- `MessageField`는 Enter로 보내고 Shift+Enter로 줄을 바꾼다. 보낸 뒤 스스로 비운다. 저장 버튼을 눌러 저장하는 글은 `TextArea`.
- 댓글은 `avatar`와 `hideSend`, 채팅은 보내기 버튼을 그대로 둔다. `actions`의 `IconButton`에는 크기를 적지 않는다.

## 함께 지키는 화면 규칙

FRM-03 · FRM-05 — `../ui-rules.md`
