'use client';
// 로그인 — 로그인 · 시작
// 언제: 이미 계정이 있는 사람이 들어간다
// 짜임: CenterPage → Form, 옆면에 Hero
// 바꿀 것: 보내는 곳, 옆면의 글
// 틀: 혼자 쓴다
import { useState } from 'react';
import { Button, CenterPage, Checkbox, Divider, Form, Hero, LinkButton, TextField } from 'kion-ds';

/** 로그인 — 틀이 없는 가운데 한 칸. 1024부터 왼쪽에 색 면 */
export function Login() {
  const [error, setError] = useState<string>();
  return (
    <CenterPage
      title="로그인" description="회사 계정으로 들어갑니다." footer={<>처음이신가요? <LinkButton render={<a href="#signup" />}>가입하기</LinkButton></>}
      aside={<Hero tone="gradient" eyebrow="서비스 이름" title="팀의 일을 한곳에서" description="업무 · 일정 · 파일을 한 화면에서 봅니다." />}
    >
      <Form
        onSubmit={(e) => { e.preventDefault(); const bad = !new FormData(e.currentTarget).get('email'); setError(bad ? '이메일을 적어 주세요.' : undefined); if (bad) e.currentTarget.querySelector('input')?.focus(); }}
        footer={<Button type="submit" size="xl" className="w-full">로그인</Button>}
      >
        <TextField label="이메일" name="email" type="email" autoComplete="email" size="xl" placeholder="name@company.com" error={error} onChange={() => setError(undefined)} />
        <TextField label="비밀번호" name="password" type="password" autoComplete="current-password" size="xl" />
        <Checkbox label="로그인 유지" />
      </Form>
      <Divider label="또는" />
      <Button variant="secondary" size="xl" className="w-full">회사 계정으로 계속하기</Button>
    </CenterPage>
  );
}
