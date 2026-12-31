'use client';
// 칸반 보드 — 업무 진행
// 언제: 단계마다 카드를 옮기며 일을 진행한다
// 짜임: Page → Board
// 바꿀 것: STEPS, DEALS, 옮긴 것을 저장하는 일(move)
// 틀: AppShell 안에
import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { AlertDialog, Board, Button, InfoTag, MenuItem, Meta, Page, toast, type BoardColumn } from 'kion-ds';

type Deal = { id: string; name: string; step: string; owner: string; due: string; tag: string };
const STEPS: BoardColumn[] = [{ id: 'ask', title: '요청', color: 'sky' }, { id: 'doing', title: '진행', color: 'green' }, { id: 'review', title: '피드백', color: 'orange' }, { id: 'done', title: '완료', color: 'purple' }];
const DEALS: Deal[] = [
  { id: 'd1', name: '로그인 화면 문구 다듬기', step: 'ask', owner: '김하늘', due: '2026-12-30', tag: '디자인' }, { id: 'd2', name: '결제 실패 알림', step: 'ask', owner: '이도윤', due: '2027-01-04', tag: '개발' },
  { id: 'd3', name: '표에서 여럿 고르기', step: 'doing', owner: '박서준', due: '2026-12-31', tag: '개발' }, { id: 'd4', name: '접근성 점검', step: 'doing', owner: '최지우', due: '2027-01-08', tag: '검사' },
  { id: 'd5', name: '가격표 고치기', step: 'review', owner: '김하늘', due: '2026-12-29', tag: '디자인' },
];

/** 칸반 — 끌거나 카드의 메뉴로 옮긴다 */
export function Kanban() {
  const [deals, setDeals] = useState(DEALS);
  const [asking, setAsking] = useState<Deal | null>(null);
  const move = (id: string, step: string, index: number) => setDeals((all) => {
    const one = { ...all.find((d) => d.id === id)!, step }; const rest = all.filter((d) => d.id !== id);
    const next = rest.filter((d) => d.step === step)[index]; const at = next ? rest.indexOf(next) : rest.length;
    return [...rest.slice(0, at), one, ...rest.slice(at)];
  });
  return (
    <Page title="할 일 보드" description="단계마다 카드를 옮깁니다" actions={<Button><Plus />업무 추가</Button>}>
      <Board
        label="할 일" columns={STEPS} items={deals} itemKey={(d) => d.id} itemColumn={(d) => d.step} onMove={move}
        card={(d) => ({ title: d.name, onClick: () => toast(`"${d.name}" 업무를 엽니다`), children: <div className="flex items-center justify-between gap-space-8"><Meta>{[d.owner, d.due]}</Meta><InfoTag>{d.tag}</InfoTag></div> })}
        menu={(d) => <MenuItem icon={<Trash2 />} danger onClick={() => setAsking(d)}>삭제</MenuItem>}
      />
      <AlertDialog open={asking !== null} onOpenChange={(next) => { if (!next) setAsking(null); }} title={`"${asking?.name ?? ''}" 업무를 삭제할까요?`} description="삭제한 업무는 되돌릴 수 없습니다." confirmLabel="삭제" danger onConfirm={() => { setDeals((all) => all.filter((d) => d.id !== asking?.id)); setAsking(null); toast('삭제했습니다'); }} />
    </Page>
  );
}
