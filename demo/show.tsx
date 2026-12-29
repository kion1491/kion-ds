import { Bell, CalendarDays, FileText, Folder, Inbox, MessageSquare, Plus, Settings, Share2, Star, Upload, Users } from 'lucide-react';
import { Accordion, ActionBar, Avatar, AvatarGroup, Breadcrumb, Button, Card, Checkbox, ColorBar, ColorPicker, COLORS, Count, Divider, Dot, DropZone, EmptyState, FileButton, FloatingButton, IconButton, InfoTag, InlineBanner, LinkButton, MenuItem, Meta, Meter, MeterBar, NotificationBadge, Pagination, Priority, ProgressBar, Skeleton, Spinner, SplitButton, Statistic, StatusChip, StatusTag, Tooltip, Truncate, UserProfile } from 'kion-ds';
import { useState } from 'react';
import { Box, Row, Section } from './kit';

export function Show() {
  const [page, setPage] = useState(6);
  const [picked, setPicked] = useState(3);
  const [files, setFiles] = useState<string[]>([]);
  return (
    <>
      <Section title="Split Button · Floating Button · Action Bar" note="버튼의 다른 모양 셋.">
        <Row name="Split Button">
          <SplitButton menuLabel="다른 추가 동작" menu={<><MenuItem>여러 업무 추가</MenuItem><MenuItem>엑셀로 추가</MenuItem></>}><Plus />업무 추가</SplitButton>
          <SplitButton variant="secondary" size="s" menuLabel="다른 저장 동작" menu={<MenuItem>임시 저장</MenuItem>}>저장</SplitButton>
          <SplitButton disabled menuLabel="다른 저장 동작" menu={<MenuItem>임시 저장</MenuItem>}>저장</SplitButton>
        </Row>
        <Row name="Floating Button"><FloatingButton label="맨 위로" icon={<Upload />} /><FloatingButton label="채팅" icon={<MessageSquare />} strong size="l" /><FloatingButton label="새 글 3개" icon={<Bell />} extended strong /><FloatingButton label="새 업무" icon={<Plus />} extended size="l" /></Row>
        <Row name="Action Bar">{picked ? <ActionBar inline count={picked} onClear={() => setPicked(0)}><Button variant="ghost">담당자 변경</Button><Button variant="ghost">상태 변경</Button><Button variant="ghost">삭제</Button></ActionBar> : <Button variant="secondary" onClick={() => setPicked(3)}>세 개 고르기</Button>}</Row>
        <Row name="Link Button"><p>자세한 내용은 <LinkButton>이용 안내</LinkButton>에서 봅니다.</p><LinkButton variant="neutral" size="s">신고하기</LinkButton></Row>
      </Section>

      <Section title="Avatar" note="사람과 프로젝트. 이름은 화면 낭독기가 읽는다.">
        <Row name="크기">{(['xs', 's', 'm', 'l', 'xl'] as const).map((s) => <Avatar key={s} size={s} name="김하늘" />)}</Row>
        <Row name="접속 상태"><Avatar name="김하늘" presence="online" /><Avatar name="이도윤" presence="away" /><Avatar name="박서준" presence="busy" /><Avatar name="최지우" presence="offline" /><Avatar project="blue" name="디자인 시스템" /></Row>
        <Row name="묶음"><AvatarGroup people={['김하늘', '이도윤', '박서준', '최지우', '정민서', '한유진'].map((name) => ({ name }))} /></Row>
        <Row name="User Profile"><UserProfile name="김하늘" title="팀장" size="xs" /><UserProfile name="김하늘" title="팀장" sub="디자인팀" /><UserProfile name="이도윤" time="오전 9:12" sub="개발팀" size="l" presence="online" /></Row>
        <Row name="Meta"><Meta>{['2026-12-29', '김하늘', '조회 12']}</Meta><Meta icon={<CalendarDays />}>12월 31일까지</Meta></Row>
      </Section>

      <Section title="Tag · Status · Badge" note="누를 수 없는 짧은 정보와, 눌러서 바꾸는 상태.">
        <Row name="Info Tag"><InfoTag>공개</InfoTag><InfoTag tone="info">새 기능</InfoTag><InfoTag tone="warning">곧 마감</InfoTag><InfoTag tone="danger">지연</InfoTag><InfoTag value={660736}>업무번호</InfoTag><InfoTag size="xs">작게</InfoTag></Row>
        <Row name="Status Chip"><StatusChip color="sky">요청</StatusChip><StatusChip color="green">진행</StatusChip><StatusChip color="orange">피드백</StatusChip><StatusChip color="purple">완료</StatusChip><StatusChip color="gray">보류</StatusChip></Row>
        <Row name="Status Tag">{COLORS.map((c) => <StatusTag key={c} color={c}>상태</StatusTag>)}</Row>
        <Row name="Priority"><Priority value="urgent" /><Priority value="high" /><Priority value="medium" /><Priority value="low" /></Row>
        <Row name="Badge · Count · Dot"><NotificationBadge>7</NotificationBadge><NotificationBadge>{1200}</NotificationBadge><NotificationBadge size="m">N</NotificationBadge><IconButton label="알림" badge={3}><Bell /></IconButton><Count>12</Count><Count unread>4</Count><Dot color="green" /><Dot color="red" size="l" /><span className="flex h-space-20"><ColorBar color="mint" /></span></Row>
      </Section>

      <Section title="Banner · Empty · Loading" note="알림 띠, 빈 화면, 기다리는 동안.">
        <Row name="Inline Banner"><InlineBanner>이 프로젝트는 보관되어 고칠 수 없습니다.</InlineBanner><InlineBanner tone="warning" onClose={() => undefined} action={<LinkButton>저장 공간 늘리기</LinkButton>}>저장 공간이 거의 찼습니다.</InlineBanner></Row>
        <Row name="Empty State"><Box><EmptyState icon={<Inbox />} title="받은 업무가 없습니다" actions={<Button variant="secondary">업무 추가</Button>}>누군가 업무를 맡기면 여기에 보입니다.</EmptyState></Box><EmptyState size="s">검색 결과가 없습니다.</EmptyState></Row>
        <Row name="Spinner"><Spinner size="s" /><Spinner /><Spinner size="l" /><Spinner showLabel /></Row>
        <Row name="Skeleton"><Box><div className="flex flex-col gap-space-8"><Skeleton /><Skeleton className="w-1/2" /><Skeleton shape="rect" className="h-space-80" /></div></Box></Row>
        <Row name="Progress Bar"><Box><div className="flex flex-col gap-space-12"><ProgressBar label="올리는 중" value={64} /><ProgressBar label="정리하는 중" /><ProgressBar label="올리지 못함" value={30} error /></div></Box></Row>
      </Section>

      <Section title="Meter · Statistic" note="숫자 하나와 그 비율.">
        <Row name="Meter"><Box><div className="flex flex-col gap-space-16"><Meter label="진행률" value={64} showPercent /><Meter label="완료" value={12} max={20} valueText="12건" color="purple" dot /><MeterBar value={30} aria-label="저장 공간" size="s" color="brand" /></div></Box></Row>
        <div className="grid gap-space-16 md:grid-cols-3">
          <Card title="이번 주" size="s"><Statistic label="처리한 업무" value={128} unit="건" delta={{ value: '12%', direction: 'up', tone: 'good', label: '지난주보다' }} /></Card>
          <Card title="지연" size="s"><Statistic label="기한이 지난 업무" value={7} unit="건" delta={{ value: '3건', direction: 'up', tone: 'bad', label: '지난주보다' }} info="마감일이 지났는데 끝나지 않은 업무" /></Card>
          <Card title="저장 공간" size="s"><Statistic label="사용량" value="6.4" unit="GB" meter={{ value: 64 }} description="10GB 중" /></Card>
        </div>
      </Section>

      <Section title="Card" note="하나의 대상이나 위젯을 담는 상자.">
        <div className="grid gap-space-16 md:grid-cols-3">
          <Card title="받은 업무" icon={<Inbox />} count={12} actions={<IconButton label="설정" variant="ghost"><Settings /></IconButton>}><p className="text-neutral-2">위젯 카드의 본문입니다.</p></Card>
          <Card title="디자인 시스템" size="s" onClick={() => undefined} checkbox={<Checkbox aria-label="디자인 시스템 선택" />}><Meta>{['참여자 8명', '어제 고침']}</Meta></Card>
          <Card title="지금 보는 카드" size="s" current onClick={() => undefined}><Meta>선택된 모양</Meta></Card>
        </div>
      </Section>

      <Section title="Accordion · Divider" note="접고 펼치는 묶음.">
        <Row name="Accordion"><Box><Accordion title="즐겨찾기" count={2} onAdd={() => undefined}><p className="px-space-8 pb-space-8 text-neutral-2">디자인 시스템, 홈페이지 개편</p></Accordion><Divider /><Accordion title="참여 중" defaultOpen={false}><p className="px-space-8 pb-space-8 text-neutral-2">접혀 있던 내용</p></Accordion></Box></Row>
      </Section>

      <Section title="Breadcrumb · Pagination" note="어디에 있는지, 몇 쪽인지.">
        <Row name="Breadcrumb"><Breadcrumb items={[{ label: '전체 프로젝트', onClick: () => undefined }, { label: '디자인 시스템', color: 'blue', onClick: () => undefined }, { label: '컴포넌트', onClick: () => undefined }]} /></Row>
        <Row name="좁은 자리"><Box><Breadcrumb label="좁은 경로" items={[{ label: '전체 프로젝트', onClick: () => undefined }, { label: '디자인 시스템 개편', color: 'blue', onClick: () => undefined }, { label: '상반기 작업 모음', onClick: () => undefined }, { label: '컴포넌트 옮기기', onClick: () => undefined }]} /></Box></Row>
        <Row name="Pagination"><Pagination label="업무 목록" page={page} total={20} onPageChange={setPage} /></Row>
      </Section>

      <Section title="Color Picker · File Upload" note="색 고르기와 파일 올리기.">
        <Row name="Color Picker"><ColorPicker label="프로젝트 색" defaultValue="blue" /></Row>
        <Row name="Drop Zone"><Box wide><DropZone description="게시물에 첨부됩니다." onFiles={(f) => setFiles(f.map((x) => x.name))}><div className="flex flex-col items-center justify-center py-space-32 gap-space-12 rounded-8 border border-dashed border-neutral-1 text-neutral-3"><FileText className="size-space-32" /><p>{files.length ? files.join(', ') : '파일을 끌어다 놓거나 직접 고르세요.'}</p><FileButton onFiles={(f) => setFiles(f.map((x) => x.name))} render={<Button variant="secondary" size="s">파일 선택</Button>} /></div></DropZone></Box></Row>
      </Section>

      <Section title="Tooltip" note="IconButton은 이름을 스스로 띄운다.">
        <Row name="Tooltip"><Tooltip content="프로젝트에 참여한 사람만 볼 수 있습니다"><Button variant="secondary"><Users />비공개</Button></Tooltip><IconButton label="공유"><Share2 /></IconButton><IconButton label="즐겨찾기" variant="ghost"><Star /></IconButton><span className="flex w-space-120"><Truncate>잘렸을 때만 전체 글이 뜨는 아주 긴 이름</Truncate></span><Folder className="size-space-16 text-neutral-3" /></Row>
      </Section>
    </>
  );
}
