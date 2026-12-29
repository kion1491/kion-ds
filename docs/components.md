# 컴포넌트 — 고르는 법과 쓰는 법

> 여기는 **고르는 표**와 **파일 색인**이다. 고른 다음에는 아래 색인에서 그 컴포넌트의 파일(`components/<이름>.md`)을 열어 쓰는 법과 규칙을 읽는다.
> 속성의 뜻과 기본값은 타입 설명(`dist/*.d.ts`)에 있다. 지침에는 타입이 막아 주지 못하는 규칙만 있다.

## 무엇을 쓰나

위에서부터 보고 맞는 데서 멈춘다. 표의 이름이 그대로 `kion-ds`에서 가져오는 이름이다.

**화면의 틀** (여백과 폭은 `layout.md`, 화면마다의 짜임은 `patterns.md`)

| 하려는 일 | 쓰는 것 |
|---|---|
| 앱의 헤더 · 왼쪽 메뉴 | `AppShell` |
| 화면 하나 — 제목 · 버튼 · 탭 | `Page` |
| 틀이 없는 화면(로그인 · 가입 · 초대) | `CenterPage` |
| 처음 만나는 화면의 첫머리(소개 · 요금제) | `Hero` |
| 제목이 붙은 덩어리 | `Section` |
| 카드를 격자로 | `CardGrid` |
| 표 · 목록 위의 검색과 거르기 | `Toolbar` |
| 필드를 쌓는다 · 나란히 놓는다 | `Form` · `FormRow` |
| 긴 양식 · 설정의 저장 버튼을 아래에 붙인다 | `Form saveBar` · `SaveBar` |
| 긴 화면 안에서 옮겨 다닌다 | `AnchorNav` |
| 정해진 높이 안에서 스크롤한다 | `ScrollArea` |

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
| 수량 · 인원 · 금액 | `NumberField` |
| 켜면 바로 반영된다 | `Toggle` |
| 저장을 눌러야 반영된다 · 여럿 고르기 | `Checkbox` · `CheckboxGroup` |
| 2~4개 가운데 하나 | `RadioGroup` · 보는 방식이면 `SegmentedControl` · 목록 거르기면 `ChipGroup` |
| 5개부터 하나 또는 여럿 | `Dropdown` |
| 고른 사람 · 조건을 보이고 뺀다 | `AvatarChip` · `InputChip` |
| 날 · 기간 · 시각 | `DateField` · `DateRangeField` · `TimeField` |
| 색 · 파일 | `ColorPicker` · `DropZone`과 `FileButton`을 함께 |
| 사진을 올리고 순서를 정한다 | `ImageGrid` |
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
| 날짜 · 갈래로 묶은 목록 | `List` + `ListGroup` |
| 순서를 끌어서 바꾼다 | `List onMove` |
| 단계마다 카드를 옮긴다(칸반) | `Board` |
| 이름과 값이 짝이다(주문 정보 · 금액) | `DescriptionList` |
| 주고받은 대화 | `MessageList` · `Message` · `TypingIndicator` |
| 층이 있다(조직도 · 폴더) | `Tree` |
| 날짜 위의 일정 | `Calendar` |
| 여러 회의실 · 사람의 하루 | `Timetable` |
| 여러 일의 기간 | `GanttChart` |
| 숫자 하나 · 비율 하나 · 여러 값 | `Statistic` · `Meter` · `Chart` |
| 큰 숫자 여럿을 나란히 | `StatisticGrid` |
| 색이 무엇을 뜻하는지 | `Legend`(차트는 스스로 그린다) |
| 어디까지 왔는지(주문 · 신청) | `Steps` |
| 대상 하나나 위젯 | `Card` · 여럿 가운데 하나를 권하면 `Card highlight` |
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

## 파일 색인

쓰려는 컴포넌트의 파일을 **쓰기 전에** 읽는다. 파일이 짧으니 쓰는 것만 여러 개 읽는다. 파일 이름은 컴포넌트 이름과 같다 — `DateField` → `components/date-field.md`. 아래는 한 파일에 담긴 이름들이다.

**화면 틀**

| 파일 | 담긴 컴포넌트 |
|---|---|
| `components/app-shell.md` | `AppShell` |
| `components/page.md` | `Page` · `Section` · `CardGrid` |
| `components/center-page.md` | `CenterPage` |
| `components/hero.md` | `Hero` |
| `components/toolbar.md` | `Toolbar` |
| `components/form.md` | `Form` · `FormRow` · `SaveBar` |
| `components/anchor-nav.md` | `AnchorNav` |
| `components/scroll-area.md` | `ScrollArea` |

**행동**

| 파일 | 담긴 컴포넌트 |
|---|---|
| `components/button.md` | `Button` · `LinkButton` · `ButtonGroup` |
| `components/icon-button.md` | `IconButton` · `IconToggle` |
| `components/split-button.md` | `SplitButton` |
| `components/floating-button.md` | `FloatingButton` |
| `components/action-bar.md` | `ActionBar` |
| `components/menu.md` | `Menu` · `MenuItem` · `MenuSection` · `MenuDivider` · `MenuCheckItem` · `MenuRadioGroup` · `MenuRadioItem` · `MenuSub` |

