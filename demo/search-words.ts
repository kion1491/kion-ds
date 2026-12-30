/** 사람들이 부르는 다른 이름 — 검색이 이 말로도 찾는다. | 앞이 화면에 함께 보이는 한글 이름 */
export const WORDS: Record<string, string> = {
  Button: '버튼 | btn cta', IconButton: '아이콘 버튼 | btn', LinkButton: '링크 버튼 | 하이퍼링크 link', ButtonGroup: '버튼 묶음 | btn',
  SplitButton: '나뉜 버튼 | 분할 btn', FloatingButton: '떠 있는 버튼 | 플로팅 fab btn', ActionBar: '선택 막대 | 액션바 일괄 bulk',
  Menu: '메뉴 | 더보기 컨텍스트 context', MenuItem: '메뉴 줄', MenuSection: '메뉴 묶음', MenuDivider: '메뉴 구분선', MenuCheckItem: '메뉴 체크', MenuRadioGroup: '메뉴 하나 고르기', MenuRadioItem: '메뉴 하나 고르기 줄', MenuSub: '하위 메뉴 | 서브메뉴 submenu',
  TextField: '입력창 | 텍스트 인풋 필드 비밀번호 이메일 input', TextArea: '여러 줄 입력 | 텍스트에어리어 textarea', SearchField: '검색창 | 찾기 search', ExpandableSearch: '펼쳐지는 검색 | 찾기', InlineTextField: '줄 안 입력 | 인라인 input', MessageField: '댓글 입력 | 채팅 메시지 comment',
  Checkbox: '체크박스 | 여럿 고르기 check', CheckboxGroup: '체크박스 묶음 | 전체 선택', RadioGroup: '라디오 묶음 | 하나 고르기', Radio: '라디오', Toggle: '토글 | 스위치 켜고 끄기 switch', IconToggle: '아이콘 토글 | 즐겨찾기 좋아요 북마크', SegmentedControl: '세그먼트 | 보기 전환 segment',
  ChipGroup: '칩 묶음 | 필터 거르기 filter', Chip: '칩 | 필터 거르기 filter', InputChip: '입력 칩 | 고른 조건 필터', AvatarChip: '사람 칩 | 담당자',
  Dropdown: '드롭다운 | 셀렉트 콤보박스 선택 상자 select combobox', InlineDropdown: '줄 안 드롭다운 | 셀렉트 select',
  DateField: '날짜 입력 | 데이트피커 달력 date picker', DateRangeField: '기간 입력 | 날짜 range', TimeField: '시각 입력 | 시간 time', InlineDateField: '줄 안 날짜',
  ColorPicker: '색 고르기 | 컬러피커 색상 color', DropZone: '파일 놓는 자리 | 드래그 업로드 첨부 upload', FileButton: '파일 버튼 | 업로드 첨부 upload',
  Tooltip: '툴팁 | 말풍선 도움말 설명 hint', Truncate: '글 자르기 | 말줄임 ellipsis', Popover: '팝오버 | 팝업 말풍선 popup', PopoverClose: '팝오버 닫기', EmojiCell: '이모지 칸 | 이모티콘', AppTile: '앱 칸 | 바로가기',
  Dialog: '창 | 팝업 모달 다이얼로그 modal popup', DialogClose: '창 닫기 버튼', AlertDialog: '확인 창 | 되묻기 삭제 확인 알럿 팝업 경고 confirm alert', Panel: '옆 패널 | 사이드 상세 드로어 drawer side',
  toast: '토스트 | 알림 스낵바 결과 snackbar', Toaster: '토스트 자리 | 알림',
  List: '목록 | 리스트', ListItem: '목록 줄 | 리스트', DragHandle: '끄는 손잡이 | 드래그 순서', RowAction: '줄 끝 더보기', LeadingTile: '줄 앞 그림 칸',
  Table: '표 | 테이블 그리드 데이터 grid', Tree: '트리 | 조직도 폴더 계층', Calendar: '달력 | 캘린더 일정', GanttChart: '간트 차트 | 일정 타임라인', Chart: '차트 | 그래프 막대 선 도넛 통계 graph',
  Meter: '비율 막대 | 진행률 게이지 gauge', MeterBar: '비율 막대만 | 게이지', Statistic: '큰 숫자 | 통계 지표 kpi', Card: '카드 | 위젯 상자 box', CardGrid: '카드 격자 | 그리드 grid',
  Avatar: '사람 사진 | 아바타 프로필', AvatarGroup: '사람 사진 묶음 | 참여자', UserProfile: '사람 정보 | 프로필', Meta: '보조 정보 줄 | 날짜 작성자',
  InfoTag: '정보 태그 | 라벨 뱃지 label', StatusTag: '상태 태그 | 라벨', StatusChip: '상태 칩 | 상태 바꾸기', Priority: '우선순위 | 긴급', NotificationBadge: '알림 숫자 | 뱃지 배지 badge', Count: '개수 | 숫자', Dot: '점 | 색', ColorBar: '색 띠',
  InlineBanner: '안내 띠 | 배너 경고 알림 alert', EmptyState: '빈 화면 | 없음 empty', Spinner: '기다림 | 로딩 스피너 loading', Skeleton: '뼈대 | 로딩 스켈레톤 loading', ProgressBar: '진행 막대 | 로딩 업로드 progress',
  Tabs: '탭', TabList: '탭 줄', Tab: '탭 하나', TabPanel: '탭 내용', Breadcrumb: '경로 | 브레드크럼 위치', Pagination: '쪽 번호 | 페이지네이션 페이징 paging',
  Accordion: '접고 펼치기 | 아코디언 collapse', Divider: '구분선 | 디바이더 line',
  AppShell: '앱 틀 | 헤더 사이드바 메뉴 gnb lnb layout', Page: '화면 틀 | 페이지 제목', Section: '덩어리 | 섹션 구역', Toolbar: '도구 줄 | 툴바 필터 거르기', Form: '폼 | 양식 입력', FormRow: '폼 한 줄 | 나란히',
  SaveBar: '저장 줄 | 아래 붙는 저장 버튼 sticky save', CenterPage: '가운데 한 칸 화면 | 로그인 가입 완료 login signup', Hero: '큰 머리 | 히어로 랜딩 배너 첫 화면 landing', AnchorNav: '화면 목차 | 앵커 스크롤 toc', ScrollArea: '스크롤 자리 | 넘침 scroll',
  NumberField: '숫자 입력 | 수량 인원 금액 스테퍼 stepper number', ImageGrid: '사진 격자 | 갤러리 이미지 순서 gallery', Board: '보드 | 칸반 끌어 옮기기 드래그 kanban', Timetable: '시간표 | 회의실 예약 스케줄 booking', Legend: '범례 | 색 설명', DescriptionList: '이름과 값 | 상세 정보 요약 주문 금액 definition', DescriptionItem: '이름과 값 한 줄',
  MessageList: '대화 | 채팅 메신저 chat', Message: '말풍선 | 채팅 메시지 bubble chat', TypingIndicator: '적는 중 표시 | 타이핑', StatisticGrid: '숫자 상자 묶음 | 통계 지표 요약 kpi', Steps: '단계 | 스테퍼 진행 순서 배송 stepper', ListGroup: '목록 묶음 | 날짜별 그룹',
};

