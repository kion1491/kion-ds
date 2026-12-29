# Floating Button

> 내용 위에 떠 있는 버튼 — 맨 위로 · 채팅 · 새 글.
> 가져오는 이름: `FloatingButton`. 속성의 뜻과 기본값은 `dist/floating-button.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 내용 위에 떠 있다(맨 위로 · 채팅 · 새 글) | `FloatingButton` |
| 화면의 주요 행동 | `Page`의 `actions`(`page.md`) |

## 쓰는 법

```tsx
<FloatingButton fixed label="문의하기" icon={<MessageCircle />} onClick={openChat} />
<FloatingButton label="새 글 3개" icon={<Bell />} extended strong />
```

## 규칙

- 화면 오른쪽 아래에 띄우려면 `fixed`. `Page`가 본문 끝에 그만큼 자리를 비워 마지막 줄을 가리지 않는다.
- 다른 자리면 화면이 `className`으로 정한다 — 뜨는 영역 안에서 `absolute`, 끝에서 `space-layout-fab`만큼.
- `label`은 이름이다. `extended`면 글로도 보인다. 화면에 하나만 둔다.

## 함께 지키는 화면 규칙

BTN-01 — `../ui-rules.md`
