# 토큰 이름표 — 화면을 직접 짤 때 쓰는 Tailwind 클래스

> 자동 생성 파일(`npm run build`). 여기 없는 이름은 스타일이 나오지 않는다. 지어내지 않는다.
> ◦ 표시는 `hover:이름-hover` · `active:이름-pressed`가 있다.
> 색은 어두운 화면에서, 간격과 크기는 좁은 화면과 터치에서 저절로 바뀐다. `dark:`로 색을 따로 적지 않는다.
> 간격은 자리 이름(`space-layout-*` · `space-inset-*` · `space-gap-*`)을 먼저 찾고, 없을 때만 숫자 이름(`space-8`)을 쓴다.

## 글자

| 클래스 | 쓰는 곳 |
|---|---|
| `text-heading-1-bold` | 온보딩처럼 화면을 여는 가장 큰 제목에 사용합니다. |
| `text-heading-1-medium` | 온보딩처럼 화면을 여는 가장 큰 제목에 사용합니다. |
| `text-heading-1-regular` | 온보딩처럼 화면을 여는 가장 큰 제목에 사용합니다. |
| `text-heading-2-bold` | 로그인 안내처럼 큰 영역을 여는 제목에 사용합니다. |
| `text-heading-2-medium` | 로그인 안내처럼 큰 영역을 여는 제목에 사용합니다. |
| `text-heading-2-regular` | 로그인 안내처럼 큰 영역을 여는 제목에 사용합니다. |
| `text-heading-3-bold` | 프로젝트 헤더처럼 화면 제목에 사용합니다. |
| `text-heading-3-medium` | 프로젝트 헤더처럼 화면 제목에 사용합니다. |
| `text-heading-3-regular` | 프로젝트 헤더처럼 화면 제목에 사용합니다. |
| `text-heading-4-bold` | Dialog와 대시보드 위젯처럼 영역 제목에 사용합니다. |
| `text-heading-4-medium` | Dialog와 대시보드 위젯처럼 영역 제목에 사용합니다. |
| `text-heading-4-regular` | Dialog와 대시보드 위젯처럼 영역 제목에 사용합니다. |
| `text-heading-5-bold` | 프로젝트 카드처럼 카드와 Alert Dialog의 제목에 사용합니다. |
| `text-heading-5-medium` | 프로젝트 카드처럼 카드와 Alert Dialog의 제목에 사용합니다. |
| `text-heading-5-regular` | 프로젝트 카드처럼 카드와 Alert Dialog의 제목에 사용합니다. |
| `text-body-bold` | 글 본문, Menu, Button, 입력처럼 기본 글자에 사용합니다. |
| `text-body-medium` | 글 본문, Menu, Button, 입력처럼 기본 글자에 사용합니다. |
| `text-body-regular` | 글 본문, Menu, Button, 입력처럼 기본 글자에 사용합니다. |
| `text-caption-bold` | 날짜, 카운트, Chip처럼 보조 정보에 사용합니다. |
| `text-caption-medium` | 날짜, 카운트, Chip처럼 보조 정보에 사용합니다. |
| `text-caption-regular` | 날짜, 카운트, Chip처럼 보조 정보에 사용합니다. |
| `text-body-link` | 글 · 댓글 본문과 안내 문구 안의 하이퍼링크에 사용합니다. 색은 text-brand-1입니다. |
| `text-caption-link` | 보조 글 안의 링크와 약관 링크에 사용합니다. 색은 text-brand-1입니다. |
| `text-body-strikethrough` | 끝난 업무 · 할 일 · 하위 업무 제목에 사용합니다. 색은 text-neutral-4입니다. |
| `text-caption-strikethrough` | Calendar 불참 일정 제목처럼 12 글의 취소선에 사용합니다. |

## 글자 색

