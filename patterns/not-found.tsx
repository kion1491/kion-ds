'use client';
// 없는 화면 · 오류 — 결과 · 상태
// 언제: 주소가 틀렸거나(404), 권한이 없거나(403), 서버가 멈췄을 때(500) 화면 전체에 보인다
// 짜임: Page → EmptyState size="l" → 갈 곳 버튼
// 바꿀 것: 글과 버튼이 갈 주소. kind를 라우터의 오류에 잇는다
// 틀: AppShell 안에
import { CircleAlert, FileSearch, Lock } from 'lucide-react';
import { Button, EmptyState, Page, toast } from 'kion-ds';

const KIND = {
  missing: { icon: <FileSearch />, title: '찾는 화면이 없습니다', text: '주소가 바뀌었거나 지워졌을 수 있습니다. 주소를 다시 보거나 홈에서 찾아 주세요.' },
  locked: { icon: <Lock />, title: '볼 수 있는 권한이 없습니다', text: '이 프로젝트에 참여한 사람만 볼 수 있습니다. 관리자에게 부탁하면 들어올 수 있습니다.' },
  broken: { icon: <CircleAlert />, title: '화면을 불러오지 못했습니다', text: '우리 쪽 문제입니다. 잠시 뒤 다시 시도해 주세요. 적던 것은 사라지지 않았습니다.' },
};

/** 갈 수 없는 화면 — 왜 그런지와, 할 수 있는 일 하나 */
export function NotFound({ kind = 'missing' }: { kind?: keyof typeof KIND }) {
  const k = KIND[kind];
  const home = <Button variant="secondary" render={<a href="#home" />}>홈으로</Button>;
  return (
    <Page title={k.title}>
      <EmptyState
        size="l" icon={k.icon}
        actions={<>{home}{kind === 'locked' && <Button onClick={() => toast('관리자에게 부탁했습니다')}>권한 부탁하기</Button>}{kind === 'broken' && <Button onClick={() => location.reload()}>다시 시도</Button>}</>}
      >{k.text}</EmptyState>
    </Page>
  );
}
