'use client';
// 결재함 — 업무 진행
// 언제: 올라온 신청을 하나씩 읽고 승인하거나 돌려보낸다
// 짜임: Page → Tabs → Table → 줄을 누르면 Panel size="l" push(Steps · DescriptionList · 승인 버튼), 돌려보내기는 까닭을 받는 Dialog
// 바꿀 것: DOCS, 결재 차례(Steps), 승인 · 돌려보내기가 하는 일(finish)
// 틀: AppShell 안에
import { useState } from 'react';
import { CircleCheck } from 'lucide-react';
import {
  Button, DescriptionItem, DescriptionList, Dialog, DialogClose, EmptyState, Form, InfoTag, Page, Panel, StatusTag, Steps, Tab, Table, TabList, Tabs,
  TextArea, toast, UserProfile, type Column,
} from 'kion-ds';

type Doc = { id: string; title: string; kind: string; who: string; date: string; rows: [string, string][]; state: '대기' | '승인' | '반려'; why?: string };
const COLOR = { 대기: 'sky', 승인: 'purple', 반려: 'red' } as const;
const DOCS: Doc[] = [
  { id: '1', title: '연차 하루', kind: '휴가', who: '최지우', date: '2026-12-29', state: '대기', rows: [['쉬는 날', '2027-01-04 (월)'], ['까닭', '이사'], ['남은 연차', '6일']] },
  { id: '2', title: '노트북 한 대', kind: '구매', who: '이도윤', date: '2026-12-28', state: '대기', rows: [['금액', '2,190,000원'], ['산 곳', '사내 구매팀'], ['까닭', '쓰던 것이 5년 됨']] },
  { id: '3', title: '부산 출장', kind: '출장', who: '박서준', date: '2026-12-28', state: '대기', rows: [['기간', '2027-01-07 ~ 2027-01-08'], ['금액', '312,000원'], ['까닭', '거래처 교육']] },
  { id: '4', title: '12월 식비', kind: '경비', who: '정민서', date: '2026-12-26', state: '승인', rows: [['금액', '184,000원'], ['영수증', '7장']] },
];

/** 결재함 — 처리하면 다음 문서가 바로 열린다 */
export function Approvals() {
  const [docs, setDocs] = useState(DOCS);
  const [tab, setTab] = useState('wait');
  const [open, setOpen] = useState<string | null>(null);
  const [rejecting, setRejecting] = useState(false);
  const [why, setWhy] = useState('');
  const [error, setError] = useState<string>();
  const wait = docs.filter((d) => d.state === '대기');
  const rows = tab === 'wait' ? wait : docs.filter((d) => d.state !== '대기');
  const doc = docs.find((d) => d.id === open);
  const finish = (state: '승인' | '반려', reason?: string) => {
    if (!doc) return;
    const before = docs;
    setDocs((all) => all.map((d) => (d.id === doc.id ? { ...d, state, why: reason } : d)));
    setOpen(wait.find((d) => d.id !== doc.id)?.id ?? null);
    toast(`${doc.title} — ${state === '승인' ? '승인했습니다' : '돌려보냈습니다'}`, { action: { label: '실행 취소', onClick: () => { setDocs(before); setOpen(doc.id); } } });
  };
  const columns: Column<Doc>[] = [
    { key: 'title', header: '제목' }, { key: 'kind', header: '종류', width: 90, align: 'center', cell: (d) => <InfoTag>{d.kind}</InfoTag> }, { key: 'who', header: '올린 사람', width: 140, cell: (d) => <UserProfile name={d.who} size="xs" /> },
    { key: 'date', header: '올린 날', width: 130, align: 'center' }, { key: 'state', header: '상태', width: 110, align: 'center', cell: (d) => <StatusTag color={COLOR[d.state]}>{d.state}</StatusTag> },
  ];

  return (
    <Page title="결재함" tabs={<Tabs value={tab} onValueChange={(next) => { setTab(next); setOpen(null); }}><TabList label="결재"><Tab value="wait" count={wait.length}>기다리는 것</Tab><Tab value="done">끝난 것</Tab></TabList></Tabs>}>
      <Table label="결재 문서" columns={columns} rows={rows} rowKey={(d) => d.id} current={open ?? undefined} onRowClick={(d) => setOpen(d.id)} empty={<EmptyState icon={<CircleCheck />} title="기다리는 문서가 없습니다">모두 처리했습니다. 새로 올라오면 여기에 보입니다.</EmptyState>} />
      <Panel
        push size="l" open={doc !== undefined} onOpenChange={(next) => { if (!next) setOpen(null); }} title={doc?.title ?? '문서'}
        footer={doc?.state === '대기' ? <><Button variant="secondary" onClick={() => { setWhy(''); setError(undefined); setRejecting(true); }}>돌려보내기</Button><Button onClick={() => finish('승인')}>승인</Button></> : undefined}
      >
        {doc && (
          <div className="flex flex-col gap-space-32">
            <Steps label="결재 차례" current={doc.state === '승인' ? 3 : 1} error={doc.state === '반려'} steps={[{ title: '올림', description: doc.who }, { title: '팀장', description: doc.state === '반려' ? `돌려보냄 — ${doc.why}` : '나' }, { title: '인사팀', description: '정민서' }]} />
            <DescriptionList divided><DescriptionItem label="종류">{doc.kind}</DescriptionItem><DescriptionItem label="올린 날">{doc.date}</DescriptionItem>{doc.rows.map(([k, v]) => <DescriptionItem key={k} label={k}>{v}</DescriptionItem>)}</DescriptionList>
          </div>
        )}
      </Panel>
      <Dialog open={rejecting} onOpenChange={setRejecting} size="s" title="돌려보내기" description="올린 사람에게 까닭이 함께 갑니다." footer={<><DialogClose>취소</DialogClose><Button type="submit" form="reject">돌려보내기</Button></>}>
        <Form id="reject" onSubmit={(e) => { e.preventDefault(); if (!why.trim()) { setError('까닭이 비어 있습니다. 무엇을 고치면 되는지 적어 주세요.'); return; } setRejecting(false); finish('반려', why.trim()); }}><TextArea label="까닭" value={why} onChange={(e) => { setWhy(e.target.value); setError(undefined); }} error={error} /></Form>
      </Dialog>
    </Page>
  );
}
