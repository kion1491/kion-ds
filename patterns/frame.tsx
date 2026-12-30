'use client';
// 서비스 틀 — 틀
// 언제: 새 서비스를 시작할 때 한 번. 나머지 패턴은 이 안(children)에 하나씩 들어간다
// 짜임: AppShell → 왼쪽 메뉴 List → 위의 검색 · 알림 · 내 메뉴
// 바꿀 것: 서비스 이름, MENU와 주소, 지금 화면(current)을 라우터에 잇는 일
// 틀: 혼자 쓴다
import { type ReactNode } from 'react';
import { Bell, CalendarDays, ChartColumn, CircleUser, House, LayoutGrid, LogOut, MessageCircle, Search, Settings, SquareCheck, Users } from 'lucide-react';
import { AppShell, Avatar, Count, Divider, IconButton, List, ListItem, Menu, MenuDivider, MenuItem } from 'kion-ds';

const MENU = [
  { id: 'home', title: '홈', icon: <House /> }, { id: 'projects', title: '프로젝트', icon: <LayoutGrid /> }, { id: 'tasks', title: '업무', icon: <SquareCheck />, count: 4 },
  { id: 'calendar', title: '일정', icon: <CalendarDays /> }, { id: 'chat', title: '대화', icon: <MessageCircle /> }, { id: 'reports', title: '보고서', icon: <ChartColumn /> },
];

/** 서비스 틀 — 라우터의 가장 바깥에 두고 화면을 children으로 넣는다 */
export function ServiceFrame({ current, children }: { current?: string; children: ReactNode }) {
  return (
    <AppShell
      brand={<a href="#home" className="text-heading-5-bold text-neutral-1 no-underline">서비스 이름</a>}
      header={<>
        <IconButton label="검색" variant="ghost" render={<a href="#search" />}><Search /></IconButton>
        <IconButton label="알림" variant="ghost" render={<a href="#notifications" />}><Bell /></IconButton>
        <Menu align="end" trigger={<IconButton label="내 메뉴" variant="ghost"><Avatar size="s" /></IconButton>}>
          <MenuItem icon={<CircleUser />}>내 계정</MenuItem><MenuDivider /><MenuItem icon={<LogOut />}>로그아웃</MenuItem>
        </Menu>
      </>}
      nav={<>
        <List label="메뉴" padding="inset">{MENU.map((m) => <ListItem key={m.id} leading={m.icon} title={m.title} href={`#${m.id}`} current={m.id === current} trailing={m.count ? <Count>{m.count}</Count> : undefined} />)}</List>
        <Divider />
        <List label="관리" padding="inset"><ListItem leading={<Users />} title="구성원" href="#members" current={current === 'members'} /><ListItem leading={<Settings />} title="설정" href="#settings" current={current === 'settings'} /></List>
      </>}
    >
      {children}
    </AppShell>
  );
}
