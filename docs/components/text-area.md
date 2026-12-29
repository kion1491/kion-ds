# Text Area

> 저장하는 여러 줄 글. 적는 만큼 늘어난다.
> 가져오는 이름: `TextArea`. 속성의 뜻과 기본값은 `dist/text-field.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 저장하는 여러 줄 글 | `TextArea` |
| Enter로 보내는 글(댓글 · 채팅) | `MessageField`(`message-field.md`) |
| 굵게 · 목록 · 그림을 넣는 글 편집기 | 디자인시스템에 없다 — 어떤 라이브러리를 쓸지 묻는다 |

## 쓰는 법

```tsx
<TextArea label="설명" optional maxLength={200} showCount />
```

## 규칙

- 적는 만큼 늘어난다. 높이를 주지 않는다.
- 글자 수를 제한하면 `maxLength`와 `showCount`를 함께 준다.
- 필드 공통 속성(`label` · `help` · `error` · `optional` · `disabled`)은 `TextField`와 같다.

## 함께 지키는 화면 규칙

FRM-03 · FRM-05 — `../ui-rules.md`
