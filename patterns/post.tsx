'use client';
// 게시글 — 대화 · 소식
// 언제: 공지 · 글 하나를 읽고 반응하고 댓글을 단다
// 짜임: Page width="post"(breadcrumb) → UserProfile size="l" → 본문 → 반응 → 댓글
// 바꿀 것: 글과 댓글, 읽은 사람, 좋아요 · 댓글을 저장하는 일
// 틀: AppShell 안에
import { useState } from 'react';
import { Download, FileText, Link, ThumbsUp, Trash2 } from 'lucide-react';
import {
  AlertDialog, Avatar, Breadcrumb, Divider, EmptyState, IconButton, IconToggle, LeadingTile, List, ListItem, MessageField, Meta, Page, Section, toast,
  UserProfile,
} from 'kion-ds';

type Reply = { id: number; who: string; text: string; time: string; mine?: boolean };

/** 게시글 — 본문은 좁은 한 칸에서 읽고, 댓글은 바로 아래에 */
export function Post() {
  const [liked, setLiked] = useState(false);
  const [replies, setReplies] = useState<Reply[]>([{ id: 1, who: '이도윤', text: '자리 배치는 언제 알 수 있나요?', time: '1시간 전' }, { id: 2, who: '최지우', text: '30일 오후에 올릴게요.', time: '40분 전' }]);
  const [out, setOut] = useState<Reply | null>(null);

  return (
    <Page title="1월 5일부터 새 사무실로 갑니다" width="post" breadcrumb={<Breadcrumb items={[{ label: '게시판', href: '#board' }, { label: '공지', href: '#notice' }]} />} actions={<IconButton label="링크 복사" onClick={() => toast('링크를 복사했습니다')}><Link /></IconButton>}>
      <article className="flex flex-col gap-space-24">
        <UserProfile name="박서준" title="경영지원팀" sub={<Meta>{['2026-12-29 (화)', '조회 128']}</Meta>} size="l" />
        <Divider />
        <div className="flex flex-col gap-space-16">
          <p>안녕하세요. 1월 5일 화요일부터 새 사무실에서 일합니다. 4일에는 짐을 옮기니 모두 집에서 일해 주세요.</p>
          <h2 className="text-heading-5-bold">30일까지 해 주세요</h2>
          <ul className="flex list-disc flex-col gap-space-8 ps-space-20"><li>책상 위 물건을 상자에 담고 이름을 적는다</li><li>쓰지 않는 의자와 모니터에 빨간 종이를 붙인다</li><li>출입증 사진을 올린다</li></ul>
          <h2 className="text-heading-5-bold">새 주소</h2>
          <p>서울시 중구 세종대로 110, 7층. 1층에서 이름을 말하면 출입증을 드립니다.</p>
        </div>
        <List label="붙은 파일" outlined><ListItem leading={<LeadingTile><FileText /></LeadingTile>} title="짐 싸는 법.pdf" supporting="1.2MB" trailing={<IconButton label="짐 싸는 법.pdf 내려받기" variant="ghost" onClick={() => toast('내려받습니다')}><Download /></IconButton>} /></List>
        <div className="flex items-center gap-space-8"><IconToggle label="좋아요" pressed={liked} onPressedChange={setLiked}><ThumbsUp /></IconToggle><span className="text-neutral-2">{`${24 + (liked ? 1 : 0)}명이 좋아합니다`}</span></div>
      </article>
      <Section title={`댓글 ${replies.length}`}>
        <div className="flex flex-col gap-space-20">
          {replies.length ? (
            <ul className="flex flex-col gap-space-20">
              {replies.map((r) => <li key={r.id} className="flex flex-col gap-space-8"><div className="flex items-start justify-between gap-space-8"><UserProfile name={r.who} time={r.time} size="s" />{r.mine && <IconButton label="댓글 삭제" variant="ghost" size="s" onClick={() => setOut(r)}><Trash2 /></IconButton>}</div><p className="ps-space-32">{r.text}</p></li>)}
            </ul>
          ) : <EmptyState size="s">첫 댓글을 남겨 보세요.</EmptyState>}
          <MessageField label="댓글" avatar={<Avatar size="l" />} hideSend onSend={(text) => setReplies((all) => [...all, { id: all.length + 1, who: '김하늘', text, time: '방금', mine: true }])} />
        </div>
      </Section>
      <AlertDialog open={out !== null} onOpenChange={(next) => { if (!next) setOut(null); }} title="댓글을 삭제할까요?" description="삭제한 댓글은 되돌릴 수 없습니다." confirmLabel="삭제" danger onConfirm={() => { setReplies((all) => all.filter((r) => r.id !== out?.id)); setOut(null); toast('삭제했습니다'); }} />
    </Page>
  );
}
