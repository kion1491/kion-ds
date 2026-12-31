# Message Field

> Enter로 보내는 글 — 댓글 · 채팅.
> 가져오는 이름: `MessageField`. 속성의 뜻과 기본값은 `dist/message-field.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| Enter로 보내는 글(댓글 · 채팅) | `MessageField` |
| 저장 버튼을 눌러 저장하는 글 | `TextArea`(`text-area.md`) |
| 주고받은 글 | `MessageList` · `Message`(`message.md`) |

## 쓰는 법

```tsx
<MessageField label="댓글" avatar={<Avatar size="s" />} hideSend onSend={(text) => add(text)}
  actions={<IconButton label="파일 첨부" variant="ghost"><Paperclip /></IconButton>} />
```

## 규칙

- Enter로 보내고 Shift+Enter로 줄을 바꾼다. 보낸 뒤 스스로 비운다.
- 댓글은 `avatar`와 `hideSend` — 사진은 위의 댓글과 같은 크기로 두어 글이 한 줄에 맞게. 채팅은 보내기 버튼을 그대로 둔다. `actions`의 `IconButton`에는 크기를 적지 않는다.
- 채팅 화면에서는 `Page`의 `bottom`, 상세 패널에서는 `Panel`의 `bottom`에 둔다.

## 함께 지키는 화면 규칙

FRM-05 — `../ui-rules.md`
