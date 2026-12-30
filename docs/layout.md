# 배치 — 화면 틀, 여백, 폭에 따른 변화

> 값은 `tokens.md`의 `space-layout-*` · `size-layout-*`에 있다.

## 화면은 이렇게 짠다

```tsx
<AppShell brand={<Logo />} header={…} nav={<List label="메뉴" padding="inset">…</List>}>
  <Page title="받은 업무" actions={<><Button variant="secondary">내보내기</Button><Button><Plus />업무 추가</Button></>} fill>
    <Toolbar end={<InlineDropdown label="정렬" … />}><SearchField label="업무 검색" /><Dropdown label="담당자" hideLabel … /></Toolbar>
    <Table … className="md:min-h-0 md:flex-1" />
    <ActionBar count={ids.length} onClear={clear}>…</ActionBar>
  </Page>
</AppShell>
```

**처음부터 짜기 전에 `patterns.md`의 고르는 표를 먼저 본다.** 자주 만드는 화면 33가지가 복사해 쓰는 파일로 있고, 위의 `AppShell`은 `patterns/frame.tsx`에 있다. 이 문서는 거기 없는 화면을 짜거나 고칠 때 쓴다.

- 앱의 첫 화면을 만들 때는 `AppShell`부터 둔다. 헤더 · 왼쪽 메뉴 · 화면 제목 줄을 직접 짜지 않는다.
- 서비스의 큰 갈래(2~6개)는 `AppShell`의 `menu`에 준다 — 헤더에 가로로 놓이고, 좁은 화면에서는 서랍 맨 위로 들어간다. 그 갈래 안의 메뉴는 `nav`.
- 넓은 모니터에서 끝없이 넓어지면 안 되는 화면(문서 · 설정 · 읽는 화면)은 `AppShell width="max"` — 헤더 안 · 메뉴 · 본문이 1840에서 멈추고 가운데에 놓인다. 표 · 달력처럼 넓을수록 좋은 업무 화면은 기본(`full`) 그대로.
- 왼쪽 메뉴에 긴 이름(프로젝트 · 폴더 · 문서 제목)이 오면 `AppShell navResizable` — 메뉴의 오른쪽 선을 끌어 폭을 200 ~ 480 사이에서 바꾼다. 더블클릭하면 처음 폭(256)이고, 바꾼 폭은 그 브라우저에 남는다. 메뉴가 짧고 정해져 있으면 켜지 않는다.
- 읽고 적는 화면은 `Page width="post"`(680) — 넓은 화면에서도 왼쪽에 몰리지 않고 가운데에 놓인다. 로그인처럼 틀이 없는 화면은 `CenterPage`.
- 아래에 늘 붙어 있어야 하는 것: 저장 버튼은 `Form saveBar`, 대화의 입력창은 `Page`의 `bottom`, 떠 있는 버튼은 `FloatingButton fixed`. `sticky` · `fixed`를 직접 짜지 않는다.
- 목록과 상세를 나란히 봐야 하면 `Panel push` — 본문이 그만큼 좁아져 가리지 않는다.
- 화면 제목(h1)은 `Page`, 덩어리 제목(h2)은 `Section`, 카드 제목(h3)은 `Card`가 그린다. 단계를 건너뛰지 않는다.

## 여백을 직접 줄 때

위에서부터 맞는 데서 멈춘다.

1. 컴포넌트 안 → 주지 않는다. 컴포넌트가 정한다.
2. 필드와 필드 → `Form` · `FormRow`.
3. 카드와 카드, 되풀이되는 것 사이 → `gap-space-layout-gutter`(`CardGrid`).
4. 제목 없는 덩어리 사이 → `space-layout-group`. 제목 있는 덩어리 → `Section`.
5. 버튼 · 필드를 한 줄에 → `gap-space-gap-control-m`(크기에 맞춰). 한 줄의 컨트롤은 같은 크기로.
6. 아이콘과 글 → `gap-space-gap-icon-m`. 그 밖의 작은 간격 → `space-4` · `space-8`.
7. 직접 만든 상자의 안쪽 → `p-space-inset-container-m`(작으면 `-s`), 사방 같은 값.

## 폭과 터치

축이 둘이다. **폭은 배치를, 터치는 크기를 바꾼다.** 여백 · 컨트롤 높이는 토큰이 스스로 바뀌므로 화면에서 적지 않는다.

| | 휴대폰 < 768 | 태블릿 768 ~ 1023 | 데스크톱 ≥ 1024 |
|---|---|---|---|
| 왼쪽 메뉴 | 서랍 | 서랍 | 늘 보임 |
| 헤더 메뉴(`menu`) | 서랍 | 서랍(왼쪽 메뉴가 없으면 헤더) | 헤더 |
| 카드 격자 | 1칸 | 2칸 | `columns`만큼 |
| 작은 창(`xs` · `s`) | 아래에서 올라온 시트 | 가운데 창 | 가운데 창 |
| 큰 창(`m`부터) · Panel | 화면 전체 | 창 · 오른쪽 | 창 · 오른쪽 |
| 표 | 줄마다 쌓은 목록 | 표 | 표 |
| 큰 숫자(`StatisticGrid`) | 첫 숫자 한 줄, 나머지 둘씩 | 나란히 | 나란히 |
| 칸반 | 옆으로 민다 | 옆으로 민다 | 열을 나란히 |
| 시간표 · 단계 | 위에서 아래로 | 놓인 폭에 따라 | 왼쪽에서 오른쪽으로 |
| 월 달력 | 점과 그날의 목록 | 격자 | 격자 |

- 경계는 `md:`(768) · `lg:`(1024) 둘뿐이다. `sm:` · `xl:`은 없다. 좁은 화면을 먼저 적고 `md:` · `lg:`로 넓힌다.
- 표 · 달력 · 차트 · 간트는 화면이 아니라 **놓인 자리의 폭**을 보고 바뀐다. 데스크톱의 좁은 Panel 안에서도 목록이 된다. 열끼리 견주는 표면 `narrow="scroll"`.
- 직접 나눈 칸은 `grid gap-… md:grid-cols-2`처럼 휴대폰에서 한 칸. 폭을 정한 요소에는 `max-w-full`을 함께.
- 마우스를 올려야만 보이는 것을 만들지 않는다. 컴포넌트의 그런 버튼은 터치에서 늘 보인다.
- 휴대폰에서 기능을 숨기지 않는다. 자리가 모자라면 `Menu`로 접는다.

## 겹치는 순서

아래에서 위로: 화면 → `Panel` · `Dialog`(연 순서) → `AlertDialog` → `toast`. 메뉴 · 팝오버는 연 것 바로 위. 컴포넌트가 지키므로 `z-` 숫자를 쓰지 않는다.
