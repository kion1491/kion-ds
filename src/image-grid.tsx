'use client';
import { useRef, type ReactElement } from 'react';
import { ArrowLeft, ArrowRight, EllipsisVertical, Plus, Star, Trash2 } from 'lucide-react';
import { IconButton } from './button.js';
import { cn } from './cn.js';
import { FileButton } from './file-upload.js';
import { Menu, MenuDivider, MenuItem } from './menu.js';
import { useSort } from './sort.js';
import { FOCUS } from './styles.js';

export type GridImage = { id: string; src: string; /** 읽어 주는 이름 — 파일 이름도 된다 */ name: string };

export type ImageGridProps = {
  /** 무엇의 사진인지 — "상품 사진" */
  label: string;
  images: GridImage[];
  /** 주면 끌어서 순서를 바꾼다. 끌지 않고 옮기는 메뉴도 저절로 붙는다. 새 차례대로 준다 */
  onReorder?: (images: GridImage[]) => void;
  onRemove?: (image: GridImage) => void;
  /** 주면 끝에 사진 더하기 칸이 생긴다 */
  onAdd?: (files: File[]) => void;
  /** 더할 수 있는 수. 차면 더하기 칸이 사라진다 */
  max?: number;
  /** 첫 사진에 붙는 이름표. 순서가 뜻이 없으면 빈 글자 */
  mainLabel?: string;
  className?: string;
};

/** 올린 사진들. 첫 사진이 대표다 */
export function ImageGrid({ label, images, onReorder, onRemove, onAdd, max = Infinity, mainLabel = '대표', className }: ImageGridProps) {
  const box = useRef<HTMLUListElement>(null);
  const place = (id: string, index: number) => {
    const rest = images.filter((im) => im.id !== id);
    onReorder!([...rest.slice(0, index), images.find((im) => im.id === id)!, ...rest.slice(index)]);
  };
  const sort = useSort(box, onReorder && ((id, _group, index) => place(id, index)), { grid: true });
  const move = (im: GridImage, index: number) => { place(im.id, index); sort.say(`${im.name}, ${images.length}장 가운데 ${index + 1}번째로 옮겼습니다`); };
  const add: ReactElement = (
    <button type="button" className={cn('flex size-full cursor-pointer flex-col items-center justify-center gap-space-4 rounded-8 border border-dashed border-neutral-4 bg-neutral-1 text-caption-medium text-neutral-2 transition-colors hover:bg-neutral-1-hover [&>svg]:size-space-20', FOCUS)}>
      <Plus aria-hidden="true" />사진 추가{max < Infinity && <span className="text-caption-regular text-neutral-3">{images.length} / {max}</span>}
    </button>
  );
  return (
    <>
      <ul ref={box} {...sort.bind} data-kion="image-grid" data-sort-group="images" aria-label={label} className={cn('grid min-w-0 grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-space-16 max-md:grid-cols-3 max-md:gap-space-12', className)}>
        {images.map((im, i) => (
          <li key={im.id} data-sort-id={im.id} className={cn('relative aspect-square min-w-0', onReorder && 'cursor-grab select-none [-webkit-touch-callout:none]')}>
            <img src={im.src} alt={im.name} draggable={false} className={cn('size-full rounded-8 border object-cover', i === 0 && mainLabel ? 'border-brand-1 shadow-[0_0_0_1px_var(--border-color-brand-1)]' : 'border-neutral-1')} />
            {i === 0 && mainLabel && <span className="pointer-events-none absolute start-space-6 top-space-6 rounded-4 bg-brand-1 px-space-6 py-space-2 text-caption-bold text-inverse-1">{mainLabel}</span>}
            {(onReorder || onRemove) && (
              <span className="absolute end-space-6 top-space-6 flex">
                <Menu align="end" trigger={<IconButton label={`${im.name} 옮기기와 더보기`} size="xs"><EllipsisVertical /></IconButton>}>
                  {onReorder && <>
                    {mainLabel && <MenuItem icon={<Star />} disabled={i === 0} onClick={() => move(im, 0)}>{mainLabel}로 정하기</MenuItem>}
                    <MenuItem icon={<ArrowLeft />} disabled={i === 0} onClick={() => move(im, i - 1)}>앞으로</MenuItem>
                    <MenuItem icon={<ArrowRight />} disabled={i === images.length - 1} onClick={() => move(im, i + 1)}>뒤로</MenuItem>
                  </>}
                  {onReorder && onRemove && <MenuDivider />}
                  {onRemove && <MenuItem icon={<Trash2 />} danger onClick={() => onRemove(im)}>빼기</MenuItem>}
                </Menu>
              </span>
            )}
          </li>
        ))}
        {onAdd && images.length < max && <li className="aspect-square min-w-0"><FileButton accept="image/*" onFiles={(files) => onAdd(files.slice(0, max - images.length))} render={add} /></li>}
      </ul>
      {sort.status}
    </>
  );
}
