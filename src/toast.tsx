'use client';
import { Toast as Base } from '@base-ui/react/toast';
import { Check, CircleAlert, X } from 'lucide-react';
import { cn } from './cn.js';

type Data = { action?: { label: string; onClick: () => void }; closable?: boolean };
const manager = Base.createToastManager<Data>();
let last: string | undefined;

export type ToastOptions = {
  error?: boolean;
  /** 이어서 할 행동 하나 — "다시 시도" · "실행 취소" */
  action?: { label: string; onClick: () => void };
};

/** 한 일의 결과를 잠깐 알린다. 새로 뜨면 앞의 것은 사라진다. 앱에 <Toaster />를 한 번 둔다 */
export function toast(message: string, { error, action }: ToastOptions = {}) {
  if (last) manager.close(last);
  last = manager.add({ description: message, type: error ? 'error' : 'success', priority: error ? 'high' : 'low', timeout: action ? 8000 : 4000, data: { action } });
}

/** 앱의 가장 바깥에 한 번 */
export function Toaster() {
  return <Base.Provider toastManager={manager} limit={1}><Base.Portal><Base.Viewport className="fixed inset-x-0 top-space-80 z-layer mx-auto flex w-fit max-w-full flex-col items-center outline-none"><Items /></Base.Viewport></Base.Portal></Base.Provider>;
}

const BUTTON = 'inline-flex h-size-control-m flex-none cursor-pointer items-center justify-center rounded-4 transition-colors outline-2 outline-transparent focus-visible:shadow-focus';

function Items() {
  const { toasts } = Base.useToastManager<Data>();
  return toasts.map((t) => {
    const error = t.type === 'error';
    const action = t.data?.action;
    const press = error ? 'hover:bg-danger-1-hover active:bg-danger-1-pressed' : 'hover:bg-inverse-2-hover active:bg-inverse-2-pressed';
    const Icon = error ? CircleAlert : Check;
    return (
      <Base.Root key={t.id} toast={t} swipeDirection="up" data-kion="toast" aria-label={error ? '오류' : '알림'} className={cn('flex min-h-size-control-l w-max max-w-[min(480px,calc(100vw-32px))] items-center rounded-12 text-left text-body-regular wrap-anywhere break-keep text-inverse-1 shadow-3 outline-1 outline-transparent transition-opacity data-ending-style:opacity-0 data-limited:hidden data-starting-style:opacity-0 motion-reduce:transition-none', error ? 'bg-danger-1' : 'bg-inverse-2', action ? 'gap-space-gap-control-m p-space-4 ps-space-inset-control-l' : 'px-space-inset-control-l py-space-10')}>
        <Base.Content className="flex min-w-0 flex-1 items-center gap-space-gap-icon-l">
          <Icon aria-hidden="true" className="size-space-16 flex-none" />
          <Base.Description className="min-w-0" />
        </Base.Content>
        {action && (
          <span className="flex flex-none">
            <button type="button" onClick={() => { action.onClick(); manager.close(t.id); }} className={cn(BUTTON, press, 'px-space-inset-control-m text-body-medium whitespace-nowrap')}>{action.label}</button>
            <Base.Close aria-label="닫기" className={cn(BUTTON, press, 'w-size-control-m text-inverse-2 [&>svg]:size-space-16')}><X /></Base.Close>
          </span>
        )}
      </Base.Root>
    );
  });
}
