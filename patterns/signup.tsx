'use client';
// 회원 가입 — 로그인 · 시작
// 언제: 처음 온 사람이 계정을 만든다
// 짜임: CenterPage → Form → 약관 CheckboxGroup(모두 고르기)
// 바꿀 것: 비밀번호 조건, 약관과 그 주소, 가입을 보내는 일(done 앞)
// 틀: 혼자 쓴다
import { useRef, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Button, CenterPage, Checkbox, CheckboxGroup, Form, IconButton, LinkButton, TextField, toast } from 'kion-ds';

const TERMS = [{ value: 'use', label: '이용 약관 (필수)' }, { value: 'privacy', label: '개인정보 처리 방침 (필수)' }, { value: 'news', label: '소식 받기 (선택)' }];

/** 회원 가입 — 누르면 틀린 칸마다 까닭을 보이고 첫 틀린 칸으로 간다 */
export function Signup() {
  const form = useRef<HTMLFormElement>(null);
  const [value, setValue] = useState({ name: '', email: '', password: '' });
  const [agree, setAgree] = useState<string[]>([]);
  const [show, setShow] = useState(false);
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);
  const set = (key: keyof typeof value) => (e: { target: { value: string } }) => setValue((v) => ({ ...v, [key]: e.target.value }));
  const error = {
    name: value.name.trim() ? undefined : '이름이 비어 있습니다. 부를 이름을 적어 주세요.',
    email: /^\S+@\S+\.\S+$/.test(value.email) ? undefined : '이메일 모양이 아닙니다. name@company.com처럼 적어 주세요.',
    password: value.password.length >= 8 && /\d/.test(value.password) ? undefined : '너무 짧거나 숫자가 없습니다. 숫자를 넣어 8자 이상 적어 주세요.',
    agree: agree.includes('use') && agree.includes('privacy') ? undefined : '필수 약관에 동의해야 가입할 수 있습니다.',
  };
  const tell = (key: keyof typeof error) => (tried ? error[key] : undefined);
  const submit = () => {
    setTried(true);
    if (Object.values(error).some(Boolean)) { requestAnimationFrame(() => form.current?.querySelector<HTMLElement>('[aria-invalid=true]')?.focus()); return; }
    setDone(true);
  };

  if (done) return (
    <CenterPage title="메일을 확인해 주세요" description={`${value.email}로 확인 메일을 보냈습니다. 메일의 버튼을 누르면 가입이 끝납니다.`} footer={<>메일이 안 왔나요? <LinkButton onClick={() => toast('다시 보냈습니다')}>다시 보내기</LinkButton></>}>
      <Button variant="secondary" size="xl" className="w-full" onClick={() => setDone(false)}>이메일 고치기</Button>
    </CenterPage>
  );
  return (
    <CenterPage title="가입하기" description="1분이면 끝납니다." footer={<>이미 계정이 있나요? <LinkButton render={<a href="#login" />}>로그인</LinkButton></>}>
      <Form ref={form} onSubmit={(e) => { e.preventDefault(); submit(); }} footer={<Button type="submit" size="xl" className="w-full">가입하기</Button>}>
        <TextField label="이름" size="xl" autoComplete="name" value={value.name} onChange={set('name')} error={tell('name')} />
        <TextField label="이메일" size="xl" type="email" autoComplete="email" placeholder="name@company.com" value={value.email} onChange={set('email')} error={tell('email')} />
        <TextField label="비밀번호" size="xl" type={show ? 'text' : 'password'} autoComplete="new-password" help="숫자를 넣어 8자 이상" value={value.password} onChange={set('password')} error={tell('password')} trailing={<IconButton label={show ? '비밀번호 숨기기' : '비밀번호 보기'} variant="ghost" onClick={() => setShow(!show)}>{show ? <EyeOff /> : <Eye />}</IconButton>} />
        <CheckboxGroup label="약관" value={agree} onValueChange={setAgree} allValues={TERMS.map((t) => t.value)} error={tell('agree')}><Checkbox parent label="모두 동의" />{TERMS.map((t) => <Checkbox key={t.value} value={t.value} label={t.label} />)}</CheckboxGroup>
      </Form>
    </CenterPage>
  );
}
