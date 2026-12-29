# Breadcrumb

> 어디에 있는지.
> 가져오는 이름: `Breadcrumb`. 속성의 뜻과 기본값은 `dist/breadcrumb.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 상위 경로 | `Breadcrumb` |
| 서비스의 큰 갈래 | `AppShell`의 `menu`(`app-shell.md`) |

## 쓰는 법

```tsx
<Page title="컴포넌트 옮기기" breadcrumb={<Breadcrumb items={[{ label: '전체 프로젝트', href: '/projects' }, { label: '디자인 시스템', color: 'blue', href: '/p/1' }]} />}>…</Page>
```

## 규칙

- 상위 경로만 넣는다. 지금 화면 자신은 넣지 않는다 — 제목이 말한다.
- 화면 제목 위의 경로는 `Page`의 `breadcrumb`, 패널에서는 `Panel`의 `header`에. 넘치면 가운데를 …으로 스스로 줄인다.

## 함께 지키는 화면 규칙

A11Y-01 — `../ui-rules.md`
