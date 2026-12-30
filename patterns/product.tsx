'use client';
// 긴 양식 — 만들기 · 입력
// 언제: 한 화면보다 긴 것을 갈래로 나눠 적는다
// 짜임: Page → Form saveBar → Section들 + AnchorNav
// 바꿀 것: 필드와 갈래, 등록 · 임시 저장이 하는 일(save)
// 틀: AppShell 안에
import { useState } from 'react';
import {
  AnchorNav, Button, DateField, Dropdown, Form, FormRow, ImageGrid, NumberField, Page, Section, TextArea, TextField, toast, type GridImage,
} from 'kion-ds';

const shot = (n: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9"><rect width="9" height="9" fill="hsl(${n} 60% 88%)"/><circle cx="4.5" cy="4.5" r="2.5" fill="hsl(${n} 45% 62%)"/></svg>`)}`;

/** 긴 양식 — 옆의 목차, 사진 순서, 아래에 붙는 저장 줄 */
export function ProductForm() {
  const [photos, setPhotos] = useState<GridImage[]>([{ id: 'p1', src: shot(210), name: '앞모습' }, { id: 'p2', src: shot(140), name: '옆모습' }, { id: 'p3', src: shot(30), name: '상자' }]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState<number | null>(null);
  const [tried, setTried] = useState(false);
  const missing = [!name && '상품 이름', price === null && '가격'].filter(Boolean);
  const save = () => {
    setTried(true);
    if (missing.length) { (document.querySelector(`#${name ? 'price' : 'basic'} input:not([type=file])`) as HTMLElement | null)?.focus(); return; }
    toast('상품을 등록했습니다');
  };
  return (
    <Page title="상품 등록">
      <div className="flex gap-space-48">
        <div className="min-w-0 flex-1"><Form onSubmit={(e) => { e.preventDefault(); save(); }} saveBar={missing.length ? `빠진 곳: ${missing.join(' · ')}` : '모두 적었습니다'} footer={<><Button variant="secondary">임시 저장</Button><Button type="submit">등록</Button></>}>
          <section id="photo" className="scroll-mt-space-16"><Section title="사진" description="첫 사진이 대표로 보입니다"><ImageGrid label="상품 사진" images={photos} max={8} onReorder={setPhotos} onRemove={(p) => setPhotos((all) => all.filter((x) => x.id !== p.id))} onAdd={(files) => setPhotos((all) => [...all, ...files.map((f, i) => ({ id: `n${all.length + i}`, src: URL.createObjectURL(f), name: f.name }))])} /></Section></section>
          <section id="basic" className="scroll-mt-space-16"><Section title="기본 정보"><div className="flex flex-col gap-space-layout-group"><TextField label="상품 이름" value={name} onChange={(e) => setName(e.target.value)} error={tried && !name ? '상품 이름을 적어 주세요.' : undefined} /><Dropdown label="갈래" options={['옷', '가방', '신발', '소품', '문구'].map((v) => ({ value: v, label: v }))} /><TextArea label="설명" optional maxLength={500} showCount /></div></Section></section>
          <section id="price" className="scroll-mt-space-16"><Section title="가격"><FormRow><NumberField label="파는 값" hideButtons unit="원" step={100} min={0} value={price} onValueChange={setPrice} error={tried && price === null ? '파는 값을 적어 주세요.' : undefined} /><NumberField label="재고" defaultValue={10} min={0} unit="개" /></FormRow></Section></section>
          <section id="ship" className="scroll-mt-space-16"><Section title="배송"><FormRow><NumberField label="배송비" hideButtons unit="원" defaultValue={3000} min={0} /><DateField label="보내기 시작하는 날" optional /></FormRow></Section></section>
        </Form></div>
        <AnchorNav label="상품 등록 목차" className="sticky top-0 w-space-120 flex-none self-start max-lg:hidden" items={[{ id: 'photo', label: '사진', state: photos.length ? 'done' : undefined }, { id: 'basic', label: '기본 정보', state: name ? 'done' : tried ? 'error' : undefined }, { id: 'price', label: '가격', state: price !== null ? 'done' : tried ? 'error' : undefined }, { id: 'ship', label: '배송', state: 'done' }]} />
      </div>
    </Page>
  );
}
