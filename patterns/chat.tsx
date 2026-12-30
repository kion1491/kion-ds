'use client';
// 대화 — 대화 · 소식
// 언제: 한 사람이나 방과 글을 주고받는다
// 짜임: Page bottom(MessageField) → MessageList → Message
// 바꿀 것: talks, 보내는 일(onSend)
// 틀: AppShell 안에
import { useState } from 'react';
import { Reply, SmilePlus } from 'lucide-react';
import { Avatar, Divider, IconButton, Message, MessageField, MessageList, Page, TypingIndicator } from 'kion-ds';

type Talk = { id: number; mine?: boolean; text: string; time: string; continued?: boolean; liked?: boolean };

/** 대화 — 입력창은 아래에 붙고 글만 스크롤된다 */
export function Chat() {
  const [talks, setTalks] = useState<Talk[]>([
    { id: 1, text: '표 안쪽 간격을 줄여 봤어요', time: '오전 9:12' }, { id: 2, text: '어떤가요?', time: '오전 9:12', continued: true },
    { id: 3, mine: true, text: '훨씬 낫네요. 이대로 가요', time: '오전 9:15' }, { id: 4, text: '그럼 오늘 안에 올려 둘게요', time: '오전 9:16' },
  ]);
  const like = (id: number) => setTalks((all) => all.map((t) => (t.id === id ? { ...t, liked: !t.liked } : t)));
  return (
    <Page title="이도윤" description="디자인팀" bottom={<MessageField label="메시지" onSend={(text) => setTalks((all) => [...all, { id: all.length + 1, mine: true, text, time: '방금' }])} />}>
      <MessageList label="이도윤과의 대화">
        <Divider label="12월 29일 화요일" />
        {talks.map((t) => (
          <Message
            key={t.id} author={t.mine ? '나' : '이도윤'} mine={t.mine} time={t.time} continued={t.continued} avatar={<Avatar size="m" />}
            reactions={t.liked ? [{ emoji: '👍', count: 1, mine: true }] : undefined} onReact={() => like(t.id)}
            actions={<><IconButton label="답글" variant="ghost" size="s"><Reply /></IconButton><IconButton label="좋아요" variant="ghost" size="s" onClick={() => like(t.id)}><SmilePlus /></IconButton></>}
          >{t.text}</Message>
        ))}
        <TypingIndicator name="이도윤" avatar={<Avatar size="m" />} />
      </MessageList>
    </Page>
  );
}