| 클래스 | 쓰는 곳 |
|---|---|
| `text-neutral-1` | 가장 먼저 읽혀야 하는 기본 글자와 아이콘에 사용합니다. 예: 제목, 본문, 버튼 글자. ◦ |
| `text-neutral-2` | 기본보다 한 단계 낮춰 읽히는 보조 글자와 아이콘에 사용합니다. 예: 작성자 이름, 보조 설명, Tab 글자. ◦ |
| `text-neutral-3` | 내용을 거드는 부가 정보에 사용합니다. 예: 날짜, 시각, 개수. ◦ |
| `text-neutral-4` | 가장 약하게 보일 글자와 아이콘에 사용합니다. 예: 플레이스홀더, 보조 아이콘. ◦ |
| `text-neutral-disabled` | 비활성 상태인 글자와 아이콘에 사용합니다. |
| `text-inverse-1` | 어둡거나 진한 면 위의 기본 글자와 아이콘에 사용합니다. 예: Tooltip 글자, 주요 버튼 글자, 켜진 Checkbox 표시. ◦ |
| `text-inverse-2` | 어두운 면 위의 보조 글자와 아이콘에 사용합니다. ◦ |
| `text-inverse-3` | 어두운 면 위의 부가 정보에 사용합니다. 예: 세로 Menu 글자. ◦ |
| `text-inverse-disabled` | 진하게 채운 요소가 비활성일 때 그 위의 글자와 아이콘에 사용합니다. 예: 비활성 주요 버튼 글자. |
| `text-brand-1` | 링크와 브랜드 색으로 강조할 글자, 아이콘에 사용합니다. 예: 링크, 멘션. 고른 항목의 표시와 글자는 text-brand-selected를 씁니다. ◦ |
| `text-brand-2` | 옅은 브랜드 면 위의 글자와 아이콘에 사용합니다. ◦ |
| `text-danger-1` | 위험이나 오류를 알리는 글자와 아이콘에 사용합니다. 예: 오류 메시지, Menu 위험 항목. ◦ |
| `text-warning-1` | 주의를 알리는 글자와 아이콘에 사용합니다. 예: 주의 메시지. ◦ |
| `text-success-1` | 성공을 알리는 글자와 아이콘에 사용합니다. 예: 성공 메시지. ◦ |
| `text-info-1` | 안내를 알리는 글자와 아이콘에 사용합니다. 예: 안내 메시지. ◦ |
| `text-brand-selected` | 고른 항목의 선택 표시와 글자에 사용합니다. 예: 선택 표시(✓), 켜진 여럿 고르는 Chip 글자, Segmented Control 고른 글자. ◦ |

## 바탕 색

