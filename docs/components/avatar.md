# Avatar

> 사람과 프로젝트. 이름은 화면 낭독기가 읽는다.
> 가져오는 이름: `Avatar` · `AvatarGroup` · `UserProfile` · `Meta`. 속성의 뜻과 기본값은 `dist/avatar.d.ts` · `dist/user-profile.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 사람 · 프로젝트의 그림 | `Avatar` · 여럿이면 `AvatarGroup` |
| 사진 + 이름 + 직책 · 소속 | `UserProfile` |
| 날짜 · 작성자를 한 줄로 | `Meta` |

## 쓰는 법

```tsx
<Avatar name="김하늘" presence="online" />
<Avatar project="blue" name="디자인 시스템" />
<AvatarGroup people={members} />
<UserProfile name="김하늘" title="팀장" sub="디자인팀" />
<Meta>{['2026-12-29', '김하늘', '조회 12']}</Meta>
```

## 규칙

- 옆에 이름 글이 보이면 `Avatar`의 `name`을 비운다 — 같은 이름을 두 번 읽지 않게.
- 사진이 없거나 못 불러오면 사람 그림이 된다. 머리글자를 직접 그리지 않는다.
- 프로젝트는 `project`에 색을 준다. 접속 상태는 `presence` — 색만으로 알리지 않게 이름에 함께 읽힌다.
- `UserProfile`의 `size`: `xs` 표, `s` 목록, `m` 카드, `l` 글 작성자, `xl` 프로필 창.
- `Meta`에는 짧은 정보를 배열로 준다. 가는 세로선으로 이어진다.

## 함께 지키는 화면 규칙

A11Y-04 · TXT-02 — `../ui-rules.md`
