'use client';
// 주문 상세 — 상세
// 언제: 어디까지 왔는지와 금액 · 받는 곳을 읽는다
// 짜임: Page width="post" → Steps → DescriptionList
// 바꿀 것: 단계, 이름과 값, 취소가 하는 일
// 틀: AppShell 안에
import { useState } from 'react';
import { AlertDialog, Button, DescriptionItem, DescriptionList, Page, Section, Steps, toast } from 'kion-ds';

/** 주문 상세 — 지금 단계, 이름과 값, 금액 */
export function OrderDetail() {
  const [asking, setAsking] = useState(false);
  return (
    <Page title="주문 20261227-0142" description="2026-12-27 (일)" width="post" actions={<Button variant="secondary" onClick={() => setAsking(true)}>주문 취소</Button>}>
      <Section title="배송"><Steps label="배송 진행" current={2} steps={[{ title: '주문', description: '12월 27일' }, { title: '준비', description: '12월 28일' }, { title: '배송', description: '오늘 도착' }, { title: '완료' }]} /></Section>
      <Section title="받는 곳">
        <DescriptionList><DescriptionItem label="받는 사람">김하늘</DescriptionItem><DescriptionItem label="주소">서울시 중구 세종대로 110</DescriptionItem><DescriptionItem label="요청 사항">없음</DescriptionItem></DescriptionList>
      </Section>
      <Section title="결제">
        <DescriptionList align="between"><DescriptionItem label="상품 금액">48,000원</DescriptionItem><DescriptionItem label="배송비">3,000원</DescriptionItem><DescriptionItem label="할인" tone="danger">-5,000원</DescriptionItem><DescriptionItem label="결제 금액" strong>46,000원</DescriptionItem></DescriptionList>
      </Section>
      <AlertDialog open={asking} onOpenChange={setAsking} title="주문을 취소할까요?" description="결제한 금액은 3일 안에 돌려드립니다." confirmLabel="주문 취소" cancelLabel="그대로 두기" danger onConfirm={() => toast('주문을 취소했습니다')} />
    </Page>
  );
}
