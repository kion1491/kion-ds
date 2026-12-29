# Toggle

> 누르는 순간 반영되는 켜고 끄기.
> 가져오는 이름: `Toggle`. 속성의 뜻과 기본값은 `dist/toggle.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 켜면 바로 반영된다(알림 · 공개) | `Toggle` |
| 저장을 눌러야 반영된다 | `Checkbox`(`checkbox.md`) |
| 즐겨찾기 · 북마크 | `IconToggle`(`icon-button.md`) |

## 쓰는 법

```tsx
<ListItem title="메일 알림" supporting="새 댓글이 달리면 알려 준다" toggle={<Toggle label="메일 알림" checked={on} onCheckedChange={setOn} />} />
```

## 규칙

- 누르는 순간 반영되는 것에만. 반영하지 못했으면 되돌리고 `toast`로 알린다.
- 설정 줄에서는 `ListItem`의 `toggle` 자리에 넣는다 — 줄 어디를 눌러도 켜고 꺼진다.
- `label`은 화면 낭독기만 읽는다. 보이는 글은 줄의 `title`이다.

## 함께 지키는 화면 규칙

FRM-09 · A11Y-02 — `../ui-rules.md`