| 클래스 | 쓰는 곳 |
|---|---|
| `bg-neutral-1` | 내용이 올라가는 기본 면에 사용합니다. 가장 많이 쓰는 면 색입니다. 예: Card, 잠깐 뜨는 창, Text Field. ◦ |
| `bg-neutral-2` | 기본 면 뒤에 깔리는 바탕과, 기본 면과 나눠 보일 영역에 사용합니다. 예: 화면 배경, 표 묶음 줄. ◦ |
| `bg-neutral-3` | 옅은 회색으로 채워 주변과 구분하는 면에 사용합니다. 예: Input Chip, Segmented Control 트랙, 채움형 입력 영역. ◦ |
| `bg-neutral-4` | 흰 배경 위에서 구분되는 작은 회색 면에 사용합니다. 예: 목록 앞 타일(Leading Tile). ◦ |
| `bg-neutral-5` | 회색 면 위에서 한 번 더 구분해야 하는 면에 사용합니다. ◦ |
| `bg-neutral-6` | 흰 바탕 위에서도 모양이 또렷이 보여야 하는 진한 회색 면에 사용합니다. 예: 꺼진 Toggle. ◦ |
| `bg-neutral-disabled` | 비활성 상태인 요소의 면에 사용합니다. 예: 비활성 Text Field, Checkbox. |
| `bg-inverse-1` | 밝은 화면 위에 어둡게 띄우는 기본 면에 사용합니다. ◦ |
| `bg-inverse-2` | 어두운 면 가운데 기본보다 한 단계 옅은 면에 사용합니다. 고른 항목을 어둡게 뒤집어 보이는 선택에도 씁니다. 예: Tooltip, 켜진 하나 고르는 Chip. ◦ |
| `bg-inverse-3` | 어두운 면 가운데 두 단계 옅은 면에 사용합니다. ◦ |
| `bg-inverse-4` | 어두운 면 가운데 세 단계 옅은 면에 사용합니다. ◦ |
| `bg-inverse-5` | 어두운 면 가운데 가장 옅은 면에 사용합니다. ◦ |
| `bg-inverse-6` | 기본 어두운 면보다 더 진하게 둘 면에 사용합니다. ◦ |
| `bg-inverse-disabled` | 진하게 채운 요소가 비활성일 때의 면에 사용합니다. 예: 비활성 주요 버튼. |
| `bg-brand-1` | 가장 강조할 행동과 켜진 상태의 면에 사용합니다. 예: 주요 버튼, 켜진 Checkbox · Radio · Toggle. 고른 항목을 옅게 칠할 때는 bg-brand-selected를 씁니다. ◦ |
| `bg-brand-2` | 선택과 관계없이 브랜드 색으로 옅게 칠하는 면에 사용합니다. 예: 담당자 칩. 고른 항목을 옅게 칠할 때는 bg-brand-selected를 씁니다. ◦ |
| `bg-brand-3` | 가장 옅은 브랜드 면으로, 넓은 영역을 은은하게 표시할 때 사용합니다. 예: 캘린더 오늘 칸. ◦ |
| `bg-brand-4` | 브랜드 테두리 요소의 흰 면에 사용합니다. Hover와 Pressed에서는 옅은 브랜드 색으로 바뀝니다. 예: 파일 놓는 자리. ◦ |
| `bg-danger-1` | 위험이나 오류를 알리는 진한 면에 사용합니다. 예: 위험 버튼, 오류 Toast, Badge. ◦ |
| `bg-danger-2` | 위험이나 오류를 알리는 옅은 면에 사용합니다. 예: 오류 배너. ◦ |
| `bg-warning-1` | 주의를 알리는 진한 면에 사용합니다. ◦ |
| `bg-warning-2` | 주의를 알리는 옅은 면에 사용합니다. 예: 주의 배너. ◦ |
| `bg-success-1` | 성공을 알리는 진한 면에 사용합니다. ◦ |
| `bg-success-2` | 성공을 알리는 옅은 면에 사용합니다. 예: 성공 배너. ◦ |
| `bg-info-1` | 안내를 알리는 진한 면에 사용합니다. ◦ |
| `bg-info-2` | 안내를 알리는 옅은 면에 사용합니다. 예: 안내 배너. ◦ |
| `bg-overlay-1` | 위에 뜬 창 뒤를 가리는 뒤를 가리는 어두운 막에 사용합니다. 예: Alert Dialog. |
| `bg-overlay-2` | 내용을 크게 볼 때 뒤를 가장 어둡게 가리는 배경에 사용합니다. 예: 그림 크게 보기. |
| `bg-brand-selected` | 고른 항목을 옅게 칠하는 면에 사용합니다. 예: 선택된 Menu Item, 목록 줄, 켜진 여럿 고르는 Chip. 켜져서 면을 꽉 채우는 컨트롤은 bg-brand-1을 씁니다. ◦ |
| `bg-overlay-3` | 사진 위에 흰 글자나 아이콘을 올릴 때 덮는 옅은 뒤를 가리는 어두운 막에 사용합니다. 예: Avatar 넘친 수. |

## 테두리 색

