'use client';
import { useRef, useState, type ReactElement, type ReactNode } from 'react';
import { Dialog as Base } from '@base-ui/react/dialog';
import { AlertDialog as BaseAlert } from '@base-ui/react/alert-dialog';
import { Button, ButtonGroup, SizeContext } from './button.js';
import { cn } from './cn.js';
import { Sheet, type SheetProps } from './sheet.js';

// 휴대폰: 작은 창은 아래에서 올라온 시트, 내용이 많은 창은 화면 전체
const SHEET = 'max-md:mx-0 max-md:mb-0 max-md:w-full max-md:max-w-none max-md:rounded-b-none max-md:pb-[env(safe-area-inset-bottom)]';
const FULL = 'max-md:inset-0 max-md:m-0 max-md:h-dvh max-md:max-h-none max-md:w-full max-md:max-w-none max-md:rounded-none max-md:pb-[env(safe-area-inset-bottom)]';
const SIZE = { xs: 'w-dialog-xs', s: 'w-dialog-s', m: 'w-dialog-m', l: 'w-dialog-l', xl: 'w-dialog-xl' };

export type DialogProps = SheetProps & {
  /** xs(기본) 작은 보기 · s 입력 하나 · m 목록과 설정 · l 글쓰기 · 상세 · xl 카드 격자 · 왼쪽 메뉴. 휴대폰에서 xs · s는 아래 시트, m부터는 화면 전체가 된다 */
  size?: keyof typeof SIZE;
};

/** 한 가지 일을 하게 하는 창. 뒤 화면을 막지 않는다(Dimmed 없음). 되묻는 창은 AlertDialog */
export function Dialog({ size = 'xs', ...props }: DialogProps) {
  return <Sheet name="dialog" className={cn('fixed inset-0 m-auto h-fit max-size-window rounded-12', SIZE[size], size === 'xs' || size === 's' ? SHEET : FULL)} {...props} />;
}

/** 창을 닫는 버튼. 기본은 보조 버튼 — <DialogClose>취소</DialogClose> */
export function DialogClose({ children, render }: { children?: ReactNode; render?: ReactElement }) {
  return <Base.Close render={render ?? <Button variant="secondary">{children}</Button>} />;
}

export type AlertDialogProps = {
  /** 무엇을 하려는지 묻는 한 문장 — "업무를 삭제할까요?" */
  title: string;
  /** 결과와 되돌릴 수 있는지 — "삭제한 업무는 되돌릴 수 없습니다." */
  description?: string;
  /** 하려는 일의 동사 — "삭제" · "나가기" */
  confirmLabel: string;
  cancelLabel?: string;
  /** 없애거나 떠나는 일이면 켠다(되살릴 수 있어도) */
  danger?: boolean;
  /** Promise를 돌려주면 끝날 때까지 버튼을 막고, 성공하면 닫는다. 실패하면 열린 채 남는다 */
  onConfirm: () => void | Promise<unknown>;
  trigger?: ReactElement;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/** 하려는 일을 한 번 더 묻는 창. 답할 때까지 뒤 화면을 막는다. Esc는 취소, 바깥을 눌러도 닫히지 않는다 */
export function AlertDialog({ title, description, confirmLabel, cancelLabel = '취소', danger, onConfirm, trigger, open, onOpenChange }: AlertDialogProps) {
  const actions = useRef<BaseAlert.Root.Actions>(null);
  const cancel = useRef<HTMLButtonElement>(null);
  const [pending, setPending] = useState(false);

  const confirm = async () => {
    setPending(true);
    try {
      await onConfirm();
      actions.current?.close();
    } finally {
      setPending(false);
    }
  };

  return (
    <BaseAlert.Root
      actionsRef={actions}
      open={open}
      onOpenChange={(next, details) => (pending && details.reason !== 'imperative-action' ? details.cancel() : onOpenChange?.(next))}
    >
      {trigger && <BaseAlert.Trigger render={trigger} />}
      <BaseAlert.Portal>
        <BaseAlert.Backdrop className="fixed inset-0 z-layer bg-overlay-1" />
        <BaseAlert.Popup data-kion="alert-dialog" initialFocus={cancel} className={cn('fixed inset-0 z-layer m-auto flex h-fit max-size-window flex-col rounded-12 surface-raised text-left text-body-regular text-neutral-1 shadow-3 outline-none w-dialog-s gap-space-24 overflow-auto p-space-inset-container-m')}>
          <div className="flex min-w-0 flex-col gap-space-6">
            <BaseAlert.Title className="text-heading-5-bold">{title}</BaseAlert.Title>
            {description && <BaseAlert.Description className="text-neutral-2">{description}</BaseAlert.Description>}
          </div>
          <SizeContext value={null}><ButtonGroup size="l">
            <BaseAlert.Close ref={cancel} disabled={pending} render={<Button variant="secondary">{cancelLabel}</Button>} />
            <Button variant={danger ? 'danger' : 'primary'} disabled={pending} onClick={confirm}>{confirmLabel}</Button>
          </ButtonGroup></SizeContext>
        </BaseAlert.Popup>
      </BaseAlert.Portal>
    </BaseAlert.Root>
  );
}
