'use client';
// 완료 — 결과 · 상태
// 언제: 결제 · 신청 · 가입처럼 큰일이 끝났음을 알리고 다음에 갈 곳을 준다
// 짜임: CenterPage → 큰 아이콘 → DescriptionList → 버튼 둘 → 다음에 일어날 일
// 바꿀 것: 제목과 요약, 버튼이 갈 주소
// 틀: 혼자 쓴다
import { CircleCheck } from 'lucide-react';
import { Button, CenterPage, DescriptionItem, DescriptionList, LinkButton } from 'kion-ds';

/** 끝난 화면 — 무엇이 끝났는지, 요약, 다음에 일어날 일 */
export function Complete() {
  return (
    <CenterPage
      brand={<CircleCheck className="size-space-48 text-success-1" />} title="결제했습니다" description="영수증을 haneul@company.com으로 보냈습니다."
      footer={<>궁금한 것이 있나요? <LinkButton render={<a href="#help" />}>문의하기</LinkButton></>}
    >
      <DescriptionList align="between" divided><DescriptionItem label="주문 번호">20261229-0142</DescriptionItem><DescriptionItem label="도착하는 날">2026-12-31 (목)</DescriptionItem><DescriptionItem label="낸 돈" strong>51,000원</DescriptionItem></DescriptionList>
      <div className="flex flex-col gap-space-12"><Button size="xl" className="w-full" render={<a href="#order" />}>주문 보기</Button><Button size="xl" variant="secondary" className="w-full" render={<a href="#home" />}>계속 둘러보기</Button></div>
    </CenterPage>
  );
}
