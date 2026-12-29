# User Profile

> 사진 · 이름 · 소속과, 날짜 · 작성자를 잇는 보조 줄.
> 가져오는 이름: `UserProfile` · `Meta`. 속성의 뜻과 기본값은 `dist/user-profile.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 사진 + 이름 + 직책 · 소속 | `UserProfile` |
| 날짜 · 작성자를 한 줄로 | `Meta` |
| 사진만 | `Avatar`(`avatar.md`) |

## 쓰는 법

```tsx
<UserProfile name="김하늘" title="팀장" sub="디자인팀" />
<Meta>{['2026-12-29', '김하늘', '조회 12']}</Meta>
```

## 규칙

- `size`: `xs` 표, `s` 목록, `m` 카드, `l` 글 작성자, `xl` 프로필 창.
- `Meta`에는 짧은 정보를 배열로 준다. 가는 세로선으로 이어진다. 선이나 점을 직접 넣지 않는다.

## 함께 지키는 화면 규칙

TXT-02 · A11Y-04 — `../ui-rules.md`
