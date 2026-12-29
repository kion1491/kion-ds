# Center Page

> 로그인 · 가입 · 초대 수락처럼 틀이 없는 화면.
> 가져오는 이름: `CenterPage`. 속성의 뜻과 기본값은 `dist/layout.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 로그인 · 가입 · 초대 수락 · 비밀번호 바꾸기 | `CenterPage` |
| 틀 안에서 읽고 적는 화면 | `Page width="post"`(`page.md`) |

## 쓰는 법

```tsx
<CenterPage brand="서비스 이름" title="로그인" description="회사 계정으로 들어갑니다."
  aside={<Hero title="팀의 일을 한곳에서" tone="gradient" description="업무 · 일정 · 파일을 한 화면에서 봅니다." />}
  footer={<>처음이신가요? <LinkButton render={<a href="/signup" />}>가입하기</LinkButton></>}>
  <Form onSubmit={login} footer={<Button type="submit" size="xl" className="w-full">로그인</Button>}>
    <TextField label="이메일" type="email" size="xl" error={error} />
    <TextField label="비밀번호" type="password" size="xl" />
  </Form>
</CenterPage>
```

## 규칙

- `AppShell` 없이 혼자 쓴다. 가운데 한 칸, 휴대폰에서는 화면을 채운다 — 스스로 바뀐다.
- 필드와 버튼은 `size="xl"`로 맞춘다. 끝내는 버튼 하나가 폭을 채운다.
- 처음 만나는 화면의 인상이 중요하면 `aside`에 `Hero`나 사진. 1024 미만에서는 보이지 않으니 꼭 읽어야 하는 것을 두지 않는다.
- 다른 로그인 방법은 `Divider label="또는"` 다음에 `Button variant="secondary"`로.

## 함께 지키는 화면 규칙

BTN-01 · FRM-02 · FRM-05 — `../ui-rules.md`
