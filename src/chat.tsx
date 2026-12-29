'use client';
import { useEffect, useLayoutEffect, useRef, type ReactElement, type ReactNode } from 'react';
import { cn } from './cn.js';
import { FOCUS } from './styles.js';

export type MessageListProps = {
  /** 누구와의 대화인지 */
  label: string;
  /** Message · Divider label="12월 29일 월요일" · TypingIndicator */
  children: ReactNode;
  className?: string;
};

/** 대화의 글들. 맨 아래를 보고 있으면 새 글이 올 때 따라 내려가고, 위를 읽고 있으면 그대로 둔다 */
export function MessageList({ label, children, className }: MessageListProps) {
  const box = useRef<HTMLDivElement>(null);
  const low = useRef(true);
  const scroller = () => { let el: HTMLElement | null = box.current; while (el && !/auto|scroll/.test(getComputedStyle(el).overflowY)) el = el.parentElement; return el; };
  useEffect(() => {
    const el = scroller();
    if (!el) return;
    const read = () => { low.current = el.scrollHeight - el.scrollTop - el.clientHeight < 48; };
    el.addEventListener('scroll', read, { passive: true });
    return () => el.removeEventListener('scroll', read);
  }, []);
  useLayoutEffect(() => { const el = scroller(); if (el && low.current) el.scrollTop = el.scrollHeight; }, [children]);
  return <div ref={box} data-kion="message-list" role="log" aria-label={label} className={cn('mt-auto flex min-w-0 flex-col gap-space-16', className)}>{children}</div>;
}

export type MessageProps = {
  /** 쓴 사람 */
  author: string;
  /** "오후 2:10" */
  time: string;
  /** <Avatar size="m" /> */
  avatar?: ReactElement;
  /** 내가 쓴 글 — 오른쪽, 브랜드 옅은 면 */
  mine?: boolean;
  /** 같은 사람이 바로 이어 쓴 글 — 사진과 이름을 다시 보이지 않는다 */
  continued?: boolean;
  /** 답한 글 */
  reply?: { author: string; text: string };
  reactions?: { emoji: string; count: number; /** 나도 눌렀다 */ mine?: boolean }[];
  onReact?: (emoji: string) => void;
  /** 글 옆에 뜨는 IconButton ghost들 — 답글 · 반응 · 더보기. 터치에서는 글 아래에 늘 보인다 */
  actions?: ReactNode;
  /** 시각 옆 — "안 읽음 2" · "보내지 못함" */
  status?: ReactNode;
  /** 말풍선 아래 — 사진 · 파일 */
  attachments?: ReactNode;
  /** 글 */
  children?: ReactNode;
};

/** 대화의 글 하나 */
export function Message({ author, time, avatar, mine, continued, reply, reactions, onReact, actions, status, attachments, children }: MessageProps) {
  return (
    <article data-kion="message" aria-label={`${mine ? '내 글' : author}, ${time}`} className={cn('group/message flex min-w-0 gap-space-8', mine && 'flex-row-reverse', continued && '-mt-space-10')}>
      {!mine && avatar && <span className={cn('flex w-space-32 flex-none justify-center', continued && 'invisible h-0')}>{avatar}</span>}
      <div className={cn('flex max-w-[min(80%,560px)] min-w-0 flex-col gap-space-4', mine && 'items-end')}>
        {!mine && !continued && <span className="text-caption-bold text-neutral-2">{author}</span>}
        <div className={cn('relative flex min-w-0 max-w-full flex-col gap-space-4', mine && 'items-end')}>
        <div className={cn('flex min-w-0 max-w-full items-end gap-space-6', mine && 'flex-row-reverse')}>
          <div className={cn('flex min-w-0 flex-col gap-space-4', mine && 'items-end')}>
            {children !== undefined && (
              <div className={cn('max-w-full rounded-12 px-space-12 py-space-8 text-body-regular wrap-anywhere whitespace-pre-wrap text-neutral-1', mine ? 'bg-brand-2' : 'bg-neutral-3', !continued && (mine ? 'rounded-se-2' : 'rounded-ss-2'))}>
                {reply && <div className="mb-space-6 border-s-2 border-neutral-3 ps-space-8 text-caption-regular text-neutral-2"><span className="text-caption-bold">{reply.author}</span><p className="line-clamp-2">{reply.text}</p></div>}
                {children}
              </div>
            )}
            {attachments}
          </div>
          <span className={cn('flex flex-none flex-col text-caption-regular whitespace-nowrap text-neutral-3', mine && 'items-end')}>{status}<time>{time}</time></span>
        </div>
        {/* 마우스에서는 말풍선 위 모서리에 뜨고, 터치에서는 글 아래에 늘 있다 */}
        {actions && <span className={cn('flex pointer-fine:absolute pointer-fine:-top-space-24 pointer-fine:z-1 pointer-fine:rounded-8 pointer-fine:border pointer-fine:border-neutral-1 pointer-fine:bg-neutral-1 pointer-fine:opacity-0 pointer-fine:shadow-1 pointer-fine:transition-opacity group-focus-within/message:opacity-100 group-hover/message:opacity-100 has-aria-expanded:opacity-100', mine ? 'pointer-fine:end-space-8' : 'pointer-fine:start-space-8')}>{actions}</span>}
        </div>
        {reactions && reactions.length > 0 && (
          <div className="flex flex-wrap gap-space-4">
            {reactions.map((r) => (
              <button key={r.emoji} type="button" aria-pressed={Boolean(r.mine)} aria-label={`${r.emoji} ${r.count}명`} disabled={!onReact} onClick={() => onReact?.(r.emoji)}
                className={cn('inline-flex h-size-control-xs items-center gap-space-4 rounded-full border px-space-8 text-caption-medium transition-colors enabled:cursor-pointer', FOCUS, r.mine ? 'border-brand-selected bg-brand-selected text-brand-selected' : 'border-neutral-1 bg-neutral-1 text-neutral-2 enabled:hover:bg-neutral-1-hover')}>
                <span aria-hidden="true">{r.emoji}</span>{r.count}
              </button>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

/** 상대가 적고 있다. MessageList 맨 끝에 */
export function TypingIndicator({ name, avatar }: { name: string; avatar?: ReactElement }) {
  return (
    <div data-kion="typing-indicator" role="status" className="flex items-center gap-space-8 text-caption-regular text-neutral-3">
      {avatar && <span className="flex w-space-32 flex-none justify-center">{avatar}</span>}
      <span aria-hidden="true" className="inline-flex h-space-32 items-center gap-space-4 rounded-12 bg-neutral-3 px-space-12">
        {[0, 1, 2].map((i) => <span key={i} className="size-space-6 animate-pulse rounded-full bg-inverse-4 motion-reduce:animate-none" style={{ animationDelay: `${i * 200}ms` }} />)}
      </span>
      {name}님이 입력하고 있습니다
    </div>
  );
}
