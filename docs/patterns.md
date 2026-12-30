# 패턴 — 가져다 쓰는 화면

> **새 화면은 여기서 고르는 것으로 시작한다.** 가까운 것이 있으면 파일을 복사해 데이터만 바꾼다. 없을 때만 처음부터 짠다.
> 파일은 `node_modules/kion-ds/patterns/`에 있다. 한 파일이 화면 하나이고 다른 파일에 기대지 않는다. 새 스타일은 없다 — 컴포넌트의 조합이다.
> 틀과 여백은 `layout.md`, 컴포넌트마다의 규칙은 `components/<이름>.md`, 규칙 ID는 `ui-rules.md`.

## 쓰는 법

1. 아래 표에서 **하는 일**이 같은 것을 고른다. 다루는 것(업무 · 상품 · 환자)이 달라도 하는 일이 같으면 그것이다. 회의실 표는 장비 예약에, 거래처 상세는 직원 상세에 그대로 쓴다.
2. 복사한다. 이름은 만들 화면에 맞춘다.

   ```bash
   cp node_modules/kion-ds/patterns/tasks.tsx src/orders.tsx
   ```

3. 파일 맨 위의 "바꿀 것"을 바꾼다 — 데이터와 타입, 글, 서버에 보내는 일. 짜임 · 간격 · 상태(비었음 · 오류 · 되묻기)는 그대로 둔다.
4. "틀: AppShell 안에"라고 적힌 것은 서비스 틀의 `children`으로 넣는다. 프로젝트에 틀이 아직 없으면 `patterns/frame.tsx`를 먼저 복사한다. "혼자 쓴다"는 틀 없이 쓴다.
5. 쓰지 않는 부분은 지운다. 모자란 부분은 다른 패턴에서 그 덩어리만 옮겨 온다(예: 목록에 `quick-add.tsx`의 창을 더한다).

| 이럴 때 | 이렇게 |
|---|---|
| 하는 일이 같은 것이 있다 | 복사해 데이터만 바꾼다 |
| 반쯤 맞다 | 복사해 맞지 않는 덩어리를 빼고, 다른 패턴의 덩어리를 옮겨 온다 |
| 둘이 다 맞아 보인다 | "언제"를 견줘 고르고, 고른 까닭을 보고에 적는다 |
| 맞는 것이 없다 | `layout.md`의 틀부터 짠다. 보고의 "쓴 패턴"에 "없음"과 까닭을 적는다 |
| 모양을 따로 부탁받았다 | 부탁이 먼저다. 가까운 패턴에서 시작해 부탁한 모양으로 고친다 |

## 고르는 표

<!-- 고르는 표 시작 -->
### 목록 · 찾기

| 파일 | 화면 | 언제 |
|---|---|---|
| `tasks.tsx` | 목록 · 표 | 여러 항목을 같은 칸으로 견주고, 걸러서 찾고, 여럿을 골라 한꺼번에 다룬다 |
| `projects.tsx` | 카드 목록 | 프로젝트 · 상품 · 문서처럼 하나하나가 대상이고, 견줄 값이 적어 모양으로 훑는다 |
| `search.tsx` | 통합 검색 | 종류가 다른 것(업무 · 문서 · 사람)을 한 번에 찾는다 |

### 대시보드

| 파일 | 화면 | 언제 |
|---|---|---|
| `dashboard.tsx` | 대시보드 | 여러 지표와 목록을 위젯으로 한눈에 본다 |
| `my-day.tsx` | 개인 홈 | 들어오자마자 오늘 내가 할 일 · 일정 · 소식을 본다 |
| `report.tsx` | 지표 보고서 | 기간을 정해 매출 · 방문 같은 숫자의 변화와 까닭을 읽는다 |

### 상세

| 파일 | 화면 | 언제 |
|---|---|---|
| `order.tsx` | 주문 상세 | 어디까지 왔는지와 금액 · 받는 곳을 읽는다 |
| `task-detail.tsx` | 업무 상세 | 업무 · 글 · 문의 하나를 열어 읽고, 속성을 그 자리에서 고치고, 댓글을 단다 |
| `customer.tsx` | 거래처 상세 | 고객 · 거래처 · 직원 한 곳의 요약과 지난 일을 갈래마다 본다 |

### 만들기 · 입력

