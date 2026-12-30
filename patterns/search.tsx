'use client';
// 통합 검색 — 목록 · 찾기
// 언제: 종류가 다른 것(업무 · 문서 · 사람)을 한 번에 찾는다
// 짜임: Page → SearchField → Tabs(종류와 개수) → List + ListGroup
// 바꿀 것: ITEMS와 종류(KINDS), 최근 찾은 말, 서버에서 찾는다면 found를 받아 온 결과로
// 틀: AppShell 안에
import { useState } from 'react';
import { FileText, Search, SquareCheck, User } from 'lucide-react';
import {
  Avatar, Button, Count, EmptyState, InputChip, LeadingTile, List, ListGroup, ListItem, Meta, Page, SearchField, Section, Tab, TabList, TabPanel, Tabs,
} from 'kion-ds';

type Item = { id: string; kind: '업무' | '문서' | '사람'; title: string; note: string; meta: string[] };
const KINDS = ['업무', '문서', '사람'] as const;
const ICON = { 업무: <SquareCheck />, 문서: <FileText />, 사람: <User /> };
const ITEMS: Item[] = [
  { id: '1', kind: '업무', title: '결제 실패 알림 추가하기', note: '카드사 오류마다 다른 글을 보인다', meta: ['2026-12-31', '이도윤'] },
  { id: '2', kind: '업무', title: '결제 화면 문구 다듬기', note: '버튼에 금액을 함께 적는다', meta: ['2027-01-04', '김하늘'] },
  { id: '3', kind: '업무', title: '접근성 점검', note: '키보드로 결제까지 갈 수 있는지 본다', meta: ['2027-01-08', '최지우'] },
  { id: '4', kind: '문서', title: '결제 연동 안내', note: '시험 열쇠를 받는 법과 오류 표', meta: ['3일 전 고침', '이도윤'] },
  { id: '5', kind: '문서', title: '환불 규정', note: '결제한 날부터 7일 안에는 모두 돌려준다', meta: ['2026-11-02 고침', '박서준'] },
  { id: '6', kind: '사람', title: '정민서', note: '결제팀 · 백엔드', meta: ['minseo@company.com'] },
];

/** 찾은 말을 굵게 보인다 */
function Mark({ text, word }: { text: string; word: string }) {
  const at = text.toLowerCase().indexOf(word.toLowerCase());
  return at < 0 ? text : <>{text.slice(0, at)}<mark className="bg-transparent text-body-bold text-brand-1">{text.slice(at, at + word.length)}</mark>{text.slice(at + word.length)}</>;
}

/** 통합 검색 — 찾기 전에는 최근 찾은 말, 찾은 뒤에는 종류마다 묶은 결과 */
export function SearchResults() {
  const [query, setQuery] = useState('결제');
  const [recent, setRecent] = useState(['회의록', '연차', '배포 일정']);
  const [kind, setKind] = useState('all');
  const word = query.trim();
  const found = word ? ITEMS.filter((i) => (i.title + i.note).toLowerCase().includes(word.toLowerCase())) : [];
  const groups = KINDS.map((k) => ({ kind: k, items: found.filter((i) => i.kind === k) })).filter((g) => g.items.length && (kind === 'all' || kind === g.kind));

  return (
    <Page title="검색" width="post">
      <SearchField label="전체 검색" size="l" value={query} onChange={(e) => { setQuery(e.target.value); setKind('all'); }} />
      {!word && (
        <Section title="최근 찾은 말" actions={recent.length > 0 && <Button variant="ghost" onClick={() => setRecent([])}>모두 지우기</Button>}>
          {recent.length ? <div className="flex flex-wrap gap-space-8">{recent.map((r) => <InputChip key={r} value={r} onClick={() => setQuery(r)} onRemove={() => setRecent((all) => all.filter((x) => x !== r))} />)}</div> : <EmptyState size="s">최근에 찾은 말이 없습니다.</EmptyState>}
        </Section>
      )}
      {word && (
        <div className="mt-space-16 flex flex-col gap-space-16">
          <Tabs value={kind} onValueChange={setKind}>
            <TabList label="종류"><Tab value="all" count={found.length}>전체</Tab>{KINDS.map((k) => <Tab key={k} value={k} count={found.filter((i) => i.kind === k).length}>{k}</Tab>)}</TabList>
            <TabPanel value={kind}>
              {groups.length ? (
                <List label={`"${word}" 검색 결과`} padding="inset">
                  {groups.map((g) => (
                    <ListGroup key={g.kind} title={g.kind} end={<Count>{g.items.length}</Count>}>
                      {g.items.map((i) => <ListItem key={i.id} leading={i.kind === '사람' ? <Avatar size="m" /> : <LeadingTile>{ICON[i.kind]}</LeadingTile>} title={<Mark text={i.title} word={word} />} supporting={<Mark text={i.note} word={word} />} meta={<Meta>{i.meta}</Meta>} href={`#result-${i.id}`} />)}
                    </ListGroup>
                  ))}
                </List>
              ) : (
                <EmptyState size="l" icon={<Search />} title={`"${word}"에 맞는 것이 없습니다`} actions={<Button variant="secondary" onClick={() => setQuery('')}>검색어 지우기</Button>}>띄어쓰기를 바꾸거나 더 짧은 말로 찾아 보세요.</EmptyState>
              )}
            </TabPanel>
          </Tabs>
        </div>
      )}
    </Page>
  );
}
