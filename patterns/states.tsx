'use client';
// 불러오기 · 비었음 · 실패 — 결과 · 상태
// 언제: 서버에서 목록을 가져오는 모든 자리. 세 상태를 처음부터 함께 만든다
// 짜임: 같은 자리에서 Skeleton → List, 없으면 EmptyState, 못 가져오면 EmptyState + 다시 시도
// 바꿀 것: state를 실제 요청의 상태에 잇는다(1초 안에 끝나면 Skeleton을 보이지 않는다)
// 틀: AppShell 안에
import { useState } from 'react';
import { FileText, FolderOpen, RefreshCw, Upload, WifiOff } from 'lucide-react';
import { Button, EmptyState, LeadingTile, List, ListItem, Meta, Page, Skeleton } from 'kion-ds';

type State = 'loading' | 'empty' | 'error' | 'ready';
const FILES = [{ name: '회의록 12월.pdf', meta: ['1.2MB', '어제'] }, { name: '디자인 검토.fig', meta: ['8.4MB', '3일 전'] }, { name: '견적서 한빛 상사.xlsx', meta: ['64KB', '2026-12-18'] }];

/** 세 상태 — 제목과 버튼은 그대로 있고 목록 자리만 바뀐다 */
export function ListStates({ state: first = 'loading' }: { state?: State }) {
  const [state, setState] = useState<State>(first);
  const retry = () => { setState('loading'); setTimeout(() => setState('ready'), 1200); };
  return (
    <Page title="파일" width="post" actions={<Button onClick={() => setState('ready')}><Upload />파일 올리기</Button>}>
      {state === 'loading' && (
        <div aria-busy="true" aria-label="파일을 불러오는 중" role="status" className="flex flex-col divide-y divide-neutral-2 rounded-8 border border-neutral-1">
          {[0, 1, 2].map((i) => <div key={i} className="flex items-center gap-space-10 px-space-inset-container-m py-space-8"><Skeleton shape="rect" className="size-space-40" /><div className="flex min-w-0 flex-1 flex-col gap-space-8"><Skeleton className="w-1/2" /><Skeleton className="w-1/4" /></div></div>)}
        </div>
      )}
      {state === 'empty' && <EmptyState size="l" icon={<FolderOpen />} title="아직 파일이 없습니다">파일을 올리면 팀 사람 모두가 여기에서 봅니다.</EmptyState>}
      {state === 'error' && <EmptyState size="l" icon={<WifiOff />} title="파일을 불러오지 못했습니다" actions={<Button variant="secondary" onClick={retry}><RefreshCw />다시 시도</Button>}>인터넷 연결을 확인하고 다시 시도해 주세요.</EmptyState>}
      {state === 'ready' && <List label="파일" outlined divided>{FILES.map((f) => <ListItem key={f.name} leading={<LeadingTile><FileText /></LeadingTile>} title={f.name} meta={<Meta>{f.meta}</Meta>} href="#file" />)}</List>}
    </Page>
  );
}