**입력**

| 파일 | 담긴 컴포넌트 |
|---|---|
| `components/text-field.md` | `TextField` · `InlineTextField` |
| `components/text-area.md` | `TextArea` |
| `components/search-field.md` | `SearchField` · `ExpandableSearch` |
| `components/message-field.md` | `MessageField` |
| `components/number-field.md` | `NumberField` |
| `components/dropdown.md` | `Dropdown` · `InlineDropdown` |
| `components/date-field.md` | `DateField` · `DateRangeField` · `InlineDateField` |
| `components/time-field.md` | `TimeField` |
| `components/color-picker.md` | `ColorPicker` |
| `components/file-upload.md` | `DropZone` · `FileButton` |
| `components/image-grid.md` | `ImageGrid` |

**선택**

| 파일 | 담긴 컴포넌트 |
|---|---|
| `components/checkbox.md` | `Checkbox` · `CheckboxGroup` |
| `components/radio.md` | `RadioGroup` · `Radio` |
| `components/toggle.md` | `Toggle` |
| `components/segmented-control.md` | `SegmentedControl` |
| `components/chip.md` | `ChipGroup` · `Chip` · `InputChip` · `AvatarChip` |

**겹쳐 뜨는 것**

| 파일 | 담긴 컴포넌트 |
|---|---|
| `components/tooltip.md` | `Tooltip` · `Truncate` |
| `components/popover.md` | `Popover` · `PopoverClose` · `EmojiCell` · `AppTile` |
| `components/dialog.md` | `Dialog` · `DialogClose` |
| `components/alert-dialog.md` | `AlertDialog` |
| `components/panel.md` | `Panel` |
| `components/toast.md` | `toast` · `Toaster` |

**데이터**

| 파일 | 담긴 컴포넌트 |
|---|---|
| `components/list.md` | `List` · `ListItem` · `ListGroup` · `DragHandle` · `RowAction` · `LeadingTile` |
| `components/table.md` | `Table` |
| `components/tree.md` | `Tree` |
| `components/board.md` | `Board` |
| `components/calendar.md` | `Calendar` |
| `components/timetable.md` | `Timetable` |
| `components/gantt-chart.md` | `GanttChart` |
| `components/chart.md` | `Chart` |
| `components/legend.md` | `Legend` |
| `components/description-list.md` | `DescriptionList` · `DescriptionItem` |
| `components/message.md` | `MessageList` · `Message` · `TypingIndicator` |

**표시**

| 파일 | 담긴 컴포넌트 |
|---|---|
| `components/card.md` | `Card` |
| `components/statistic.md` | `Statistic` · `StatisticGrid` |
| `components/meter.md` | `Meter` · `MeterBar` |
| `components/steps.md` | `Steps` |
| `components/avatar.md` | `Avatar` · `AvatarGroup` |
| `components/user-profile.md` | `UserProfile` · `Meta` |
| `components/tag.md` | `InfoTag` |
| `components/status.md` | `StatusTag` · `StatusChip` · `Priority` · `Dot` · `ColorBar` |
| `components/badge.md` | `NotificationBadge` · `Count` |
| `components/banner.md` | `InlineBanner` |
| `components/empty-state.md` | `EmptyState` |
| `components/loading.md` | `Spinner` · `Skeleton` · `ProgressBar` |

**이동 · 나누기**

| 파일 | 담긴 컴포넌트 |
|---|---|
| `components/tabs.md` | `Tabs` · `TabList` · `Tab` · `TabPanel` |
| `components/breadcrumb.md` | `Breadcrumb` |
| `components/pagination.md` | `Pagination` |
| `components/accordion.md` | `Accordion` |
| `components/divider.md` | `Divider` |

## 어디에나 통하는 것

- 컴포넌트의 `className`에는 자리(바깥 여백 · 폭)만 준다. 모양은 `variant` · `size` 같은 속성으로 고른다.
- 크기(`size`)는 묶음이 정하면 묶음에 한 번만 적는다 — `ButtonGroup` · 창의 `footer` · `Toolbar` · `ListItem`의 `trailing` 안에서는 적지 않는다.
- `label`은 늘 적는다. 화면에 보이는 것은 필드와 `RadioGroup` · `CheckboxGroup`뿐이고, 나머지는 화면 낭독기가 읽는 이름이다.
- 값을 주고받는 이름은 같다 — `value` · `defaultValue` · `onValueChange`(글 필드만 `onChange`).
- 다른 요소로 그리려면 `render`를 쓴다(`<Button render={<Link href="…" />}>`). 감싸지 않는다.
- 없는 컴포넌트를 지어내지 않는다. 표에 없으면 토큰 클래스로 직접 짜고 보고에 "디자인시스템에 없는 부분"으로 적는다.
