'use client';
// 개인 홈 — 대시보드
// 언제: 들어오자마자 오늘 내가 할 일 · 일정 · 소식을 본다
// 짜임: Page → StatisticGrid → CardGrid columns="2:1" → Card 안의 List
// 바꿀 것: TODOS · EVENTS · NEWS, 할 일을 끝내고 더하는 일(저장)
// 틀: AppShell 안에
import { useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import {
  Avatar, Button, Card, CardGrid, Checkbox, IconButton, InfoTag, List, ListItem, Meta, Page, Statistic, StatisticGrid, TextField,
} from 'kion-ds';

type Todo = { id: string; name: string; project: string; due: string; late?: boolean; done?: boolean };
const TODOS: Todo[] = [
  { id: 't1', name: '결제 실패 알림 문구 확인', project: '모바일 앱', due: '어제까지', late: true },
  { id: 't2', name: '주간 회의 자료 올리기', project: '디자인 시스템', due: '오늘' },
  { id: 't3', name: '가격표 고치기', project: '겨울 행사', due: '오늘' },
  { id: 't5', name: '견적서 다시 보내기', project: '한빛 상사', due: '오늘' },
  { id: 't6', name: '접근성 점검 결과 읽기', project: '디자인 시스템', due: '내일까지' },
  { id: 't4', name: '면접 질문 정리', project: '채용 페이지', due: '오늘', done: true },
];
const EVENTS = [
  { time: '10:00', title: '주간 회의', place: '한강 회의실' }, { time: '14:00', title: '디자인 검토', place: '화상 회의' }, { time: '16:30', title: '이도윤 님과 면담', place: '1층 카페' },
];
const NEWS = [
  { who: '이도윤', what: '님이 나를 불렀습니다', where: '접근성 점검', time: '10분 전' }, { who: '최지우', what: '님이 댓글을 달았습니다', where: '가격표 고치기', time: '1시간 전' }, { who: '박서준', what: '님이 업무를 맡겼습니다', where: '재고 표 만들기', time: '3시간 전' },
];

/** 개인 홈 — 큰 숫자, 바로 끝내는 할 일, 오늘 일정과 소식 */
export function MyDay() {
  const [todos, setTodos] = useState(TODOS);
  const [name, setName] = useState('');
  const left = todos.filter((t) => !t.done);
  const add = () => { if (!name.trim()) return; setTodos((all) => [...all, { id: `t${all.length + 1}`, name: name.trim(), project: '내 할 일', due: '오늘' }]); setName(''); };

  return (
    <Page title="김하늘 님의 하루" description="2026-12-29 (화)">
      <StatisticGrid label="오늘 요약" lead>
        <Statistic label="오늘 할 일" value={left.length} unit="건" description={`${todos.length}건 가운데 ${todos.length - left.length}건 끝냄`} />
        <Statistic label="늦은 일" value={left.filter((t) => t.late).length} unit="건" />
        <Statistic label="일정" value={EVENTS.length} unit="건" description="다음은 10:00" />
        <Statistic label="새 소식" value={NEWS.length} unit="건" />
      </StatisticGrid>
      <div className="mt-space-layout-gutter">
        <CardGrid columns="2:1">
          <Card title="할 일" level={2} count={left.length}>
            <List label="할 일" padding="none">
              {todos.map((t) => (
                <ListItem
                  key={t.id} title={t.name} done={t.done} tag={t.late && !t.done ? <InfoTag tone="danger">늦음</InfoTag> : undefined} meta={<Meta>{[t.due, t.project]}</Meta>}
                  checkbox={<Checkbox aria-label={`${t.name} 끝냄`} checked={Boolean(t.done)} onCheckedChange={(done) => setTodos((all) => all.map((x) => (x.id === t.id ? { ...x, done } : x)))} />}
                />
              ))}
            </List>
            <form className="mt-space-12 flex gap-space-gap-control-m" onSubmit={(e) => { e.preventDefault(); add(); }}>
              <TextField label="할 일 더하기" hideLabel placeholder="할 일을 적고 Enter" className="min-w-0 flex-1" value={name} onChange={(e) => setName(e.target.value)} />
              <Button type="submit" variant="secondary"><Plus />추가</Button>
            </form>
          </Card>
          <div className="flex min-w-0 flex-col gap-space-layout-gutter">
            <Card title="오늘 일정" level={2} actions={<IconButton label="달력으로 가기" variant="ghost" render={<a href="#calendar" />}><ArrowRight /></IconButton>}>
              <List label="오늘 일정" padding="none">{EVENTS.map((e) => <ListItem key={e.time} leading={<span className="w-space-40 text-body-medium text-brand-1">{e.time}</span>} title={e.title} supporting={e.place} />)}</List>
            </Card>
            <Card title="새 소식" level={2}>
              <List label="새 소식" padding="none">{NEWS.map((n) => <ListItem key={n.where} leading={<Avatar size="m" />} actor={n.who} title={n.what} supporting={n.where} meta={<Meta>{[n.time]}</Meta>} href="#news" />)}</List>
            </Card>
          </div>
        </CardGrid>
      </div>
    </Page>
  );
}
