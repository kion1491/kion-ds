'use client';
import { useState, type ReactElement, type ReactNode } from 'react';
import { Send } from 'lucide-react';
import { IconButton, SizeContext } from './button.js';
import { cn } from './cn.js';

export type MessageFieldProps = {
  /** 무엇을 적는지 — "댓글" */
  label: string;
  placeholder?: string;
  /** Enter나 보내기 버튼을 누르면. 보낸 뒤 비운다 */
  onSend: (text: string) => void;
  /** 쓴 사람 — 위의 댓글과 같은 크기의 <Avatar size="s" /> */
  avatar?: ReactElement;
  /** 보내기 앞의 IconButton들(크기는 필드가 정한다) */
  actions?: ReactNode;
  /** 보내기 버튼을 두지 않는다(댓글) */
  hideSend?: boolean;
  /** 글이 없어도 보낼 수 있다(파일이 붙었을 때) */
  canSendEmpty?: boolean;
  disabled?: boolean;
  className?: string;
};

/** 적은 글을 Enter로 보낸다. 줄바꿈은 Shift+Enter. 저장하는 글은 TextArea */
export function MessageField({ label, placeholder = `${label} 입력`, onSend, avatar, actions, hideSend, canSendEmpty, disabled, className }: MessageFieldProps) {
  const [text, setText] = useState('');
  const ready = Boolean(text.trim()) || Boolean(canSendEmpty);
  const send = () => { if (ready) { onSend(text.trim()); setText(''); } };
  return (
    <div data-kion="message-field" className={cn('flex w-full min-w-0 items-start gap-space-8', className)}>
      {avatar && <span className="flex h-size-control-l flex-none items-center">{avatar}</span>}
      <div className={cn('flex min-w-0 flex-1 items-end gap-space-gap-icon-l rounded-4 border px-control-l py-[7px] transition-colors', disabled ? 'border-neutral-disabled bg-neutral-disabled' : 'border-neutral-1 bg-neutral-1 hover:border-neutral-1-hover has-[textarea:focus]:border-neutral-focus')}>
        <textarea
          rows={1} value={text} disabled={disabled} aria-label={label} placeholder={placeholder}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(); } }}
          className="max-h-space-120 min-w-0 flex-1 resize-none bg-transparent py-space-2 text-body-regular pointer-coarse:text-heading-5-regular wrap-anywhere text-neutral-1 outline-none field-sizing-content placeholder:text-neutral-4 placeholder:opacity-100 disabled:cursor-not-allowed disabled:text-neutral-disabled disabled:placeholder:text-neutral-disabled"
        />
        <SizeContext value="xs">
          <span className="flex flex-none items-center gap-space-gap-control-xs">
            {actions}
            {!hideSend && <IconButton label="보내기" disabled={disabled || !ready} onClick={send}><Send /></IconButton>}
          </span>
        </SizeContext>
      </div>
    </div>
  );
}