| 클래스 (`border`와 함께) | 쓰는 곳 |
|---|---|
| `border-neutral-1` | 면의 경계를 그리는 기본 테두리에 사용합니다. 예: Text Field, Card, 보조 버튼. ◦ |
| `border-neutral-2` | 목록과 영역을 나누는 구분선에 사용합니다. ◦ |
| `border-neutral-3` | 기본 테두리보다 또렷한 경계가 필요할 때 사용합니다. ◦ |
| `border-neutral-4` | 테두리만으로 모양을 알아봐야 하는 컨트롤에 사용합니다. 흰 바탕에서 3:1 대비를 넘습니다. 예: Checkbox, Radio. ◦ |
| `border-neutral-5` | 가장 진하게 강조할 테두리에 사용합니다. 예: Menu Panel. ◦ |
| `border-neutral-disabled` | 비활성 상태인 테두리에 사용합니다. |
| `border-neutral-focus` | 키보드 Focus와 입력 중인 상태를 보이는 테두리에 사용합니다. 예: Focus 링, 입력 중인 Text Field. |
| `border-inverse-disabled` | 진하게 채운 요소가 비활성일 때의 테두리에 사용합니다. 예: 쓸 수 없는 주요 버튼. |
| `border-inverse-focus` | Focus 링 안쪽 흰 선에 사용합니다. 어두운 바탕에서도 링이 보이게 합니다. |
| `border-brand-1` | 브랜드 색 테두리에 사용합니다. 예: 파일 놓는 자리. 고른 항목의 테두리는 border-brand-selected를 씁니다. ◦ |
| `border-brand-2` | 옅은 브랜드 테두리에 사용합니다. 예: 라벨. ◦ |
| `border-danger-1` | 위험이나 오류를 알리는 테두리에 사용합니다. 예: 오류가 난 Text Field. ◦ |
| `border-warning-1` | 주의를 알리는 테두리에 사용합니다. 예: 주의 배너. ◦ |
| `border-success-1` | 성공을 알리는 테두리에 사용합니다. 예: 성공 배너. ◦ |
| `border-info-1` | 안내를 알리는 테두리에 사용합니다. 예: 안내 배너. ◦ |
| `border-brand-selected` | 고른 항목의 테두리와 밑줄에 사용합니다. 예: Tab 밑줄, 켜진 여럿 고르는 Chip. ◦ |

## 간격 · 크기

