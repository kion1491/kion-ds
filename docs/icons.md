# 아이콘 — 고르는 법과 기본값

> 그림은 `lucide-react`에서 바로 가져온다. 다른 라이브러리를 섞지 않는다. 기본값은 `theme.css`가 건다.

## 기본값

| | 값 | 바꾸는 법 |
|---|---|---|
| 크기 | 16px | 컴포넌트 안에서는 적지 않는다. 직접 놓을 때만 `className="size-space-20"` — 12 · 16 · 20 · 24 · 28 · 32 · 40 · 48 |
| 선 굵기 | 1.25px. 크기가 바뀌어도 같다. 32px부터는 2px | 바꾸지 않는다 |
| 색 | 옆 글자를 따른다 | 글 없이 혼자 놓이면 `text-neutral-2`, 뜻이 있으면 `text-danger-1` 같은 역할 색 |

`size` · `strokeWidth` · `color` 속성은 쓰지 않는다. 듣지 않거나 모양이 어긋난다.

```tsx
<p className="flex items-center gap-space-gap-icon-m"><Lock />참여자만 볼 수 있습니다</p>
```

- 글과 함께 놓으면 `flex items-center gap-space-gap-icon-*`로 묶는다. 옆 글이 body면 16px, caption이면 `size-space-12`, 제목이면 20px.
- 아이콘만 있는 버튼은 `IconButton`. 처음 보는 사람이 뜻을 모를 아이콘이면 글을 함께 둔 `Button`.
- 켜짐은 채운 그림으로 보인다 — `IconToggle`이 한다. 직접 채우지 않는다.
- 외부 서비스 로고는 아이콘이 아니다. 그 서비스가 주는 그림 파일을 `<img>`로 넣는다.

## 이름표 — 같은 뜻에는 같은 아이콘

표에서 먼저 찾는다. 없으면 https://lucide.dev/icons 에서 고르고, 보고에 "표에 없는 아이콘"으로 적는다. 표는 `tokens/icons.json`에서 만들어진다.

<!-- 이름표 시작 -->
### 움직임 · 방향

`ChevronDown` 펼치기 · 드롭다운, `ChevronUp` 접기, `ChevronLeft` 이전, `ChevronRight` 다음 · 하위로, `ChevronsLeft` 맨 처음으로, `ChevronsRight` 맨 끝으로, `ChevronsUpDown` 위아래로 고르기, `ArrowUp` 늘어남 · 오름차순 · 우선순위 높음, `ArrowDown` 줄어듦 · 내림차순 · 우선순위 낮음, `ArrowLeft` 뒤로 가기, `ArrowRight` 이동 · 바로 가기, `ArrowUpRight` 바깥으로 나가기, `ArrowDownRight` 떨어짐, `ArrowUpDown` 정렬, `ArrowLeftRight` 서로 바꾸기 · 이체, `CornerDownRight` 아래에 딸린 것, `TrendingUp` 오르는 추세, `TrendingDown` 내리는 추세, `Maximize2` 크게 보기, `Minimize2` 작게 보기, `Fullscreen` 전체 화면, `PanelLeft` 왼쪽 메뉴 여닫기, `PanelRight` 오른쪽 패널 여닫기, `Move` 자유롭게 옮기기, `GripVertical` 끌어서 옮기는 손잡이, `ExternalLink` 새 창으로 열기

### 행동

`Plus` 추가, `Minus` 빼기 · 일부 고름 · 우선순위 보통, `X` 닫기 · 입력 지우기 · 빼기, `Check` 완료 · 고름, `Search` 검색, `ListFilter` 필터, `Pencil` 수정 · 이름 바꾸기, `PenLine` 서명 · 글쓰기, `Trash2` 삭제, `Copy` 복사, `ClipboardPaste` 붙여넣기, `Scissors` 잘라내기, `Save` 저장, `Download` 내려받기, `Upload` 올리기 · 파일 놓기, `Share2` 공유, `Send` 보내기, `Reply` 답글, `ReplyAll` 모두에게 답장, `Forward` 전달, `Undo2` 되돌리기, `Redo2` 다시 실행, `RefreshCw` 새로고침, `RotateCcw` 처음으로 되돌리기, `Link` 링크, `Unlink` 연결 끊기, `Paperclip` 파일 첨부, `Printer` 인쇄, `Eye` 보기 · 미리보기, `EyeOff` 숨기기, `ZoomIn` 크게 보기, `ZoomOut` 작게 보기, `Crop` 자르기, `Eraser` 지우개, `Ellipsis` 더 보기(가로), `EllipsisVertical` 더 보기(세로), `Menu` 메뉴 열기, `LogIn` 로그인, `LogOut` 로그아웃, `Power` 끄고 켜기, `Merge` 합치기, `Split` 나누기, `Replace` 바꿔 넣기, `ScanLine` 스캔, `QrCode` QR 코드, `Barcode` 바코드, `MousePointerClick` 눌러 보기, `Hand` 손으로 잡기

