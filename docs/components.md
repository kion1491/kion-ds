# 컴포넌트 — 고르는 법과 쓰는 법

> 속성의 뜻과 기본값은 타입 설명(`dist/*.d.ts`)에 있다. 여기는 고르는 기준과 타입이 막아 주지 못하는 규칙만 있다.

## 무엇을 쓰나

위에서부터 보고 맞는 데서 멈춘다. 표의 이름이 그대로 `kion-ds`에서 가져오는 이름이다.

**화면의 틀** (짜는 법은 `layout.md`)

| 하려는 일 | 쓰는 것 |
|---|---|
| 앱의 헤더 · 왼쪽 메뉴 | `AppShell` |
| 화면 하나 — 제목 · 버튼 · 탭 | `Page` |
| 제목이 붙은 덩어리 | `Section` |
| 카드를 격자로 | `CardGrid` |
| 표 · 목록 위의 검색과 거르기 | `Toolbar` |
| 필드를 쌓는다 · 나란히 놓는다 | `Form` · `FormRow` |

**행동**

| 하려는 일 | 쓰는 것 |
|---|---|
| 행동을 시작한다 | `Button` |
| 자리가 좁고 아이콘만으로 뜻이 통한다 | `IconButton` · 켜고 끄면 `IconToggle` |
| 버튼을 둘 이상 놓는다 | `ButtonGroup` |
| 자주 하는 행동 하나와 같은 종류의 다른 행동 | `SplitButton` |
| 여러 행동을 접어 둔다 | `Menu` |
| 글 속에서 누른다 | `LinkButton` |
| 내용 위에 떠 있다(맨 위로 · 채팅) | `FloatingButton` |
| 여럿을 골랐을 때 할 일 | `ActionBar` — `Table` · `List` 바로 다음에 |

**값을 받는다**

| 하려는 일 | 쓰는 것 |
|---|---|
| 한 줄 글 · 여러 줄 글 | `TextField` · `TextArea` |
| 찾기 | `SearchField` · 자리가 좁으면 `ExpandableSearch` |
| Enter로 보내는 글(댓글 · 채팅) | `MessageField` |
| 켜면 바로 반영된다 | `Toggle` |
| 저장을 눌러야 반영된다 · 여럿 고르기 | `Checkbox` · `CheckboxGroup` |
| 2~4개 가운데 하나 | `RadioGroup` · 보는 방식이면 `SegmentedControl` · 목록 거르기면 `ChipGroup` |
| 5개부터 하나 또는 여럿 | `Dropdown` |
| 고른 사람 · 조건을 보이고 뺀다 | `AvatarChip` · `InputChip` |
| 날 · 기간 · 시각 | `DateField` · `DateRangeField` · `TimeField` |
| 색 · 파일 | `ColorPicker` · `DropZone`과 `FileButton`을 함께 |
| 표 · 상세 줄 안에서 바로 고친다 | `InlineTextField` · `InlineDropdown` · `InlineDateField` |

**위에 뜬다**

| 하려는 일 | 쓰는 것 |
|---|---|
| 짧은 설명 | `Tooltip` · 잘린 글은 `Truncate` |
| 연 자리 옆에서 고르거나 짧게 고친다(필드 둘까지) | `Popover` |
| 만들기 · 고치기를 한 가지 끝낸다 | `Dialog` |
| 목록을 보며 상세를 함께 본다 | `Panel` |
| 하려는 일을 한 번 더 묻는다 | `AlertDialog` |
| 한 일의 결과 | `toast()` |
| 화면 전체를 쓰는 일 | 창이 아니라 페이지 |

**보여 준다**

| 하려는 일 | 쓰는 것 |
|---|---|
| 항목마다 볼 것이 하나둘 | `List` + `ListItem` |
| 여러 항목을 같은 칸으로 견준다 | `Table` |
| 층이 있다(조직도 · 폴더) | `Tree` |
| 날짜 위의 일정 | `Calendar` |
| 여러 일의 기간 | `GanttChart` |
| 숫자 하나 · 비율 하나 · 여러 값 | `Statistic` · `Meter` · `Chart` |
| 대상 하나나 위젯 | `Card` |
| 사람 · 프로젝트 | `UserProfile` · `Avatar` · `AvatarGroup` · `ColorBar` |
| 상태 · 우선순위 | 읽기만 `StatusTag`, 눌러 바꾸면 `StatusChip` · `Priority` |
| 이름 옆의 짧은 정보 · 읽지 않은 수 · 개수 | `InfoTag` · `NotificationBadge` · `Count` |
| 날짜 · 작성자를 한 줄로 | `Meta` |
| 화면에 계속 남는 안내 | `InlineBanner` |
| 비었다 | `EmptyState` |
| 기다린다 | 모양을 알면 `Skeleton`, 모르면 `Spinner`, 얼마나 됐는지 알면 `ProgressBar` |

**자리를 나누고 옮겨 간다**

| 하려는 일 | 쓰는 것 |
|---|---|
| 한 자리에서 다른 내용으로 | `Tabs` · `TabList` · `Tab` · `TabPanel` |
| 상위 경로 · 여러 쪽 | `Breadcrumb` · `Pagination` |
| 접고 펼친다 · 나눈다 | `Accordion` · `Divider` |