| 이름 (`gap-` · `p-` · `mt-` · `h-` · `w-` 뒤에 붙인다) | 쓰는 곳 |
|---|---|
| `space-2` | 2px · 컴포넌트 안의 작은 간격과 여백 구간 값입니다. |
| `space-4` | 4px · 컴포넌트 안의 작은 간격과 여백 구간 값입니다. |
| `space-6` | 6px · 컴포넌트 안의 작은 간격과 여백 구간 값입니다. |
| `space-8` | 8px · 컴포넌트 안의 작은 간격과 여백 구간 값입니다. |
| `space-12` | 12px · 컴포넌트 · 카드의 안쪽 여백과 요소 크기 구간 값입니다. |
| `space-16` | 16px · 컴포넌트 · 카드의 안쪽 여백과 요소 크기 구간 값입니다. |
| `space-20` | 20px · 컴포넌트 · 카드의 안쪽 여백과 요소 크기 구간 값입니다. |
| `space-24` | 24px · 컴포넌트 · 카드의 안쪽 여백과 요소 크기 구간 값입니다. |
| `space-32` | 32px · Layout 여백과 묶음 · 섹션 사이 구간 값입니다. |
| `space-40` | 40px · Layout 여백과 묶음 · 섹션 사이 구간 값입니다. |
| `space-48` | 48px · Layout 여백과 묶음 · 섹션 사이 구간 값입니다. |
| `space-64` | 64px · 화면 안의 큰 덩어리 사이와 크게 보여야 하는 요소 구간 값입니다. |
| `space-80` | 80px · 화면 안의 큰 덩어리 사이와 크게 보여야 하는 요소 구간 값입니다. |
| `space-0` | 0px · 여백 없이 일부러 붙이는 자리에 사용합니다. 값을 빠뜨린 자리와 구분됩니다. |
| `space-10` | 10px · 컴포넌트 안의 작은 간격과 여백 구간 값입니다. |
| `space-28` | 28px · 컴포넌트 · 카드의 안쪽 여백과 요소 크기 구간 값입니다. |
| `space-72` | 72px · 화면 안의 큰 덩어리 사이와 크게 보여야 하는 요소 구간 값입니다. |
| `space-36` | 36px · Layout 여백과 묶음 · 섹션 사이 구간 값입니다. 목록 줄 높이(size/list/m)가 이 값을 씁니다. |
| `space-96` | 96px · 깊은 단계 들여쓰기 구간 값입니다. |
| `space-120` | 120px · 깊은 단계 들여쓰기 구간 값입니다. |
| `size-control-xs` | 24px (터치 32px) · 줄 안처럼 가장 좁은 자리의 컨트롤 높이에 사용합니다. 예: 목록 · 표 줄 안 컨트롤. |
| `space-inset-control-xs` | 6px · XS 컨트롤(24)의 좌우 여백에 사용합니다. 위아래 여백은 컨트롤 높이가 정합니다. |
| `space-gap-icon-xs` | 6px · XS 컨트롤과 목록 줄 안에서 아이콘 틀과 글자 사이에 사용합니다. |
| `space-gap-control-xs` | 6px · 나란히 놓인 XS 컨트롤 사이에 사용합니다. |
| `size-control-s` | 28px (터치 36px) · 촘촘한 영역의 컨트롤 높이에 사용합니다. 예: 표 위 도구. |
| `space-inset-control-s` | 8px · S 컨트롤(28)의 좌우 여백에 사용합니다. 위아래 여백은 컨트롤 높이가 정합니다. |
| `space-gap-icon-s` | 6px · S 컨트롤과 목록 줄 안에서 아이콘 틀과 글자 사이에 사용합니다. |
| `space-gap-control-s` | 8px · 나란히 놓인 S 컨트롤 사이에 사용합니다. |
| `size-control-m` | 32px (터치 40px) · 늘 보이는 도구의 높이에 사용합니다. 컨트롤의 기본 높이입니다. 예: 툴바, 필터, 일반 버튼. |
| `space-inset-control-m` | 12px · M 컨트롤(32)의 좌우 여백에 사용합니다. 위아래 여백은 컨트롤 높이가 정합니다. |
| `space-gap-icon-m` | 8px · M 컨트롤과 목록 줄 안에서 아이콘 틀과 글자 사이에 사용합니다. |
| `space-gap-control-m` | 12px · 나란히 놓인 M 컨트롤 사이에 사용합니다. |
| `size-control-l` | 40px (터치 48px) · 창 안의 입력과 확인 동작 높이에 사용합니다. 예: Dialog의 확인 버튼, 입력 필드. |
| `space-inset-control-l` | 16px · L 컨트롤(40)의 좌우 여백에 사용합니다. 위아래 여백은 컨트롤 높이가 정합니다. |
| `space-gap-icon-l` | 8px · L 컨트롤과 목록 줄 안에서 아이콘 틀과 글자 사이에 사용합니다. |
| `space-gap-control-l` | 16px · 나란히 놓인 L 컨트롤 사이에 사용합니다. |
| `size-control-xl` | 48px (터치 56px) · 그 화면의 주인공인 입력과 주요 버튼 높이에 사용합니다. 한 화면에 한 묶음만 씁니다. 예: 로그인 입력과 버튼. |
| `space-inset-control-xl` | 20px · XL 컨트롤(48)의 좌우 여백에 사용합니다. 위아래 여백은 컨트롤 높이가 정합니다. |
| `space-gap-icon-xl` | 8px · XL 컨트롤과 목록 줄 안에서 아이콘 틀과 글자 사이에 사용합니다. |
| `space-gap-control-xl` | 20px · 나란히 놓인 XL 컨트롤 사이에 사용합니다. |
| `size-list-m` | 36px (터치 44px) · 목록 줄의 기본 높이에 사용합니다. 예: Menu, Panel 안 목록. |
| `size-list-l` | 40px (터치 48px) · 창 안에서 골라 확정하는 목록 줄 높이에 사용합니다. 예: Dialog 안 담당자 고르기 목록. |
| `space-inset-container-s` | 16px · 작은 상자의 안쪽 여백에 사용합니다. 상하좌우 같은 값입니다. 예: 작은 카드, 그리드 카드. |
| `space-inset-container-m` | 24px (태블릿 24px · 휴대폰 16px) · 일반 상자와 창의 안쪽 여백에 사용합니다. 상하좌우 같은 값입니다. 예: 일반 카드, Dialog, 옆 Panel, 게시물. |
| `size-layout-rail` | 64px · 화면 맨 왼쪽, 서비스 아이콘이 있는 레일의 폭에 사용합니다. |
| `size-layout-header` | 48px (터치 56px) · 화면 맨 위 헤더의 높이에 사용합니다. 안에 놓는 컨트롤은 m입니다. |
| `size-layout-lnb` | 256px · 서비스 안 메뉴(LNB)의 폭에 사용합니다. 안쪽 여백 16 + 내용 224 + 16입니다. |
| `size-layout-max` | 1840px · 넓은 모니터에서 화면 틀(헤더 안 · 메뉴 · 본문)이 멈추는 폭에 사용합니다. AppShell width="max"가 씁니다. |
| `size-layout-panel-s` | 400px · 목록을 보는 오른쪽 Panel의 폭에 사용합니다. |
| `space-layout-margin` | 32px (태블릿 24px · 휴대폰 16px) · 콘텐츠 영역의 좌우 마진과 페이지 헤더의 좌우 여백에 사용합니다. |
| `space-layout-gutter` | 24px (태블릿 24px · 휴대폰 16px) · 컬럼 사이와 반복되는 아이템 사이에 사용합니다. |
| `space-layout-top` | 24px (태블릿 24px · 휴대폰 16px) · 헤더 아래에서 화면 첫 내용(페이지 헤더)까지의 여백에 사용합니다. |
| `space-layout-group` | 24px (태블릿 24px · 휴대폰 16px) · 제목 없이 나뉘는 그룹 사이와 페이지 헤더 아래에 사용합니다. |
| `space-layout-section` | 48px (태블릿 40px · 휴대폰 32px) · 제목(Heading 4)이 있는 1단 섹션의 위 여백에 사용합니다. |
| `space-layout-section-title` | 16px (태블릿 16px · 휴대폰 12px) · 섹션 제목(Heading 4) 아래에서 내용까지의 여백에 사용합니다. |
| `size-layout-post` | 680px · 글 · 업무이 보이는 폭에 사용합니다. 글 카드, 넓은 Panel, Dialog L이 함께 씁니다. |
| `size-layout-panel-l` | 680px · 글 · 업무 상세처럼 게시물을 읽고 고치는 넓은 Panel의 폭에 사용합니다. 값은 size/layout/post를 따릅니다. |
| `space-layout-fab` | 24px (태블릿 24px · 휴대폰 16px) · Floating Button · Action Bar처럼 뜬 UI와 뜨는 영역 끝 사이, 같이 뜬 UI끼리 사이의 여백에 사용합니다. |