### 상태 · 알림

`Info` 안내 · 도움말, `CircleAlert` 오류, `TriangleAlert` 주의, `CircleQuestionMark` 도움말, `CircleCheck` 성공, `CircleX` 실패, `CircleDashed` 아직 시작 전, `CirclePause` 멈춤, `CirclePlay` 재생 · 시작, `CircleSlash` 해당 없음, `Ban` 금지 · 차단, `OctagonAlert` 심각한 위험, `BadgeCheck` 인증됨, `Bell` 알림, `BellOff` 알림 끄기, `BellRing` 울리는 알림, `AlarmClock` 다시 알림 꺼짐, `AlarmClockCheck` 다시 알림 켜짐, `Hourglass` 기다림 · 준비 중, `Loader` 처리 중, `Siren` 우선순위 긴급, `Flag` 우선순위, `Pin` 고정, `PinOff` 고정 풀기, `Star` 즐겨찾기, `Heart` 찜 · 좋아함, `Bookmark` 북마크, `ThumbsUp` 좋아요, `ThumbsDown` 싫어요, `Sparkles` AI, `Target` 목표, `Lock` 잠금 · 권한 없음, `LockOpen` 잠금 풀림, `KeyRound` 비밀번호 · 인증, `Shield` 보호, `ShieldCheck` 안전함, `ShieldAlert` 보안 위험, `Wifi` 인터넷 연결, `WifiOff` 연결 끊김, `Dot` 점 표시

### 사람 · 소통

`User` 사람 · 프로필, `Users` 여러 사람 · 팀, `UserPlus` 사람 초대, `UserMinus` 사람 내보내기, `UserCheck` 승인된 사람, `UserX` 막힌 사람, `UserCog` 권한 관리, `Contact` 연락처, `CircleUser` 내 계정, `IdCard` 사원증, `Baby` 아이, `PersonStanding` 사람 한 명, `Accessibility` 접근성, `MessageCircle` 채팅, `MessageSquare` 댓글, `MessagesSquare` 대화방, `Mail` 메일, `MailOpen` 읽은 메일, `MailCheck` 메일 확인됨, `Inbox` 받은 것 · 비어 있음, `Phone` 전화, `PhoneCall` 통화 중, `PhoneOff` 통화 끊기, `Video` 화상 회의, `VideoOff` 카메라 끔, `Mic` 회의 · 녹음, `MicOff` 마이크 끔, `Headphones` 상담 · 듣기, `Headset` 고객 상담, `Megaphone` 공지 · 홍보, `AtSign` 멘션 · 이메일 주소, `Hash` 주제 · 채널, `Smile` 표정 · 만족, `Frown` 불만족, `Meh` 보통, `SmilePlus` 이모지 반응, `Handshake` 계약 · 제휴, `Vote` 투표, `Languages` 번역 · 언어

### 문서 · 파일

