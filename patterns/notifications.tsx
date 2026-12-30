'use client';
// 알림 — 대화 · 소식
// 언제: 나에게 온 알림을 날마다 묶어 훑고 읽음으로 바꾼다
// 짜임: Page width="post" → ChipGroup → List + ListGroup(날짜) → ListItem strong(안 읽음)
// 바꿀 것: NEWS, 눌렀을 때 갈 주소, 읽음을 저장하는 일
// 틀: AppShell 안에
import { useState } from 'react';
import { AlarmClock, Bell, Settings } from 'lucide-react';
import { Avatar, Button, Chip, ChipGroup, EmptyState, IconButton, InfoTag, LeadingTile, List, ListGroup, ListItem, Page } from 'kion-ds';

type News = { id: number; day: '오늘' | '어제'; who?: string; text: string; where: string; time: string; mention?: boolean; unread?: boolean };
const NEWS: News[] = [
  { id: 1, day: '오늘', who: '이도윤', text: '님이 나를 불렀습니다', where: '접근성 점검 — "이 색으로 괜찮을까요?"', time: '10분 전', mention: true, unread: true }, { id: 2, day: '오늘', who: '최지우', text: '님이 댓글을 달았습니다', where: '가격표 고치기', time: '1시간 전', unread: true }, { id: 3, day: '오늘', text: '내일 마감입니다', where: '회의 자료 올리기', time: '오전 9:00', unread: true },
  { id: 4, day: '어제', who: '박서준', text: '님이 업무를 맡겼습니다', where: '재고 표 만들기', time: '오후 5:40' }, { id: 5, day: '어제', who: '정민서', text: '님이 나를 불렀습니다', where: '결제 연동 안내', time: '오후 2:12', mention: true },
];

/** 알림 모음 — 누르면 읽은 것이 되고, 한 번에 모두 읽을 수 있다 */
export function Notifications() {
  const [news, setNews] = useState(NEWS);
  const [scope, setScope] = useState('all');
  const unread = news.filter((n) => n.unread).length;
  const shown = news.filter((n) => scope === 'all' || (scope === 'unread' ? n.unread : n.mention));
  const read = (id?: number) => setNews((all) => all.map((n) => (id === undefined || n.id === id ? { ...n, unread: false } : n)));

  return (
    <Page title="알림" width="post" description={unread ? `읽지 않은 알림 ${unread}건` : '모두 읽었습니다'} actions={<><Button variant="secondary" disabled={!unread} onClick={() => read()}>모두 읽음</Button><IconButton label="알림 설정" render={<a href="#settings" />}><Settings /></IconButton></>}>
      <div className="flex flex-col gap-space-16">
        <ChipGroup label="알림 거르기" value={scope} onValueChange={(next) => setScope(next ?? 'all')}><Chip value="all">전체</Chip><Chip value="unread" count={unread}>안 읽음</Chip><Chip value="mention">나를 부름</Chip></ChipGroup>
        {shown.length ? (
          <List label="알림" padding="inset">
            {(['오늘', '어제'] as const).map((day) => { const list = shown.filter((n) => n.day === day); return list.length > 0 && (
              <ListGroup key={day} title={day}>
                {list.map((n) => <ListItem key={n.id} strong={n.unread} leading={n.who ? <Avatar size="m" /> : <LeadingTile><AlarmClock /></LeadingTile>} actor={n.who} title={n.text} supporting={n.where} stack={{ top: n.time, bottom: n.unread ? <InfoTag tone="info">새 알림</InfoTag> : undefined }} onClick={() => read(n.id)} />)}
              </ListGroup>
            ); })}
          </List>
        ) : <EmptyState size="l" icon={<Bell />} title={scope === 'unread' ? '모두 읽었습니다' : '알림이 없습니다'} actions={<Button variant="secondary" onClick={() => setScope('all')}>전체 보기</Button>}>새 알림이 오면 여기에 보입니다.</EmptyState>}
      </div>
    </Page>
  );
}