## 둥글기 · 그림자

| 클래스 | 쓰는 곳 |
|---|---|
| `rounded-0` | 화면 끝에 붙은 Panel, 다른 요소에 붙은 쪽 모서리처럼 둥글리지 않는 자리에 사용합니다. |
| `rounded-2` | 아주 작은 요소의 모서리에 사용합니다. |
| `rounded-4` | 눌러서 쓰는 컨트롤의 모서리에 사용합니다. 기본 둥글기입니다. |
| `rounded-6` | 둥글기 4인 요소 바깥 2px에 그리는 선의 모서리에 사용합니다. |
| `rounded-8` | 내용을 담는 상자의 모서리에 사용합니다. |
| `rounded-10` | 둥글기 8인 요소 바깥 2px에 그리는 선의 모서리에 사용합니다. |
| `rounded-12` | 화면 위에 떠 있는 창의 모서리에 사용합니다. |
| `rounded-16` | 크게 둥글려야 하는 사각형의 모서리에 사용합니다. |
| `shadow-1` | Raised · 접기 버튼, 이동 버튼, 손잡이처럼 다른 영역 위에 걸쳐 놓이는 작은 조작 요소에 사용합니다. |
| `shadow-2` | Popover · Dropdown, Menu, Date Picker, Tooltip처럼 누른 것에 연결되어 잠깐 뜨는 창에 사용합니다. 테두리(`border`)를 함께 둡니다. |
| `shadow-3` | Elevated · Dialog, 오른쪽 Panel, Toast, Floating Button, Action Bar처럼 화면 위에 따로 서는 요소에 사용합니다. |
