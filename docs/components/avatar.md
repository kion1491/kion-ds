# Avatar

> 사람과 프로젝트의 그림.
> 가져오는 이름: `Avatar` · `AvatarGroup`. 속성의 뜻과 기본값은 `dist/avatar.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 사람 · 프로젝트의 그림 | `Avatar` |
| 여러 사람을 겹쳐 보인다 | `AvatarGroup` |
| 사진 + 이름 + 직책 · 소속 | `UserProfile`(`user-profile.md`) |

## 쓰는 법

```tsx
<Avatar name="김하늘" presence="online" />
<Avatar project="blue" name="디자인 시스템" />
<AvatarGroup people={members} />
```

## 규칙

- 옆에 이름 글이 보이면 `name`을 비운다 — 같은 이름을 두 번 읽지 않게.
- 사진이 없거나 못 불러오면 사람 그림이 된다. 머리글자를 직접 그리지 않는다.
- `AvatarGroup`은 넷까지 겹쳐 보이고, 다섯부터는 셋과 나머지의 수(+2)를 보인다. 모두의 이름은 한 번에 읽힌다.
- 프로젝트는 `project`에 색을 준다. 접속 상태는 `presence` — 색만으로 알리지 않게 이름에 함께 읽힌다.

## 함께 지키는 화면 규칙

A11Y-02 · A11Y-04 — `../ui-rules.md`