`File` 문서, `FileText` 글이 있는 문서, `FilePlus` 새 문서, `FileCheck` 확인한 문서, `FileX` 열 수 없는 파일, `FileLock` 잠긴 파일, `FileSpreadsheet` 표 파일, `FileImage` 그림 파일, `FileVideo` 영상 파일, `FileAudio` 소리 파일, `FileArchive` 압축 파일, `FileCode` 코드 파일, `FilePen` 고치는 문서, `FileSearch` 문서 찾기, `Files` 문서 여럿, `Folder` 폴더, `FolderOpen` 열린 폴더, `FolderPlus` 새 폴더, `FolderLock` 잠긴 폴더, `Archive` 보관, `ArchiveRestore` 보관에서 꺼내기, `Clipboard` 클립보드, `ClipboardList` 점검표, `ClipboardCheck` 점검 끝, `NotebookPen` 필기, `NotepadText` 메모, `StickyNote` 붙임쪽지, `BookOpen` 읽는 문서 · 위키, `Book` 책, `Library` 자료실, `Newspaper` 소식 · 기사, `ScrollText` 약관 · 기록, `Receipt` 영수증, `ReceiptText` 거래 명세, `Signature` 서명, `Stamp` 도장 · 결재, `Presentation` 발표 자료, `HardDrive` 저장소

### 보기 · 짜임

`House` 홈, `LayoutGrid` 프로젝트, `LayoutDashboard` 대시보드, `LayoutList` 목록과 그림, `LayoutTemplate` 서식, `Grid2x2` 격자 보기, `List` 목록, `ListChecks` 할 일 목록, `ListOrdered` 번호 목록, `ListTodo` 할 일, `ListTree` 계층, `ListPlus` 목록에 넣기, `Table` 표 보기, `Columns3` 열 고르기, `Rows3` 줄 간격, `Kanban` 칸반 보기, `SquareKanban` 보드 안의 카드, `SquareCheck` 체크 항목 · 업무, `GanttChart` 간트 차트, `ChartColumn` 통계 · 대시보드, `ChartLine` 선 그래프, `ChartPie` 비율, `ChartArea` 면 그래프, `ChartBar` 가로 막대, `Gauge` 속도 · 성능, `Activity` 활동 기록, `Workflow` 업무 흐름, `Network` 관계도, `Layers` 겹 · 단계, `Component` 부품, `Blocks` 연동 · 블록

### 글 다듬기

`Bold` 굵게, `Italic` 기울임, `Underline` 밑줄, `Strikethrough` 취소선, `Heading` 제목, `Quote` 인용, `Code` 코드, `CodeXml` 코드 블록, `Type` 글자, `TextCursorInput` 글 입력, `TextAlignStart` 왼쪽 맞춤, `TextAlignCenter` 가운데 맞춤, `TextAlignEnd` 오른쪽 맞춤, `Indent` 들여쓰기, `Outdent` 내어쓰기, `Highlighter` 형광펜, `PaintBucket` 바탕색, `Palette` 색 · 테마, `Pipette` 색 뽑기, `SpellCheck` 맞춤법, `WandSparkles` 자동으로 다듬기

### 시간 · 일정

`Calendar` 날짜 · 일정, `CalendarDays` 일정 화면, `CalendarPlus` 일정 추가, `CalendarCheck` 확정된 일정, `CalendarX` 취소된 일정, `CalendarClock` 예약 · 마감, `CalendarRange` 기간, `Clock` 시각, `History` 기록 · 버전, `Timer` 타이머, `TimerReset` 시간 다시 재기, `Repeat` 되풀이, `Sunrise` 오전 · 출근, `Sunset` 오후 · 퇴근, `Coffee` 쉬는 시간 · 카페, `Plane` 출장 · 여행, `Umbrella` 휴가 · 보험, `PartyPopper` 축하 · 행사, `Cake` 생일, `Gift` 선물 · 혜택

### 돈 · 쇼핑

`CreditCard` 결제, `Wallet` 지갑 · 자산, `WalletCards` 카드 모음, `Banknote` 현금 · 급여, `Coins` 포인트 · 잔돈, `PiggyBank` 저축, `Landmark` 은행 · 기관, `HandCoins` 정산 · 받을 돈, `Percent` 할인율, `BadgePercent` 할인 행사, `Ticket` 이용권 · 표, `TicketPercent` 쿠폰, `Tag` 꼬리표 · 분류, `Tags` 태그 여럿, `ShoppingCart` 장바구니, `ShoppingBag` 쇼핑 · 주문, `Store` 가게, `Package` 택배 상자, `PackageCheck` 배송 완료, `PackageOpen` 반품 · 개봉, `PackageSearch` 배송 조회, `Truck` 배송, `Warehouse` 창고, `Box` 제품, `Boxes` 재고, `Calculator` 계산, `Scale` 비교 · 법무, `Crown` 최고 등급, `Medal` 순위, `Trophy` 목표 달성, `Award` 수상 · 자격, `Gem` 프리미엄

