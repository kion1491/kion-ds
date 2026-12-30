'use client';
// 처음 시작하기 — 로그인 · 시작
// 언제: 가입한 바로 다음, 쓰기 전에 꼭 필요한 것 두세 가지만 묻는다
// 짜임: CenterPage → ProgressBar → 한 화면에 물음 하나 → 이전 · 다음, 건너뛰기
// 바꿀 것: 물음(ASKS)과 답, 끝나고 갈 주소
// 틀: 혼자 쓴다
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AvatarChip, Button, CenterPage, Form, LinkButton, ProgressBar, Radio, RadioGroup, TextField } from 'kion-ds';

const ASKS = [
  { title: '무엇을 하려고 오셨나요?', note: '고른 것에 맞춰 첫 화면을 꾸며 드립니다.' },
  { title: '팀 이름을 알려 주세요', note: '나중에 설정에서 바꿀 수 있습니다.' },
  { title: '함께 쓸 사람을 부르세요', note: '지금 부르지 않아도 됩니다.' },
];

/** 처음 시작하기 — 한 번에 하나만 묻고, 없어도 되는 것은 건너뛴다 */
export function Onboarding() {
  const [step, setStep] = useState(0);
  const [use, setUse] = useState('task');
  const [team, setTeam] = useState('');
  const [error, setError] = useState<string>();
  const [people, setPeople] = useState<string[]>([]);
  const [email, setEmail] = useState('');
  const add = () => { if (!/^\S+@\S+\.\S+$/.test(email)) { setError('이메일 모양이 아닙니다. name@company.com처럼 적어 주세요.'); return; } setPeople((all) => [...new Set([...all, email])]); setEmail(''); setError(undefined); };
  const next = () => {
    if (step === 1 && !team.trim()) { setError('팀 이름이 비어 있습니다. 회사나 모임의 이름을 적어 주세요.'); return; }
    setError(undefined); setStep(step + 1);
  };

  if (step === ASKS.length) return (
    <CenterPage title={`${team}, 준비가 끝났습니다`} description={people.length ? `${people.length}명에게 초대 메일을 보냈습니다.` : '사람은 언제든 설정에서 부를 수 있습니다.'}>
      <Button size="xl" className="w-full" render={<a href="#home" />}>시작하기<ArrowRight /></Button>
      <Button size="xl" variant="ghost" className="w-full" onClick={() => setStep(0)}>처음부터 다시</Button>
    </CenterPage>
  );
  return (
    <CenterPage
      brand={<div className="flex w-full flex-col gap-space-8"><span className="text-caption-medium text-neutral-3">{`${step + 1} / ${ASKS.length}`}</span><ProgressBar label="시작하기 진행" value={((step + 1) / ASKS.length) * 100} size="s" /></div>}
      title={ASKS[step].title} description={ASKS[step].note}
      footer={step === ASKS.length - 1 && !people.length ? <LinkButton variant="neutral" onClick={next}>건너뛰기</LinkButton> : undefined}
    >
      <Form
        onSubmit={(e) => { e.preventDefault(); next(); }}
        footer={<>{step > 0 && <Button variant="secondary" size="xl" className="flex-1" onClick={() => { setError(undefined); setStep(step - 1); }}>이전</Button>}<Button type="submit" size="xl" className="flex-1">{step === ASKS.length - 1 ? '끝내기' : '다음'}</Button></>}
      >
        {step === 0 && <RadioGroup label="쓰임" hideLabel value={use} onValueChange={setUse}><Radio value="task" size="l">팀의 업무를 나누고 챙기기</Radio><Radio value="plan" size="l">일정과 회의실 잡기</Radio><Radio value="doc" size="l">문서를 한곳에 모으기</Radio><Radio value="etc" size="l">아직 둘러보는 중</Radio></RadioGroup>}
        {step === 1 && <TextField label="팀 이름" size="xl" placeholder="한빛 디자인" value={team} onChange={(e) => { setTeam(e.target.value); setError(undefined); }} error={error} />}
        {step === 2 && (
          <>
            <div className="flex items-end gap-space-8"><TextField label="이메일" size="xl" type="email" placeholder="name@company.com" className="min-w-0 flex-1" value={email} onChange={(e) => { setEmail(e.target.value); setError(undefined); }} onKeyDown={(e) => { if (e.key === 'Enter' && !e.nativeEvent.isComposing && email) { e.preventDefault(); add(); } }} /><Button variant="secondary" size="xl" onClick={add}>더하기</Button></div>
            {error && <p role="alert" className="text-danger-1">{error}</p>}
            {people.length > 0 && <div className="flex flex-wrap gap-space-8">{people.map((p) => <AvatarChip key={p} name={p} onRemove={() => setPeople((all) => all.filter((x) => x !== p))} />)}</div>}
          </>
        )}
      </Form>
    </CenterPage>
  );
}
