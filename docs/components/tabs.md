# Tabs

> 한 자리에서 다른 내용으로 옮겨 간다.
> 가져오는 이름: `Tabs` · `TabList` · `Tab` · `TabPanel`. 속성의 뜻과 기본값은 `dist/tabs.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 한 자리에서 다른 내용으로 | `Tabs` · `TabList` · `Tab` · `TabPanel` |
| 같은 내용을 보는 방식 | `SegmentedControl`(`segmented-control.md`) |
| 서비스의 큰 갈래 | `AppShell`의 `menu`(`app-shell.md`) |

## 쓰는 법

```tsx
<Page title="디자인 시스템" tabs={<Tabs value={tab} onValueChange={setTab}><TabList label="프로젝트"><Tab value="task" count={12}>업무</Tab><Tab value="file">파일</Tab></TabList></Tabs>}>
  …
</Page>
<Tabs defaultValue="a" size="m" fill><TabList label="정보"><Tab value="a">정보</Tab><Tab value="b">활동</Tab></TabList><TabPanel value="a">…</TabPanel><TabPanel value="b">…</TabPanel></Tabs>
```

## 규칙

- `size`: `l`(기본) 화면, `m` 창 · 패널 안.
- 화면 제목 아래의 탭은 `Page`의 `tabs` 자리에 넣는다.
- 탭을 쓸 수 없게(`disabled`) 두지 않는다. 볼 수 없는 탭은 넣지 않는다.
- 탭이 넘치면 스스로 옆으로 민다. 탭 이름은 한두 낱말로.
- `TabList`의 `label`은 무엇의 탭인지 — 화면 낭독기만 읽는다.

## 함께 지키는 화면 규칙

A11Y-01 — `../ui-rules.md`
