# 바뀐 것

버전은 `주.부.수`다. 1.0 전에는 **부**가 오르면 쓰던 코드를 고쳐야 할 수 있고, **수**만 오르면 그대로 올려도 된다.

## 0.3.1

### 바뀐 것

- `List padding="none"` — 줄에 마우스를 올리면 회색 바탕이 체크박스 · 글에 딱 붙던 것을 고쳤다. 글의 자리는 그대로이고 바탕만 양옆으로 8 나가고 모서리가 둥글다

## 0.3.0

### 새로

- **가져다 쓰는 화면(패턴) 33가지.** 목록 · 대시보드 · 상세 · 입력 · 설정 · 로그인 · 결제 · 예약 · 업무 진행 · 대화 · 결과의 11갈래에 셋씩. `patterns/<이름>.tsx` 한 파일이 화면 하나라 복사해서 데이터만 바꾼다. 새로 22가지
- 서비스 틀 `patterns/frame.tsx` — 왼쪽 메뉴와 위 막대가 있는 바깥 틀
- AI 지침이 "패턴부터 찾는다"로 시작한다. 가까운 것이 없을 때만 처음부터 짠다. 보고에 "쓴 패턴"이 더해졌다
- 문서 사이트의 패턴을 갈래마다 그림으로 고르고, 데스크톱 · 휴대폰으로 눌러 보고, 코드와 부탁하는 말을 복사한다

### 바뀐 것

- `demo/screens.tsx` · `demo/screens-more.tsx`가 없어지고 `patterns/`로 나뉘었다
- `Form` 안의 `Section` 사이가 두 번 벌어지던 것을 고쳤다
- `AvatarGroup` — 사진이 없을 때 사람 그림과 수가 겹쳐 보이던 것을 고쳤다
- `GanttChart` — 휴대폰에서 긴 이름이 잘려 보이던 것을 말줄임으로 고쳤다

## 0.2.0

**새 컴포넌트**

- 화면 틀 — `CenterPage`(로그인 · 가입) · `Hero`(색 면 큰 머리) · `SaveBar`(아래에 붙는 저장 줄) · `AnchorNav`(목차) · `ScrollArea`
- 입력 — `NumberField`(−/+) · `ImageGrid`(사진 순서)
- 데이터 — `Board`(칸반) · `Timetable`(회의실 하루) · `DescriptionList`(이름과 값) · `MessageList` · `Message` · `TypingIndicator`(대화) · `ListGroup` · `Legend` · `StatisticGrid` · `Steps`

**더한 속성**

- `Page`의 `bottom`, `Form`의 `saveBar`, `CardGrid columns="2:1"`, `Card`의 `highlight`, `Statistic`의 `href`, `Divider`의 `label`, `FloatingButton`의 `fixed`, `Panel`의 `push`
- `List`의 `onMove`와 `ListItem`의 `id` — 끌어서 순서를 바꾼다. 손잡이에서 화살표 키로도 된다
- `GanttChart` 줄의 `progress` · `note` · `late`, `Table` 열의 `wrap`(긴 글을 자르지 않는다), 필드의 `size="xl"`
- 아이콘 이름표 104개 → 416개. 하는 일로 묶었다

**고친 것**

- 흐려서 읽기 어렵던 글자를 진하게 — 드롭다운 · 필드의 안내 글자, 간트의 날짜. 칩의 ×를 누르기 쉽게 키웠다. 알림 숫자와 달력의 일요일 · 다른 달 날짜, 어두운 화면의 `SegmentedControl`도 대비 4.5를 넘긴다
- `Page width="post"`가 넓은 화면에서 왼쪽에 몰리던 것을 가운데로
- `Card`의 제목이 한 줄에서 잘리던 것을 두 줄까지. 높이를 준 카드에서 그림이 눌리던 것
- `kion-check`가 문서대로 쓴 `render={<a href />}`를 제안으로 잡던 것

**지침**

- 만드는 사람의 부탁이 규칙보다 먼저라고 적었다. 부탁대로 한 것은 보고에 적는다
- 컴포넌트마다 파일을 나눴다(29개 → 64개). 쓰는 것만 읽으면 된다. 완성된 화면 예를 4개 → 11개로

**문서 사이트**

- 컴포넌트마다 플레이그라운드 · 옵션별 모양 · 예시 · 속성 표 · 쓰는 토큰. 묶음 8개로 나눠 보인다. 원색과 바뀐 것 화면을 더했다

**그 밖에**

- `AppShell`에 `menu`(헤더의 큰 갈래 메뉴)와 `width="max"`(넓은 모니터에서 1840에 멈춘다)를 더했다. 토큰 `size-layout-max`
- `AppShell`에 `navResizable`을 더했다 — 왼쪽 메뉴의 폭을 끌어서 바꾼다
- 지침을 나눴다 — `docs/start.md`(설치와 연결) · `docs/components/<이름>.md`(컴포넌트마다) · `patterns.md` · `typography.md` · `shape.md` · `check.md`. `ui-rules.md`에 창(DLG) · 폭과 터치(RSP)를 더했다
- 화면 규칙에서 글의 말투(TXT-01)를 지웠다. 말투는 만드는 서비스를 따른다
- 문서 사이트에 검색을 넣었다 — 컴포넌트 · 토큰 · 아이콘 · 규칙을 이름, 다른 이름, 쓰임, 색 코드로 찾는다(Ctrl+K · /)
- 문서 사이트를 시작하기 · 파운데이션 · 컴포넌트 · 패턴 · 규칙으로 다시 짰다

## 0.1.0

- 첫 버전 — 컴포넌트 45개, 밝은 · 어두운 화면, 휴대폰 · 터치, 배치 부품, AI가 읽는 지침, 코드 검사기 `kion-check`