## Button

```tsx
<ButtonGroup>
  <Button variant="secondary">취소</Button>
  <Button><Plus />업무 추가</Button>
</ButtonGroup>
<Button variant="secondary" render={<Link href="/projects/new" />}>새 프로젝트</Button>
<IconButton label="더보기" variant="ghost"><Ellipsis /></IconButton>
```

- 주요 버튼(`primary`)은 한 묶음에 하나. 한 화면에 둘 이상은 피한다. 나머지는 `secondary`, 되풀이되는 행동은 `ghost`.
- `danger`는 없애거나 떠나는 행동을 확정하는 버튼에만. 삭제를 처음 누르는 버튼은 `ghost`나 `secondary`로 두고 `AlertDialog`로 묻는다.
- 취소가 왼쪽, 주요가 오른쪽 끝. `align="left"`와 `center`에서는 주요가 먼저.
- 글자는 하는 일의 동사("저장" · "삭제"). "확인"은 알림을 닫을 때만.
- 크기는 묶음에 한 번만 적는다. 기본 `m`, 창의 끝내는 버튼 `l`, 목록 줄 안 `xs`.
- 뜻이 헷갈리는 아이콘이면 `IconButton` 대신 글자를 함께 둔 `Button`.

## TextField

```tsx
<TextField label="폴더 이름" maxLength={20} showCount clearable value={name} onChange={(e) => setName(e.target.value)} error={error} />
<TextField label="프로젝트 검색" hideLabel icon={<Search />} clearable />
```

- `placeholder`에는 입력 예를 적는다. 예가 없으면 비운다("레이블 입력"으로 채워진다). 규칙이나 글자 수는 `help`에.
- `error`에는 왜 안 되는지와 어떻게 고치는지를 함께. 고칠 때까지 남긴다.
- `clearable`은 자주 지우는 필드(검색)에만.
- 고칠 수 없는 값은 `readOnly` 필드가 아니라 본문 글로 보인다.
- **`label`이 화면에 보이는 것은 필드와 `RadioGroup` · `CheckboxGroup`이다.** 나머지(`List` · `Table` · `ChipGroup` · `SegmentedControl` · `Tabs` · `Toggle` · 차트)의 `label`은 화면 낭독기만 읽는다 — 보이는 제목이 필요하면 `Section`이나 `Card`의 `title`로.
- 모든 필드가 `label`(필수) · `hideLabel` · `help` · `error` · `optional` · `disabled`를 똑같이 받는다.

## Dialog

```tsx
<Dialog title="새 폴더 만들기" size="s" trigger={<Button>새 폴더</Button>}
  footer={<><DialogClose>취소</DialogClose><Button onClick={create}>만들기</Button></>}>
  <TextField label="폴더 이름" />
</Dialog>
```

- 뒤 화면을 막지 않는다. 바깥을 눌러도 닫히지 않고 ×, Esc, 버튼으로 닫힌다. 포커스와 스크롤 선은 창이 알아서 한다.
- `footer`에는 버튼만 넣는다. `ButtonGroup`으로 감싸거나 크기를 적지 않는다.
- 창 위에 `Dialog`를 겹치지 않는다. 겹칠 수 있는 것은 `AlertDialog` 하나.
- 단계가 바뀌어도 `size`를 바꾸지 않는다. 가장 큰 단계에 맞춘다.
- 고치던 것이 있으면 닫기 전에 묻는다.

```tsx
<Dialog open={open} onOpenChange={(next, details) => {
  if (!next && dirty) { details.cancel(); setAsking(true); return; }
  setOpen(next);
}} …>
<AlertDialog open={asking} onOpenChange={setAsking} title="쓰던 내용을 두고 나갈까요?" confirmLabel="나가기" danger onConfirm={close} />
```

## AlertDialog

```tsx
<AlertDialog title="업무를 삭제할까요?" description="삭제한 업무는 되돌릴 수 없습니다." confirmLabel="삭제" danger
  trigger={<Button variant="ghost">삭제</Button>} onConfirm={() => remove(id)} />
```

- 제목은 무엇을 하려는지 묻는 한 문장, 설명은 결과와 되돌릴 수 있는지.
- 없애거나 떠나는 일은 되살릴 수 있어도 `danger`.
- `onConfirm`이 Promise를 돌려주면 끝날 때까지 버튼을 막고, 성공하면 닫는다. 실패하면 열린 채 남으니 화면이 오류를 알린다.
- `Dialog` 안이 아니라 옆에 형제로 둔다.

## Dropdown · 날짜

```tsx
<Dropdown label="담당자" options={people} value={who} onValueChange={setWho} clearable />
<Dropdown label="참조" multiple options={people} value={cc} onValueChange={setCc} />
<DateField label="마감일" value={due} onValueChange={setDue} min={today} />
<DateRangeField label="휴가 기간" value={{ start, end }} onValueChange={setRange} />
```

