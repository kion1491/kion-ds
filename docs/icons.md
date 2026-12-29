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
| 뜻 | 이름 |
|---|---|
| 다시 알림 꺼짐 | `AlarmClock` |
| 다시 알림 켜짐 | `AlarmClockCheck` |
| 줄어듦 · 내림차순 · 우선순위 낮음 | `ArrowDown` |
| 이동 · 바로 가기 | `ArrowRight` |
| 늘어남 · 오름차순 · 우선순위 높음 | `ArrowUp` |
| 알림 | `Bell` |
| 알림 끄기 | `BellOff` |
| 읽는 문서 · 위키 | `BookOpen` |
| 북마크 | `Bookmark` |
| 제품 | `Box` |
| 날짜 · 일정 | `Calendar` |
| 완료 · 고름 | `Check` |
| 펼치기 · 드롭다운 | `ChevronDown` |
| 이전 | `ChevronLeft` |
| 다음 · 하위로 | `ChevronRight` |
| 접기 | `ChevronUp` |
| 오류 | `CircleAlert` |
| 도움말 | `CircleQuestionMark` |
| 시각 | `Clock` |
| 코드 | `Code` |
| 복사 | `Copy` |
| 점 표시 | `Dot` |
| 내려받기 | `Download` |
| 더 보기(가로) | `Ellipsis` |
| 더 보기(세로) | `EllipsisVertical` |
| 새 창으로 열기 | `ExternalLink` |
| 보기 · 미리보기 | `Eye` |
| 문서 | `File` |
| 잠긴 파일 | `FileLock` |
| 표 파일 | `FileSpreadsheet` |
| 글이 있는 문서 | `FileText` |
| 열 수 없는 파일 | `FileX` |
| 우선순위 | `Flag` |
| 폴더 | `Folder` |
| 외부 서비스 | `Globe` |
| 격자 보기 | `Grid2x2` |
| 끌어서 옮기는 손잡이 | `GripVertical` |
| 저장소 | `HardDrive` |
| 기다림 · 준비 중 | `Hourglass` |
| 홈 | `House` |
| 그림 · 사진 | `Image` |
| 열 수 없는 그림 | `ImageOff` |
| 안내 · 도움말 | `Info` |
| 프로젝트 | `LayoutGrid` |
| 링크 | `Link` |
| 목록 | `List` |
| 필터 | `ListFilter` |
| 위치 찾기 | `Locate` |
| 잠금 · 권한 없음 | `Lock` |
| 로그아웃 | `LogOut` |
| 메일 | `Mail` |
| 장소 | `MapPin` |
| 메뉴 열기 | `Menu` |
| 채팅 | `MessageCircle` |
| 댓글 | `MessageSquare` |
| 회의 · 녹음 | `Mic` |
| 빼기 · 일부 고름 · 우선순위 보통 | `Minus` |
| 기기 설정 따르기 | `Monitor` |
| 어두운 화면 | `Moon` |
| 파일 첨부 | `Paperclip` |
| 수정 · 이름 바꾸기 | `Pencil` |
| 고정 | `Pin` |
| 추가 | `Plus` |
| 새로고침 | `RefreshCw` |
| 검색 | `Search` |
| 보내기 | `Send` |
| 설정 | `Settings` |
| 우선순위 긴급 | `Siren` |
| AI | `Sparkles` |
| 체크 항목 · 업무 | `SquareCheck` |
| 즐겨찾기 | `Star` |
| 밝은 화면 | `Sun` |
| 목표 | `Target` |
| 글 입력 | `TextCursorInput` |
| 좋아요 | `ThumbsUp` |
| 삭제 | `Trash2` |
| 주의 | `TriangleAlert` |
| 올리기 · 파일 놓기 | `Upload` |
| 사람 · 프로필 | `User` |
| 여러 사람 · 팀 | `Users` |
| 투표 | `Vote` |
| 닫기 · 입력 지우기 · 빼기 | `X` |
| 받은 것 · 비어 있음 | `Inbox` |
| 일정 화면 | `CalendarDays` |
| 통계 · 대시보드 | `ChartColumn` |
| 숨기기 | `EyeOff` |
| 공유 | `Share2` |
| 기록 · 버전 | `History` |
| 보관 | `Archive` |
| 되돌리기 | `Undo2` |
| 꼬리표 · 분류 | `Tag` |
| 성공 | `CircleCheck` |
| 인쇄 | `Printer` |
| 비밀번호 · 인증 | `KeyRound` |
| 결제 | `CreditCard` |
| 회사 · 조직 | `Building2` |
| 전화 | `Phone` |
| 멘션 · 이메일 주소 | `AtSign` |
| 크게 보기 | `Maximize2` |
| 작게 보기 | `Minimize2` |
| 정렬 | `ArrowUpDown` |
| 칸반 보기 | `Kanban` |
| 표 보기 | `Table` |
<!-- 이름표 끝 -->
