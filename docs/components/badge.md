# Badge

> 읽지 않은 수와 개수.
> 가져오는 이름: `NotificationBadge` · `Count`. 속성의 뜻과 기본값은 `dist/badge.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 읽지 않은 수 | `NotificationBadge` · 아이콘 위면 `IconButton`의 `badge` |
| 개수 | `Count` · 제목 옆이면 `Card` · `Tab` · `ListItem`의 `count` |

## 쓰는 법

```tsx
<IconButton label="알림" variant="ghost" badge={3}><Bell /></IconButton>
<NotificationBadge>{12}</NotificationBadge>
```

## 규칙

- 아이콘 위에 얹는 수는 `IconButton`의 `badge`로. 자리를 직접 잡지 않는다.
- `NotificationBadge`는 999를 넘으면 "999+"가 된다. 0이면 두지 않는다.
- 빨간 수는 읽지 않은 것에만. 그냥 개수는 `Count`.

## 함께 지키는 화면 규칙

A11Y-02 — `../ui-rules.md`