| 파일 | 화면 | 언제 |
|---|---|---|
| `product.tsx` | 긴 양식 | 한 화면보다 긴 것을 갈래로 나눠 적는다 |
| `step-form.tsx` | 단계별 신청 | 앞의 답에 따라 뒤가 달라지거나, 한 번에 다 보이면 부담스러운 신청 |
| `quick-add.tsx` | 창에서 만들기 | 목록을 떠나지 않고 필드 서넛으로 하나를 만든다 |

### 설정 · 관리

| 파일 | 화면 | 언제 |
|---|---|---|
| `settings.tsx` | 프로젝트 설정 | 프로젝트 · 팀 하나의 값을 고치고 저장한다. 없애는 일이 함께 있다 |
| `account.tsx` | 내 계정 | 쓰는 사람이 자기 정보 · 알림 · 보안을 바꾼다 |
| `members.tsx` | 구성원 관리 | 관리자가 사람을 부르고, 권한을 바꾸고, 내보낸다 |

### 로그인 · 시작

| 파일 | 화면 | 언제 |
|---|---|---|
| `login.tsx` | 로그인 | 이미 계정이 있는 사람이 들어간다 |
| `signup.tsx` | 회원 가입 | 처음 온 사람이 계정을 만든다 |
| `onboarding.tsx` | 처음 시작하기 | 가입한 바로 다음, 쓰기 전에 꼭 필요한 것 두세 가지만 묻는다 |

### 소개 · 결제

| 파일 | 화면 | 언제 |
|---|---|---|
| `landing.tsx` | 서비스 소개 | 처음 온 사람에게 무엇인지, 왜 좋은지, 어떻게 시작하는지를 한 화면으로 보인다 |
| `pricing.tsx` | 요금제 | 몇 가지 가운데 하나를 권하며 고르게 한다 |
| `checkout.tsx` | 주문 · 결제 | 담은 것을 확인하고 받는 곳과 결제 방법을 정해 돈을 낸다 |

### 일정 · 예약

| 파일 | 화면 | 언제 |
|---|---|---|
| `schedule.tsx` | 일정 | 날짜 위에서 일정을 보고 만든다 |
| `rooms.tsx` | 회의실 예약 | 여러 회의실 · 장비 · 사람의 하루에서 빈 시간을 잡는다 |
| `booking.tsx` | 상담 예약 | 손님이 진료 · 상담 · 미용처럼 한 자리의 날과 시간을 잡는다 |

### 업무 진행

| 파일 | 화면 | 언제 |
|---|---|---|
| `board.tsx` | 칸반 보드 | 단계마다 카드를 옮기며 일을 진행한다 |
| `roadmap.tsx` | 기간 계획 | 여러 일이 언제 시작해 언제 끝나는지, 무엇이 늦는지를 한 시간 축에서 본다 |
| `approvals.tsx` | 결재함 | 올라온 신청을 하나씩 읽고 승인하거나 돌려보낸다 |

### 대화 · 소식

| 파일 | 화면 | 언제 |
|---|---|---|
| `chat.tsx` | 대화 | 한 사람이나 방과 글을 주고받는다 |
| `notifications.tsx` | 알림 | 나에게 온 알림을 날마다 묶어 훑고 읽음으로 바꾼다 |
| `post.tsx` | 게시글 | 공지 · 글 하나를 읽고 반응하고 댓글을 단다 |

### 결과 · 상태

| 파일 | 화면 | 언제 |
|---|---|---|
| `complete.tsx` | 완료 | 결제 · 신청 · 가입처럼 큰일이 끝났음을 알리고 다음에 갈 곳을 준다 |
| `not-found.tsx` | 없는 화면 · 오류 | 주소가 틀렸거나(404), 권한이 없거나(403), 서버가 멈췄을 때(500) 화면 전체에 보인다 |
| `states.tsx` | 불러오기 · 비었음 · 실패 | 서버에서 목록을 가져오는 모든 자리. 세 상태를 처음부터 함께 만든다 |
<!-- 고르는 표 끝 -->

