'use client';
// 단계별 신청 — 만들기 · 입력
// 언제: 앞의 답에 따라 뒤가 달라지거나, 한 번에 다 보이면 부담스러운 신청
// 짜임: Page width="post" → Steps → 단계마다 Form(이전 · 다음) → 마지막에 DescriptionList로 확인
// 바꿀 것: STEPS와 단계마다의 필드, 신청을 보내는 일(send)
// 틀: AppShell 안에
import { useState } from 'react';
import { CircleCheck } from 'lucide-react';
import {
  AlertDialog, Button, DateRangeField, DescriptionItem, DescriptionList, EmptyState, Form, InlineBanner, Page, Radio, RadioGroup, Steps, TextArea,
  type DateRangeValue,
} from 'kion-ds';

const STEPS = ['무엇을', '언제', '확인'];
const KIND: Record<string, string> = { year: '연차', half: '반차', sick: '병가' };

/** 단계별 신청 — 이전으로 돌아가도 적은 것이 남는다 */
export function StepForm() {
  const [step, setStep] = useState(0);
  const [kind, setKind] = useState('year');
  const [reason, setReason] = useState('');
  const [days, setDays] = useState<DateRangeValue>({ start: null, end: null });
  const [error, setError] = useState<string>();
  const [asking, setAsking] = useState(false);
  const next = () => {
    if (step === 1 && !days.start) { setError('쉬는 날이 비어 있습니다. 시작하는 날을 골라 주세요.'); return; }
    if (step === STEPS.length - 1) { setStep(STEPS.length); return; }
    setStep(step + 1);
  };
  const restart = () => { setStep(0); setKind('year'); setReason(''); setDays({ start: null, end: null }); };
  const when = days.start ? (days.end && days.end !== days.start ? `${days.start} ~ ${days.end}` : days.start) : '—';
  const summary = <DescriptionList divided><DescriptionItem label="종류">{KIND[kind]}</DescriptionItem><DescriptionItem label="쉬는 날">{when}</DescriptionItem><DescriptionItem label="까닭">{reason || '없음'}</DescriptionItem><DescriptionItem label="결재">이도윤 팀장</DescriptionItem></DescriptionList>;

  return (
    <Page title="휴가 신청" width="post">
      <div className="flex flex-col gap-space-32">
        <Steps label="휴가 신청 단계" current={step} steps={STEPS.map((title) => ({ title }))} />
        {step === STEPS.length ? (
          <div className="flex flex-col gap-space-24">
            <EmptyState icon={<CircleCheck />} title="신청했습니다" actions={<Button variant="secondary" onClick={restart}>하나 더 신청하기</Button>}>이도윤 팀장이 결재하면 알려 드립니다.</EmptyState>
            {summary}
          </div>
        ) : (
          <Form
            onSubmit={(e) => { e.preventDefault(); next(); }}
            footer={<><Button variant="secondary" onClick={() => (step ? setStep(step - 1) : setAsking(true))}>{step ? '이전' : '그만두기'}</Button><Button type="submit">{step === STEPS.length - 1 ? '신청하기' : '다음'}</Button></>}
          >
            {step === 0 && <><RadioGroup label="종류" value={kind} onValueChange={setKind}><Radio value="year">연차 (12일 남음)</Radio><Radio value="half">반차 (0.5일씩)</Radio><Radio value="sick">병가</Radio></RadioGroup><TextArea label="까닭" optional value={reason} onChange={(e) => setReason(e.target.value)} maxLength={200} showCount /></>}
            {step === 1 && <><DateRangeField label="쉬는 날" min="2026-12-29" value={days} onValueChange={(v) => { setDays(v); setError(undefined); }} error={error} help="하루만 쉬면 같은 날을 두 번 누르세요" /><InlineBanner>1월 1일은 쉬는 날이라 휴가에서 빠집니다.</InlineBanner></>}
            {step === 2 && summary}
          </Form>
        )}
      </div>
      <AlertDialog open={asking} onOpenChange={setAsking} title="신청을 그만둘까요?" description="적은 것이 사라집니다." confirmLabel="그만두기" cancelLabel="계속 적기" danger onConfirm={restart} />
    </Page>
  );
}