- 날짜는 `'2026-12-29'`, 시각은 `'09:30'` 글자다. `Date`로 바꾸지 않는다. 비었으면 `null`.
- 꼭 있어야 하는 날은 `required`로 ×를 없앤다.

## Menu · Popover · Panel

```tsx
<Menu trigger={<IconButton label="더보기" variant="ghost"><Ellipsis /></IconButton>}>
  <MenuItem icon={<Pencil />}>이름 바꾸기</MenuItem>
  <MenuDivider />
  <MenuItem icon={<Trash2 />} danger onClick={() => setAsking(true)}>삭제</MenuItem>
</Menu>
```

- `Menu`는 누르면 바로 하는 일이다. 값을 고르는 것은 `Dropdown`. 없애는 줄은 맨 아래, 선 다음.
- `Popover`에 필드가 셋 이상이면 `Dialog`로 옮긴다.
- `Dialog`와 `Panel`은 속성이 같다. 앞 화면으로 돌아가는 단계는 `onBack`과 `step`, 댓글처럼 버튼이 아닌 아래 자리는 `bottom`.

## toast

```tsx
<Toaster />                                  {/* 앱의 가장 바깥에 한 번 */}
toast('저장했습니다');
toast('저장하지 못했습니다. 다시 시도해 주세요', { error: true });
toast('업무를 보관했습니다', { action: { label: '실행 취소', onClick: undo } });
```

- 화면이 바뀌어 결과가 보이면 띄우지 않는다. 필드 오류는 필드의 `error`로.
- 읽지 못하고 사라져도 괜찮은 것만. 꼭 읽어야 하면 `InlineBanner`나 `AlertDialog`.

## List

```tsx
<List label="프로젝트" padding="inset">
  <ListItem title="디자인 시스템" leading={<ColorBar color="blue" />} current href="/p/1" trailing={<IconButton …/>} />
</List>
<ListItem title="메일 알림" toggle={<Toggle label="메일 알림" checked={on} onCheckedChange={setOn} />} />
```

- 줄을 누르는 방식은 `href` · `onClick` · `checkbox` · `toggle` 가운데 하나만.
- `trailing`의 버튼은 줄과 따로 눌린다. 크기를 적지 않는다.
- `padding`: 카드 · 창의 가장자리까지 닿으면 기본, 메뉴처럼 줄이 둥글면 `inset`.

## Table

```tsx
<Table label="업무" rows={tasks} rowKey={(t) => t.id} onRowClick={open} selected={ids} onSelectedChange={setIds}
  sort={sort} onSortChange={setSort}
  columns={[
    { key: 'name', header: '업무명', sticky: true, sortable: true, width: 280 },
    { key: 'status', header: '상태', width: 100, align: 'center', cell: (t) => <StatusTag color="green">{t.status}</StatusTag> },
    { key: 'cost', header: '비용', align: 'right', cell: (t) => won(t.cost) },
  ]} />
```

- 글은 왼쪽, 상태 · 날짜 · 사진은 가운데, 금액과 수는 오른쪽.
- `width`는 px 숫자다. 이름 열은 비워 남은 폭을 채우고, 상태 110 · 사람 140 · 날짜 140 · 금액 140 · 수 80을 기준으로 한다.
- `sort`는 머리의 화살표만 바꾼다. 줄의 차례는 화면이 바꿔서 넘긴다.
- 자리가 480보다 좁으면 줄마다 쌓은 목록이 된다. 첫 열이 제목이다.
- 묶음은 `rows` 대신 `groups`, 하위 줄은 `childRows`.
- 여럿을 고르면 `ActionBar`를 함께 띄운다.

## Calendar · GanttChart

- 일정과 기간의 `end`는 **그날까지**다(다음 날이 아니다).
- 일정 색은 뜻 없이 구별하는 색이다. 답하지 않은 일정은 `status="tentative"`, 참석하지 않으면 `"declined"`.
- `GanttChart`의 `onChange`는 놓았을 때 한 번 불린다. 저장은 화면이 한다.
- 서버에서 그리는 화면이면 `Calendar`에 `defaultDate`를 준다. 서버와 브라우저의 날짜가 다를 수 있다.

## Chart

```tsx
<Chart label="주별 처리 업무" summary="5주에 75건으로 가장 많이 처리했습니다" type="bar"
  categories={['1주', '2주', '3주']} series={[{ name: '요청', values: [40, 62, 55] }, { name: '처리', values: [32, 50, 58] }]} />
```

- `summary`는 차트가 보여 주는 결론 한 문장. 제목을 되풀이하지 않는다.
- 색은 적지 않는다. 차례대로 붙는다. 상태처럼 색에 뜻이 있을 때만 `color` · `colors`(요청 sky · 진행 green · 피드백 orange · 완료 purple · 보류 gray).
- 단위가 다른 두 값을 한 차트에 넣지 않는다.
- 막대와 면은 늘 0에서 시작한다. 작은 변화는 `type="line"`과 `fit`.

## Card

- 카드 안에 카드를 넣지 않는다. 누르는 카드는 `href`나 `onClick`으로 — 안의 `actions` · `checkbox`는 따로 눌린다.
