# 패턴 — 자주 만드는 화면과 흐름

> 패턴은 컴포넌트의 조합이다. 새 스타일은 없다. **완성된 코드가 `demo/screens.tsx`에 있다** — 새 화면은 가장 가까운 예를 따라 짠다.
> 틀과 여백은 `layout.md`, 컴포넌트마다의 규칙은 `components/<이름>.md`, 규칙 ID는 `ui-rules.md`.

## 무엇을 만드나

| 만들 화면 | 짜임 | 예 (`demo/screens.tsx`) |
|---|---|---|
| 목록 · 표 | `Page fill` → `Toolbar` → `Table` → `ActionBar` → `Pagination` | `TaskList` |
| 대시보드 | `Page` → `Section` → `CardGrid` → `Card` | `Dashboard` |
| 설정 · 만들기 | `Page width="post"` → `Form footer={…}` → 없애는 일은 맨 아래 따로 `Section` | `ProjectSettings` |
| 일정 | `Page fill` → `Calendar` | `Schedule` |
| 상세 | 목록을 보며 함께 보면 `Panel size="l"`, 주소가 따로 있으면 `Page width="post"` | `TaskList`의 `Panel` |
| 로그인처럼 틀이 없는 화면 | 가운데 `w-dialog-xs max-w-full` 한 칸, 컨트롤은 `size="l"` | — |

## 목록 · 표

```tsx
<Page fill title="받은 업무" actions={<><Button variant="secondary">내보내기</Button><Button><Plus />업무 추가</Button></>}>
  <Toolbar end={<InlineDropdown label="정렬" … />}>
    <SearchField label="업무 검색" … /><Dropdown label="담당자" hideLabel clearable … />
  </Toolbar>
  <Table label="업무" className="md:min-h-0 md:flex-1" selected={ids} onSelectedChange={setIds} current={open?.id} onRowClick={setOpen}
    empty={<EmptyState icon={<Inbox />} title="찾는 업무가 없습니다" actions={<Button variant="secondary" onClick={reset}>조건 지우기</Button>}>다른 말로 찾거나 조건을 지워 보세요.</EmptyState>} … />
  <ActionBar count={ids.length} onClear={() => setIds([])}>…</ActionBar>
  <div className="flex flex-none justify-center pt-space-16"><Pagination label="업무" … /></div>
  <Panel size="l" open={open !== null} onOpenChange={…} title={open?.name ?? '업무'}>…</Panel>
</Page>
```

- 화면은 그대로 두고 표만 스크롤한다 — `Page fill`과 `Table`의 `className="md:min-h-0 md:flex-1"`을 함께.
- 주요 버튼(만들기)은 `Page`의 `actions` 오른쪽 끝에 하나. 줄마다 되풀이되는 행동은 열의 `actions`에 `IconButton ghost`로.
- 검색과 거르기는 `Toolbar` 왼쪽부터, 정렬 · 보기 방식은 `end`에. 거르기의 레이블은 `hideLabel`.
- 줄을 누르면 상세가 `Panel`로 열리고, 지금 연 줄은 `current`로 표시한다.
- 여럿을 고르면 `ActionBar`가 뜬다. 없애는 일은 `AlertDialog`로 묻는다.
- 걸러서 비었으면 조건을 푸는 버튼, 처음부터 비었으면 만드는 버튼을 `EmptyState`에 둔다.

## 대시보드

```tsx
<Page title="홈">
  <InlineBanner tone="warning">저장 공간이 거의 찼습니다.</InlineBanner>
  <Section title="오늘">
    <CardGrid>
      <Card title="처리량" control={<InlineDropdown label="기간" size="s" … />}><Chart … /></Card>
      <Card title="받은 업무" count={12}><List label="받은 업무" padding="none">…</List></Card>
      <Card title="이번 달"><Statistic label="완료한 업무" value="1,284" unit="건" … /></Card>
    </CardGrid>
  </Section>
</Page>
```

- 덩어리는 `Section`, 그 안의 위젯은 `CardGrid` 안의 `Card`. 카드 안에 카드를 넣지 않는다.
- 기간처럼 위젯 하나에만 닿는 거르기는 `Card`의 `control`에 `InlineDropdown`으로.
- 위젯이 비었으면 그 카드 안에 `EmptyState`. 카드를 숨기지 않는다.
- 주요 버튼을 위젯마다 두지 않는다 — 화면에 하나.

## 설정 · 만들기 (폼)