### 장소 · 생활

`MapPin` 장소, `Map` 지도, `Locate` 위치 찾기, `Navigation` 길 안내, `Compass` 둘러보기, `Globe` 외부 서비스, `Building` 건물, `Building2` 회사 · 조직, `Factory` 공장, `School` 학교, `GraduationCap` 교육 · 졸업, `Hospital` 병원, `Church` 예식 · 종교, `Hotel` 숙박, `DoorOpen` 회의실 · 입장, `DoorClosed` 닫힌 방, `Bed` 침대 · 숙소, `Bath` 욕실, `Sofa` 거실 · 가구, `Utensils` 음식 · 식비, `Pizza` 배달 음식, `Beer` 술 · 회식, `Salad` 식단, `Apple` 과일 · 식품, `Car` 자동차, `BusFront` 버스 · 교통, `TrainFront` 기차 · 지하철, `Bike` 자전거, `Fuel` 주유, `SquareParking` 주차, `Ship` 배 · 해운, `Footprints` 걷기, `Dumbbell` 운동, `HeartPulse` 건강 · 심박, `Pill` 약, `Stethoscope` 진료, `Syringe` 접종, `Tent` 캠핑, `TreePine` 숲 · 자연, `Leaf` 친환경, `Flower2` 꽃, `Dog` 강아지, `Cat` 고양이, `PawPrint` 반려동물, `Shirt` 옷, `Clapperboard` 영화 · 문화생활, `Music` 음악, `Gamepad2` 게임, `Sun` 밝은 화면, `Moon` 어두운 화면, `Cloud` 흐림 · 클라우드, `CloudRain` 비, `Snowflake` 눈 · 냉방, `Wind` 바람, `Thermometer` 온도, `Droplets` 습도 · 물, `Flame` 인기 · 불, `Zap` 빠름 · 전기, `Plug` 전원 · 연결, `Lightbulb` 아이디어 · 조명

### 미디어 · 기기

`Image` 그림 · 사진, `ImageOff` 열 수 없는 그림, `ImagePlus` 사진 추가, `Images` 사진 여럿, `Camera` 카메라, `Film` 영상, `Play` 재생, `Pause` 일시 정지, `Square` 멈춤, `SkipBack` 이전 곡, `SkipForward` 다음 곡, `Volume2` 소리, `VolumeX` 소리 끔, `AudioLines` 음성, `Podcast` 팟캐스트, `Radio` 방송, `Tv` 텔레비전, `Cast` 화면 보내기, `Monitor` 기기 설정 따르기, `MonitorSmartphone` 여러 기기, `Laptop` 노트북, `Smartphone` 휴대폰, `Tablet` 태블릿, `Watch` 시계 기기, `Keyboard` 키보드, `Mouse` 마우스, `Battery` 배터리, `BatteryLow` 배터리 부족, `Bluetooth` 블루투스, `Usb` USB

### 일 · 개발

`Briefcase` 회사 일 · 채용, `BriefcaseBusiness` 사업, `Settings` 설정, `Wrench` 수리 · 도구, `Hammer` 만들기, `Construction` 공사 중, `Bug` 오류 신고, `Terminal` 명령 창, `Database` 데이터, `Server` 서버, `CloudUpload` 클라우드에 올리기, `CloudDownload` 클라우드에서 받기, `GitBranch` 갈래, `GitMerge` 코드 합치기, `Cpu` 처리 장치, `Bot` AI 도우미 · 봇, `BrainCircuit` AI 모델, `Webhook` 웹훅, `Variable` 변수, `Braces` JSON, `Binary` 이진 데이터, `TestTube` 시험 · 실험, `FlaskConical` 연구, `Microscope` 분석, `Rocket` 출시, `Puzzle` 확장 기능, `LifeBuoy` 도움 받기, `Fingerprint` 생체 인증, `ScanFace` 얼굴 인증, `Recycle` 재사용, `Atom` 과학
<!-- 이름표 끝 -->