export const PAGE_WORDS: Record<string, string> = {
  '': '설치 프롬프트 처음 install start', 'guide/install': '설치 install', 'guide/docs': '지침 구조 파일 claude.md', 'guide/changes': '변경 이력 새 버전 changelog', 'foundations/primitives': '팔레트 원시 색상 hex palette', 'foundations/color': '색상 컬러 다크모드 어두운 화면 color dark',
  'foundations/typography': '글꼴 폰트 타이포그래피 글씨 font', 'foundations/shape': '둥글기 그림자 선 높이 크기 radius shadow', 'foundations/layout': '레이아웃 여백 간격 그리드 반응형 폭 layout spacing',
  'foundations/icons': '아이콘 그림 lucide icon', 'foundations/tokens': '토큰 변수 값 token', 'components/all': '컴포넌트 전부', components: '컴포넌트 전체 목록',
  'patterns/guide': '패턴 쓰는 법 복사', 'patterns/frame': '서비스 틀 뼈대 레이아웃 메뉴 셸 layout shell frame', 'patterns/projects': '카드 목록 격자 갤러리 프로젝트 즐겨찾기 card grid', 'patterns/search': '통합 검색 결과 찾기 search result', 'patterns/my-day': '개인 홈 오늘 할 일 투두 마이페이지 home todo', 'patterns/report': '보고서 매출 통계 지표 분석 리포트 report analytics', 'patterns/task-detail': '업무 상세 댓글 하위 업무 이슈 detail issue',
  'patterns/customer': '고객 거래처 회원 직원 상세 프로필 customer crm', 'patterns/step-form': '단계 신청 휴가 위저드 마법사 wizard step', 'patterns/quick-add': '창 팝업 모달 만들기 추가 등록 create modal', 'patterns/account': '내 계정 프로필 알림 비밀번호 마이페이지 account profile', 'patterns/members': '구성원 멤버 권한 초대 사용자 관리 관리자 어드민 members admin', 'patterns/signup': '회원 가입 약관 동의 signup register', 'patterns/onboarding': '온보딩 처음 시작 환영 onboarding welcome',
  'patterns/landing': '랜딩 소개 홈페이지 마케팅 landing', 'patterns/checkout': '결제 주문 장바구니 구매 checkout cart', 'patterns/booking': '예약 상담 진료 시간 고르기 booking reservation', 'patterns/roadmap': '간트 기간 로드맵 일정표 계획 gantt roadmap', 'patterns/approvals': '결재 승인 반려 전자결재 approval', 'patterns/notifications': '알림 소식 읽음 notification inbox', 'patterns/post': '게시글 공지 댓글 게시판 블로그 post article comment',
  'patterns/complete': '완료 성공 끝 결과 done success', 'patterns/not-found': '404 403 500 오류 권한 없음 에러 error', 'patterns/states': '로딩 스켈레톤 빈 화면 실패 loading empty error',
  'patterns/tasks': '목록 화면 표 업무 list table', 'patterns/dashboard': '대시보드 홈 통계', 'patterns/settings': '설정 폼 만들기 form', 'patterns/schedule': '일정 달력 calendar', 'patterns/login': '로그인 가입 login signup 인증', 'patterns/pricing': '요금제 가격 추천 pricing plan 랜딩', 'patterns/board': '칸반 보드 kanban 단계 끌기', 'patterns/chat': '대화 채팅 메신저 chat', 'patterns/order': '주문 배송 결제 상세 order', 'patterns/rooms': '회의실 예약 시간표 booking', 'patterns/product': '상품 등록 긴 양식 목차 사진',
  rules: '규칙 원칙 금지 claude.md', 'rules/ui': 'UI UX 규칙', 'rules/check': '검사 린트 kion-check lint',
};

/** 아이콘을 뜻이 아니라 생김새로 부르는 말 */
export const ICON_WORDS: Record<string, string> = { Trash2: '휴지통', Settings: '톱니바퀴 gear', Search: '돋보기', Ellipsis: '점 세 개 더보기 dots', Menu: '햄버거 줄 세 개', X: '엑스 닫기', Star: '별', Pencil: '연필', Bell: '종', House: '집', Lock: '자물쇠', Eye: '눈', Paperclip: '클립', ThumbsUp: '엄지', Pin: '압정', Folder: '폴더', Sun: '해', Moon: '달', Link: '사슬', Users: '사람들', User: '사람', Plus: '더하기', Minus: '빼기', ListFilter: '깔때기', RefreshCw: '새로고침', Clock: '시계', TriangleAlert: '세모 느낌표' };
