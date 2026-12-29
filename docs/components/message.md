# Message

> 채팅의 말풍선과 "입력하고 있습니다".
> 가져오는 이름: `MessageList` · `Message` · `TypingIndicator`. 속성의 뜻과 기본값은 `dist/chat.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 채팅에서 주고받은 글 | `MessageList` + `Message` |
| 상대가 적고 있다 | `TypingIndicator` |
| 글 아래 달린 댓글 | `List` + `ListItem`(`list.md`) |
| 적어서 보내는 자리 | `MessageField`(`message-field.md`) |

## 쓰는 법

```tsx
<Page title="이도윤" bottom={<MessageField label="메시지" onSend={send} />}>
  <MessageList label="이도윤과의 대화">
    <Divider label="12월 29일 화요일" />
    <Message author="이도윤" time="오전 9:12" avatar={<Avatar size="m" />} reactions={[{ emoji: '👍', count: 3, mine: true }]} onReact={react}
      actions={<IconButton label="답글" variant="ghost" size="s"><Reply /></IconButton>}>표 안쪽 간격을 줄여 봤어요</Message>
    <Message author="나" time="오전 9:15" mine status="안 읽음 1" reply={{ author: '이도윤', text: '표 안쪽 간격을 줄여 봤어요' }}>훨씬 낫네요</Message>
    <TypingIndicator name="이도윤" />
  </MessageList>
</Page>
```

## 규칙

- 화면 전체를 쓰는 대화는 `Page`의 `bottom`에 입력창을 둔다. 목록만 스크롤되고 입력창은 아래에 남는다.
- 같은 사람이 이어 쓴 글은 `continued` — 사진과 이름을 다시 보이지 않는다.
- 맨 아래를 보고 있으면 새 글을 따라 내려가고, 위를 읽고 있으면 그대로 둔다 — 스크롤을 직접 다루지 않는다.
- 날이 바뀌는 자리에 `Divider label="…"`. 사진 · 파일은 `attachments`.
- `actions`는 마우스에서는 올렸을 때, 터치에서는 글 아래에 늘 보인다. 둘까지만 두고 나머지는 `Menu`로.
- 보내지 못했으면 `status`에 알리고 다시 보낼 방법을 준다.

## 함께 지키는 화면 규칙

FBK-01 · RSP-02 — `../ui-rules.md`