```tsx
<Page title="프로젝트 설정" width="post">
  <Form onSubmit={save} footer={<><Button variant="secondary">취소</Button><Button type="submit">저장</Button></>}>
    <TextField label="프로젝트 이름" … error={error} />
    <FormRow><Dropdown label="관리자" … /><DateField label="시작일" required … /></FormRow>
    <RadioGroup label="공개 범위" …>…</RadioGroup>
  </Form>
  <Section title="프로젝트 삭제" description="업무와 파일이 모두 사라지고 되돌릴 수 없습니다.">
    <Button variant="secondary" onClick={() => setAsking(true)}><Trash2 />프로젝트 삭제</Button>
  </Section>
  <AlertDialog open={asking} onOpenChange={setAsking} title="프로젝트를 삭제할까요?" description="…" confirmLabel="삭제" danger onConfirm={remove} />
</Page>
```

- 읽고 적는 화면은 `Page width="post"`. 필드는 `Form`이 쌓고 `FormRow`가 나란히 놓는다.
- 끝내는 버튼은 `Form`의 `footer`에 취소 → 저장 순서로. 저장 버튼을 미리 막아 두지 않는다.
- 저장을 누르면 틀린 칸마다 `error`를 보이고 첫 틀린 칸으로 포커스를 옮긴다. 끝나면 `toast('저장했습니다')`나 화면 이동으로 알린다.
- 없애는 일은 저장 버튼 옆이 아니라 폼 아래 따로 `Section`에 둔다.
- 창 안의 짧은 폼(필드 서넛)은 `Dialog`, 필드 둘까지는 `Popover`.

## 일정

```tsx
<Page title="일정" fill>
  <Calendar label="팀 일정" className="md:min-h-0 md:flex-1" events={events} defaultDate={today}
    onEventClick={open} onSlotClick={create} actions={<Button><Plus />일정 추가</Button>} />
</Page>
```

- 달력이 화면을 채운다 — `Page fill`과 높이 클래스를 함께. 만드는 버튼은 `Calendar`의 `actions`에.
- 일정을 누르면 상세는 `Panel`이나 `Popover`로, 빈 칸을 누르면 만들기로.

## 상세

- 목록을 보며 함께 보는 상세는 `Panel size="l"` — 경로는 `header`에 `Breadcrumb`, 댓글 필드는 `bottom`에.
- 주소가 따로 있는 상세는 `Page width="post"` — 경로는 `breadcrumb`, 고치기 · 더보기는 `actions`.
- 상세 줄 안에서 바로 고치는 값은 `InlineTextField` · `InlineDropdown` · `InlineDateField`.

## 틀이 없는 화면 (로그인 · 온보딩)

- `AppShell` 없이 화면 가운데 한 칸: `w-dialog-xs max-w-full`. 컨트롤은 `size="l"`(그 화면의 주인공이면 `xl`).
- 제목은 `text-heading-2-bold`, 필드는 `Form`으로 쌓고 주요 버튼 하나가 폭을 채운다.

## 흐름

### 없애기

1. 처음 누르는 버튼은 `ghost` · `secondary` · 메뉴 맨 아래 `danger` 줄.
2. `AlertDialog danger` — 제목은 무엇을 없애는지 묻는 한 문장, 설명에 함께 사라지는 것과 되돌릴 수 있는지.
3. 끝나면 `toast('삭제했습니다')`. 되돌릴 수 있으면 `action`에 "실행 취소".

### 저장하기

1. 저장 버튼은 늘 누를 수 있다. 보내는 동안만 막는다.
2. 틀리면 칸마다 `error` — 왜 안 되는지 + 어떻게 고치는지. 첫 틀린 칸으로 포커스.
3. 끝나면 반드시 알린다 — 화면이 바뀌면 그것으로, 그대로면 `toast`.
4. 고치던 것을 두고 창을 닫으려 하면 `AlertDialog`로 묻는다(`components/dialog.md`).

### 불러오기 · 비었음 · 실패 — 데이터가 오는 자리마다 셋을 함께 만든다

| 상태 | 보이는 것 |
|---|---|
| 불러오는 중 | 1초 안에 끝나면 아무것도. 모양을 알면 그 모양대로 `Skeleton`, 모르면 가운데 `Spinner showLabel` |
| 비었음 | `EmptyState` — 왜 비었는지 + 다음 행동. 검색 결과가 없으면 조건을 푸는 버튼 |
| 불러오지 못함 | 그 자리에 `EmptyState` — 무엇을 못 불러왔는지 + "다시 시도" 버튼 |
