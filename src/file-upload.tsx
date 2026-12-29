'use client';
import { useRef, useState, type DragEvent, type ReactElement, type ReactNode } from 'react';
import { Upload } from 'lucide-react';
import { useRender } from '@base-ui/react/use-render';
import { cn } from './cn.js';

export type DropZoneProps = {
  /** 놓은 파일들 */
  onFiles: (files: File[]) => void;
  label?: string;
  /** 놓으면 어떻게 되는지 — "게시물에 첨부됩니다." */
  description?: string;
  /** m(기본) 높이 160 이상 · s 댓글 필드처럼 낮은 자리 */
  size?: 's' | 'm';
  disabled?: boolean;
  /** 평소에 보이는 내용 */
  children: ReactNode;
  className?: string;
};

/** 파일을 끌어오면 내용 위에 놓는 자리를 띄운다. 끌기만 두지 않고 FileButton도 함께 둔다 */
export function DropZone({ onFiles, label = '여기에 파일을 놓아 주세요', description, size = 'm', disabled, children, className }: DropZoneProps) {
  const [over, setOver] = useState(false);
  const depth = useRef(0);
  const hasFiles = (e: DragEvent) => !disabled && e.dataTransfer.types.includes('Files');
  const s = size === 's';
  return (
    <div
      data-kion="drop-zone"
      className={cn('relative', className)}
      onDragEnter={(e) => { if (hasFiles(e)) { e.preventDefault(); depth.current += 1; setOver(true); } }}
      onDragOver={(e) => { if (hasFiles(e)) { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; } }}
      onDragLeave={(e) => { if (hasFiles(e) && --depth.current <= 0) { depth.current = 0; setOver(false); } }}
      onDrop={(e) => { if (hasFiles(e)) { e.preventDefault(); depth.current = 0; setOver(false); onFiles([...e.dataTransfer.files]); } }}
    >
      {children}
      {over && (
        <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 z-1 bg-neutral-1', !s && 'p-space-16')}>
          <div className={cn('flex h-full min-w-0 items-center justify-center border border-dashed border-brand-1 bg-brand-3 px-[11px] text-brand-1', s ? 'gap-space-8 rounded-4' : 'flex-col rounded-8 py-[11px]')}>
            <Upload className={cn('flex-none', s ? 'size-space-16' : 'mb-space-12 size-space-32 icon-large')} />
            <span className="max-w-full min-w-0 truncate text-body-bold">{label}</span>
            {description && !s && <span className="mt-space-4 max-w-full truncate text-body-regular text-neutral-2">{description}</span>}
          </div>
        </div>
      )}
    </div>
  );
}

export type FileButtonProps = {
  onFiles: (files: File[]) => void;
  /** 받을 형식 — ".pdf,image/*" */
  accept?: string;
  multiple?: boolean;
  /** 누를 버튼 — <Button variant="secondary">파일 선택</Button> · <IconButton label="파일 첨부"> */
  render: ReactElement;
};

/** 파일 고르기 창을 여는 버튼 */
export function FileButton({ onFiles, accept, multiple = true, render }: FileButtonProps) {
  const input = useRef<HTMLInputElement>(null);
  const button = useRender({ render, props: { onClick: () => input.current?.click() } });
  return (
    <>
      {button}
      <input ref={input} type="file" hidden accept={accept} multiple={multiple} onChange={(e) => { const files = [...(e.target.files ?? [])]; e.target.value = ''; if (files.length) onFiles(files); }} />
    </>
  );
}