이 아래는 화면을 고치거나 처음부터 짤 때 본다.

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
- 큰 숫자 여럿은 카드마다 나누지 않고 `StatisticGrid` 하나로. 가장 먼저 볼 숫자가 있으면 `lead`.
- 넓은 차트 옆에 좁은 카드를 두면 `CardGrid columns="2:1"`.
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
- 끝내는 버튼은 `Form`의 `footer`에 취소 → 저장 순서로. 한 화면보다 길면 `saveBar`를 함께 — 스크롤해도 저장 버튼이 보인다. 저장을 막아 두는지는 FRM-06.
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
- 속성이 많으면 본문과 속성을 두 칸으로 나눈다(`task-detail.tsx`). 휴대폰에서는 속성이 위로 온다.
- 상세 줄 안에서 바로 고치는 값은 `InlineTextField` · `InlineDropdown` · `InlineDateField`.
- 고치지 않고 보기만 하는 값은 `DescriptionList`, 금액은 `align="between"`에 합계만 `strong`. 어디까지 왔는지는 맨 위에 `Steps`.

## 로그인 · 가입

- `AppShell` 없이 `CenterPage`. 필드와 버튼은 `size="xl"`, 끝내는 버튼 하나가 폭을 채운다(`className="w-full"`).
- 처음 만나는 화면이면 `aside`에 `Hero tone="gradient"`나 사진 — 1024부터 왼쪽 절반을 채운다. 매일 쓰는 로그인이면 비워 둔다.
- 다른 방법은 `Divider label="또는"` 다음에 `secondary`로.

## 소개 · 요금제

- 첫머리는 `Hero` 하나. 버튼은 앞의 하나만 주요 버튼이다.
- 하나를 권하면 그 카드에만 `highlight="추천"`과 주요 버튼, 나머지는 `secondary`.
- 휴대폰에서는 권하는 카드가 맨 위로 오게 `className="max-md:order-first"`.
- 카드마다 버튼의 높이를 맞추려면 안쪽을 `flex h-full flex-col`로 두고 목록에 `flex-1`.

## 칸반

- 단계마다 옮기는 일이면 `Board`. 끌기와 "옮기기" 메뉴가 함께 붙는다 — 라이브러리를 더하지 않는다.
- 카드에는 제목과 한두 가지(담당자 · 마감)만. 나머지는 눌러서 `Panel`로.
- 옮긴 것은 바로 화면에 반영하고, 저장하지 못하면 되돌리고 `toast`로 알린다.

## 대화

- 입력창은 `Page`의 `bottom`, 글은 `MessageList`. 위로 올려 읽는 동안에는 새 글이 와도 자리가 바뀌지 않는다 — 스스로 한다.
- 대화 목록이 함께 있으면 `AppShell`의 `nav`에 `List`로.

## 예약 · 시간표

- 여러 자원의 하루는 `Timetable`, 색의 뜻은 `Legend`. 빈 칸을 누르면 그 시간이 채워진 `Dialog size="s"`를 연다.

## 흐름

### 없애기

1. 처음 누르는 버튼은 `ghost` · `secondary` · 메뉴 맨 아래 `danger` 줄.
2. `AlertDialog danger` — 제목은 무엇을 없애는지 묻는 한 문장, 설명에 함께 사라지는 것과 되돌릴 수 있는지.
3. 끝나면 `toast('삭제했습니다')`. 되돌릴 수 있으면 `action`에 "실행 취소".

### 저장하기

1. 저장 버튼은 기본으로 늘 누를 수 있고 보내는 동안만 막는다. 막아 달라는 부탁이면 막고 까닭을 옆에 보인다(FRM-06).
2. 틀리면 칸마다 `error` — 왜 안 되는지 + 어떻게 고치는지. 첫 틀린 칸으로 포커스.
3. 끝나면 반드시 알린다 — 화면이 바뀌면 그것으로, 그대로면 `toast`.
4. 고치던 것을 두고 창을 닫으려 하면 `AlertDialog`로 묻는다(`components/dialog.md`).

### 불러오기 · 비었음 · 실패 — 데이터가 오는 자리마다 셋을 함께 만든다

| 상태 | 보이는 것 |
|---|---|
| 불러오는 중 | 1초 안에 끝나면 아무것도. 모양을 알면 그 모양대로 `Skeleton`, 모르면 가운데 `Spinner showLabel` |
| 비었음 | `EmptyState` — 왜 비었는지 + 다음 행동. 검색 결과가 없으면 조건을 푸는 버튼 |
| 불러오지 못함 | 그 자리에 `EmptyState` — 무엇을 못 불러왔는지 + "다시 시도" 버튼 |
