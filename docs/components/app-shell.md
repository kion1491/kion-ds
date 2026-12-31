# App Shell

> 헤더 · 왼쪽 메뉴 · 본문 자리. 좁은 화면에서는 메뉴가 서랍이 된다.
> 가져오는 이름: `AppShell`. 속성의 뜻과 기본값은 `dist/layout.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 앱의 헤더 · 왼쪽 메뉴 | `AppShell` |
| 화면 하나 | `Page`(`page.md`) — `AppShell` 안에 하나 |
| 로그인처럼 틀이 없는 화면 | `CenterPage`(`center-page.md`) |

## 쓰는 법

```tsx
<AppShell brand={<a href="/">서비스 이름</a>} menu={[{ label: '업무', href: '/tasks', current: true }, { label: '일정', href: '/calendar' }]}
  header={<><SearchField label="전체 검색" /><IconButton label="알림" variant="ghost" badge={3}><Bell /></IconButton></>}
  nav={<List label="메뉴" padding="inset"><ListItem title="받은 업무" href="/tasks" current /></List>}>
  <Page title="받은 업무">…</Page>
</AppShell>
```

## 규칙

- 앱에 한 번, 가장 바깥에 둔다. 헤더 · 왼쪽 메뉴를 직접 짜지 않는다.
- 서비스의 큰 갈래(2~6개)는 `menu`, 그 갈래 안의 메뉴는 `nav`. 좁은 화면에서는 둘 다 서랍으로 들어간다 — 스스로 바뀐다.
- 넓은 모니터에서 끝없이 넓어지면 안 되는 읽는 화면은 `width="max"`(1840에서 멈추고 가운데). 표 · 달력처럼 넓을수록 좋은 화면은 기본 그대로.
- `nav`에는 지금 화면의 줄에 `current`를 준다. 검색이나 본문의 링크로 들어와 그 줄이 메뉴 밖에 있으면 스스로 그 자리까지 스크롤한다 — 직접 짜지 않는다. 메뉴를 `Accordion`으로 접게 했으면 지금 화면이 든 묶음은 펼친다.
- 왼쪽 메뉴에 긴 이름(프로젝트 · 폴더)이 오면 `navResizable`. 메뉴가 짧고 정해져 있으면 켜지 않는다.

## 함께 지키는 화면 규칙

RSP-03 — `../ui-rules.md`
