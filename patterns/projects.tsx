'use client';
// 카드 목록 — 목록 · 찾기
// 언제: 프로젝트 · 상품 · 문서처럼 하나하나가 대상이고, 견줄 값이 적어 모양으로 훑는다
// 짜임: Page → Toolbar(검색 · 칩 · 보기 방식) → CardGrid → Card, 줄로 보면 List
// 바꿀 것: Project와 PROJECTS, 카드 안의 값, 카드를 눌렀을 때 갈 주소
// 틀: AppShell 안에
import { useState } from 'react';
import { Inbox, LayoutGrid, Plus, Rows3, Star } from 'lucide-react';
import {
  Avatar, AvatarGroup, Button, Card, CardGrid, Chip, ChipGroup, Dot, EmptyState, IconToggle, List, ListItem, Meta, Meter, Page, SearchField,
  SegmentedControl, Toolbar,
} from 'kion-ds';

type Project = { id: string; name: string; note: string; color: 'blue' | 'green' | 'orange' | 'purple' | 'pink' | 'mint'; done: number; people: string[]; due: string; mine?: boolean };
const PROJECTS: Project[] = [
  { id: 'p1', name: '디자인 시스템', note: '컴포넌트와 지침을 한 벌로 맞춘다', color: 'blue', done: 72, people: ['김하늘', '이도윤', '박서준', '최지우'], due: '2027-01-15', mine: true },
  { id: 'p2', name: '모바일 앱 개편', note: '첫 화면과 메뉴를 다시 짠다', color: 'green', done: 35, people: ['이도윤', '정민서'], due: '2027-02-28', mine: true },
  { id: 'p3', name: '겨울 행사', note: '신년 할인과 소식지', color: 'orange', done: 90, people: ['박서준', '최지우', '김하늘'], due: '2026-12-31' },
  { id: 'p4', name: '고객 상담 자동화', note: '자주 묻는 것부터 답을 채운다', color: 'purple', done: 12, people: ['정민서', '김하늘'], due: '2027-03-31' },
  { id: 'p5', name: '채용 페이지', note: '직무 소개와 지원 양식', color: 'pink', done: 58, people: ['최지우'], due: '2027-01-29', mine: true },
  { id: 'p6', name: '물류 창고 이전', note: '재고를 옮기고 주소를 바꾼다', color: 'mint', done: 5, people: ['박서준', '이도윤', '정민서'], due: '2027-04-30' },
];

/** 카드 목록 — 검색 · 칩으로 거르고, 카드와 줄 가운데 골라 본다 */
export function ProjectCards() {
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState('all');
  const [view, setView] = useState('card');
  const [stars, setStars] = useState(['p1']);
  const rows = PROJECTS.filter((p) => (p.name + p.note).includes(query) && (scope === 'all' || (scope === 'mine' ? p.mine : stars.includes(p.id))));
  const star = (p: Project) => <IconToggle label={`${p.name} 즐겨찾기`} tone="favorite" pressed={stars.includes(p.id)} onPressedChange={(on) => setStars((all) => (on ? [...all, p.id] : all.filter((id) => id !== p.id)))}><Star /></IconToggle>;
  const people = (p: Project) => <AvatarGroup people={p.people.map((name) => ({ name }))} />;

  return (
    <Page title="프로젝트" actions={<Button><Plus />프로젝트 만들기</Button>}>
      <Toolbar end={<SegmentedControl label="보기 방식" value={view} onValueChange={setView} options={[{ value: 'card', label: '카드', icon: <LayoutGrid /> }, { value: 'list', label: '줄', icon: <Rows3 /> }]} />}>
        <SearchField label="프로젝트 검색" value={query} onChange={(e) => setQuery(e.target.value)} />
        <ChipGroup label="범위" value={scope} onValueChange={(next) => setScope(next ?? 'all')}>
          <Chip value="all">전체</Chip><Chip value="mine">참여 중</Chip><Chip value="star">즐겨찾기</Chip>
        </ChipGroup>
      </Toolbar>
      {!rows.length && (
        <EmptyState size="l" icon={<Inbox />} title="맞는 프로젝트가 없습니다" actions={<Button variant="secondary" onClick={() => { setQuery(''); setScope('all'); }}>조건 지우기</Button>}>다른 말로 찾거나 조건을 지워 보세요.</EmptyState>
      )}
      {view === 'card' ? (
        <CardGrid>
          {rows.map((p) => (
            <Card key={p.id} level={2} icon={<Dot color={p.color} size="l" />} title={p.name} href={`#project-${p.id}`} actions={star(p)}>
              <div className="flex flex-col gap-space-16">
                <p className="text-neutral-2">{p.note}</p>
                <Meter label="진행" value={p.done} valueText={`${p.done}%`} />
                <div className="flex items-center justify-between gap-space-8"><Meta>{[`${p.due}까지`]}</Meta>{people(p)}</div>
              </div>
            </Card>
          ))}
        </CardGrid>
      ) : rows.length > 0 && (
        <List label="프로젝트" outlined divided>
          {rows.map((p) => <ListItem key={p.id} leading={<Avatar project={p.color} />} title={p.name} supporting={p.note} meta={<Meta>{[`${p.due}까지`, `${p.done}%`]}</Meta>} href={`#project-${p.id}`} trailing={star(p)} />)}
        </List>
      )}
    </Page>
  );
}
