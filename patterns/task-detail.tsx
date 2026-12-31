'use client';
// 업무 상세 — 상세
// 언제: 업무 · 글 · 문의 하나를 열어 읽고, 속성을 그 자리에서 고치고, 댓글을 단다
// 짜임: Page(breadcrumb) → 넓은 칸에 본문 · 하위 업무 · 댓글, 좁은 칸에 속성(DescriptionList 안의 Inline 필드)
// 바꿀 것: SUBS · 댓글, 속성의 선택지, 고칠 때마다 저장하는 일
// 틀: AppShell 안에
import { useState } from 'react';
import { Copy, Ellipsis, Link, Trash2 } from 'lucide-react';
import {
  AlertDialog, Avatar, Breadcrumb, Checkbox, DescriptionItem, DescriptionList, IconButton, InlineDateField, InlineDropdown, List, ListItem, Menu,
  MenuDivider, MenuItem, MenuRadioGroup, MenuRadioItem, MessageField, Page, Priority, Section, StatusChip, toast, UserProfile,
} from 'kion-ds';

const STATUS = { 요청: 'sky', 진행: 'green', 피드백: 'orange', 완료: 'purple' } as const;
const PEOPLE = ['김하늘', '이도윤', '박서준', '최지우', '정민서'].map((name) => ({ value: name, label: name }));
type Talk = { id: number; who: string; text: string; time: string };

/** 업무 상세 — 휴대폰에서는 속성이 본문 위로 온다 */
export function TaskDetail() {
  const [status, setStatus] = useState<keyof typeof STATUS>('진행');
  const [subs, setSubs] = useState([{ name: '카드사 오류 표 모으기', done: true }, { name: '오류마다 글 쓰기', done: true }, { name: '알림 화면 만들기', done: false }, { name: '시험 결제로 확인하기', done: false }]);
  const [talks, setTalks] = useState<Talk[]>([{ id: 1, who: '이도윤', text: '한도 초과일 때는 다른 카드로 바꾸는 버튼을 함께 두면 좋겠어요.', time: '어제' }, { id: 2, who: '최지우', text: '좋아요. 글은 오늘 안에 정리해서 올릴게요.', time: '2시간 전' }]);
  const [asking, setAsking] = useState(false);
  const done = subs.filter((s) => s.done).length;

  return (
    <Page
      title="결제 실패 알림 추가하기" breadcrumb={<Breadcrumb items={[{ label: '모바일 앱 개편', href: '#project' }, { label: '업무', href: '#tasks' }]} />}
      actions={<>
        <IconButton label="링크 복사" onClick={() => toast('링크를 복사했습니다')}><Link /></IconButton>
        <Menu align="end" trigger={<IconButton label="더 보기"><Ellipsis /></IconButton>}><MenuItem icon={<Copy />}>복제</MenuItem><MenuDivider /><MenuItem icon={<Trash2 />} danger onClick={() => setAsking(true)}>삭제</MenuItem></Menu>
      </>}
    >
      <div className="grid gap-x-space-48 gap-y-space-layout-section lg:grid-cols-3">
        <aside aria-label="속성" className="min-w-0 lg:order-last lg:border-s lg:border-neutral-2 lg:ps-space-24">
          <DescriptionList>
            <DescriptionItem label="상태">
              <Menu trigger={<StatusChip color={STATUS[status]}>{status}</StatusChip>}><MenuRadioGroup label="상태" value={status} onValueChange={(next) => setStatus(next as keyof typeof STATUS)}>{Object.keys(STATUS).map((s) => <MenuRadioItem key={s} value={s}>{s}</MenuRadioItem>)}</MenuRadioGroup></Menu>
            </DescriptionItem>
            <DescriptionItem label="담당자"><InlineDropdown className="-ms-space-12" label="담당자" options={PEOPLE} defaultValue="김하늘" /></DescriptionItem>
            <DescriptionItem label="마감일"><InlineDateField className="-ms-space-12" label="마감일" defaultValue="2026-12-31" /></DescriptionItem>
            <DescriptionItem label="우선순위"><Priority value="high" /></DescriptionItem>
            <DescriptionItem label="만든 사람"><UserProfile name="박서준" size="xs" /></DescriptionItem>
            <DescriptionItem label="만든 날">2026-12-22</DescriptionItem>
          </DescriptionList>
        </aside>
        <div className="min-w-0 lg:col-span-2">
          <Section title="설명">
            <div className="flex flex-col gap-space-12">
              <p>결제가 실패하면 지금은 "오류가 났습니다"만 보인다. 왜 실패했는지와 무엇을 하면 되는지를 함께 알려 준다.</p>
              <p>한도 초과 · 잔액 부족 · 카드 정지 · 연결 끊김의 네 가지를 먼저 다룬다.</p>
            </div>
          </Section>
          <Section title="하위 업무" actions={<span className="text-neutral-3">{`${subs.length}개 가운데 ${done}개 끝냄`}</span>}>
            <List label="하위 업무" outlined divided>
              {subs.map((s) => <ListItem key={s.name} title={s.name} done={s.done} checkbox={<Checkbox aria-label={`${s.name} 끝냄`} checked={s.done} onCheckedChange={(next) => setSubs((all) => all.map((x) => (x.name === s.name ? { ...x, done: next } : x)))} />} />)}
            </List>
          </Section>
          <Section title={`댓글 ${talks.length}`}>
            <div className="flex flex-col gap-space-16">
              <ul className="flex flex-col gap-space-20">{talks.map((t) => <li key={t.id} className="flex flex-col gap-space-8"><UserProfile name={t.who} time={t.time} size="s" /><p className="ps-space-32">{t.text}</p></li>)}</ul>
              <MessageField label="댓글" avatar={<Avatar size="s" />} hideSend onSend={(text) => setTalks((all) => [...all, { id: all.length + 1, who: '김하늘', text, time: '방금' }])} />
            </div>
          </Section>
        </div>
      </div>
      <AlertDialog open={asking} onOpenChange={setAsking} title="이 업무를 삭제할까요?" description="하위 업무와 댓글도 함께 사라지고 되돌릴 수 없습니다." confirmLabel="삭제" danger onConfirm={() => toast('삭제했습니다')} />
    </Page>
  );
}
