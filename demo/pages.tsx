import type { ReactNode } from 'react';
import { Breadcrumb, Button, Card, CardGrid, Hero, InlineBanner, LinkButton, Page, Section } from 'kion-ds';
import { Mark } from './logo';
import { Code, Md, doc } from './md';
import { PARTS, to } from './routes';

const SITE = 'https://kion1491.github.io/kion-ds/';
const PROMPT = `Kion DS(npm 패키지 kion-ds)를 이 폴더에서 쓸 수 있게 준비해 줘.

1. 먼저 ${SITE}docs/start.md 를 읽어 줘.
2. 그 문서에 적힌 순서를 처음부터 끝까지 그대로 따라 줘. 문서에 없는 것은 지어내지 말고 나에게 물어봐 줘.
3. 주소를 열 수 없으면 설치하는 척하지 말고 그렇다고 알려 줘.`;
const BUILD = `받은 업무 목록 화면을 만들어 줘.

1. 먼저 node_modules/kion-ds/CLAUDE.md 를 읽고, 거기서 가리키는 문서를 따라 줘.
2. 끝나면 검사(kion-check) 결과, 디자인시스템에 없어서 직접 짠 부분, 지침에 없어 스스로 정한 것, 직접 본 화면과 못 본 화면을 알려 줘.`;
const MANUAL = `npm i kion-ds lucide-react`;
const CSS = `/* 전역 CSS — 이 순서대로 */
@import "tailwindcss";
@import "kion-ds/theme.css";`;

const Gap = ({ children }: { children: ReactNode }) => <div className="mt-space-layout-section min-w-0">{children}</div>;
const Steps = ({ children }: { children: ReactNode }) => <ol className="flex list-decimal flex-col gap-space-8 ps-space-20">{children}</ol>;
const Source = ({ file }: { file: string }) => <>AI가 읽는 지침 <code className="font-mono text-caption-regular">{file}</code>을 그대로 보여 준다.</>;
const Go = ({ path, title, children }: { path: string; title: string; children: ReactNode }) => <Card title={title} size="s" href={to(path)}><p className="text-neutral-2">{children}</p></Card>;

export function Start() {
  return (
    <Page title="시작하기" description="Kion DS를 프로젝트에 바로 가져다 쓰는 법. AI 도구에 프롬프트 하나를 붙여 넣으면 설치부터 확인까지 끝난다.">
      <Hero title="한 벌로 맞는 화면" description={`React 19 · Tailwind 4 디자인시스템. 컴포넌트 ${PARTS.length}가지와 AI가 읽는 지침이 함께 들어 있다.`} media={<Mark className="hero-mark mx-auto block max-w-full" />} actions={<><Button render={<a href={to('components')} />}>컴포넌트 보기</Button><Button variant="secondary" render={<a href={to('patterns')} />}>화면 예 보기</Button></>} />
      <Section title="AI에게 맡기기 — 프롬프트 하나로 시작" description="개발을 몰라도 된다. 폴더를 열고 붙여 넣는다.">
        <div className="flex min-w-0 flex-col gap-space-16">
          <InlineBanner tone="warning">웹 · 모바일 채팅처럼 파일을 만들 수 없는 AI에서는 설치되지 않습니다. 폴더에서 명령을 실행할 수 있는 도구(Claude Code · Codex 등)에 붙여 넣으세요.</InlineBanner>
          <Steps>
            <li>Kion DS를 쓸 폴더를 AI 도구로 연다. 새로 시작하면 빈 폴더를 하나 만들어 연다.</li>
            <li>아래 프롬프트를 그대로 붙여 넣는다.</li>
            <li>AI가 묻는 것에 답한다. 명령을 실행해도 되는지 묻는 창이 뜨면 내용을 보고 허용한다.</li>
          </Steps>
          <Code label="프롬프트 복사">{PROMPT}</Code>
          <p className="text-neutral-2">프롬프트에는 순서가 적혀 있지 않다. AI는 주소의 <code className="font-mono text-caption-regular">docs/start.md</code>를 읽고 그 순서를 따른다 — 폴더가 무엇인지 보고, 조건(React 19 · Tailwind 4)을 확인하고, 설치하고, 전역 CSS와 AI 지침을 잇고, 임시 화면으로 확인한 뒤 알려 준다. <LinkButton render={<a href={to('guide/install')} />}>설치 지침 원본 보기</LinkButton></p>
        </div>
      </Section>
      <Section title="설치한 다음 — 화면 만들기" description="같은 폴더에서 대화를 새로 열고 만들 화면을 말한다.">
        <div className="flex min-w-0 flex-col gap-space-16">
          <Code label="프롬프트 복사">{BUILD}</Code>
          <p className="text-neutral-2">설치가 끝나면 프로젝트의 <code className="font-mono text-caption-regular">CLAUDE.md</code> · <code className="font-mono text-caption-regular">AGENTS.md</code>에 지침이 이어져 있어 "○○ 화면 만들어 줘"만 말해도 된다. 위 프롬프트는 보고까지 한 번에 받고 싶을 때 쓴다.</p>
        </div>
      </Section>
      <Section title="직접 설치하려면" description="React 19 · Tailwind 4 프로젝트에서 쓴다.">
        <div className="flex min-w-0 flex-col gap-space-16">
          <Code>{MANUAL}</Code>
          <Code>{CSS}</Code>
          <p className="text-neutral-2">밝은 · 어두운 화면과 토스트를 잇는 법, AI 지침을 잇는 법은 <LinkButton render={<a href={to('guide/install')} />}>설치 지침 원본</LinkButton>의 4 · 5번에 있다.</p>
        </div>
      </Section>
      <Section title="둘러보기">
        <CardGrid columns={4}>
          <Go path="foundations" title="파운데이션">색 · 글자 · 모양 · 배치 · 아이콘과 토큰 하나하나</Go>
          <Go path="components" title="컴포넌트">플레이그라운드, 예시, 속성 표, 규칙</Go>
          <Go path="patterns" title="패턴">목록 · 대시보드 · 로그인 · 요금제 · 칸반 · 대화 같은 화면과 흐름</Go>
          <Go path="rules" title="규칙">철칙, 화면 규칙, 검사기</Go>
        </CardGrid>
      </Section>
    </Page>
  );
}

const STRUCTURE = `
이 사이트의 글은 따로 쓴 것이 아니다. 저장소의 지침 파일을 그대로 읽어 보여 준다 — AI가 읽는 것과 사람이 보는 것이 같다. 패키지를 설치하면 같은 파일이 \`node_modules/kion-ds/\`에 함께 들어온다.

| 파일 | 담긴 것 | 이 사이트에서 |
|---|---|---|
| \`CLAUDE.md\` | AI가 가장 먼저 읽는다 — 무엇을 할 때 어디를 읽나, 순서, 철칙, 보고에 적는 것 | 규칙 › 철칙 |
| \`docs/start.md\` | 프로젝트에 처음 설치하고 잇는 순서 | 가이드 › 설치 지침 원본 |
| \`docs/layout.md\` | 화면 틀, 여백, 폭에 따른 변화 | 파운데이션 › 배치 |
| \`docs/color.md\` | 색을 고르는 순서, 어두운 화면 | 파운데이션 › 색 |
| \`docs/typography.md\` | 글자 스타일을 고르는 법 | 파운데이션 › 글자 |
| \`docs/shape.md\` | 컨트롤 크기, 둥글기, 선, 그림자, 움직임 | 파운데이션 › 모양 · 크기 |
| \`docs/icons.md\` | 아이콘 기본값과 이름표 | 파운데이션 › 아이콘 |
| \`docs/tokens.md\` | 토큰 이름 전체 — \`tokens/\`에서 만들어진다 | 파운데이션 › 토큰 표 |
| \`docs/components.md\` | 무엇을 쓰나(고르는 표)와 파일 색인 | 컴포넌트 › 전체 보기 |
| \`docs/components/<이름>.md\` | 컴포넌트마다 — 언제 쓰나 · 쓰는 법 · 규칙 | 컴포넌트 › 각 화면 |
| \`docs/patterns.md\` | 자주 만드는 화면의 짜임과 흐름 | 패턴 › 패턴 길잡이 |
| \`docs/ui-rules.md\` | ID가 붙은 화면 규칙 | 규칙 › 화면 규칙 |
| \`docs/check.md\` | 검사기가 잡는 것과 결과를 다루는 법 | 규칙 › 검사기 |
| \`demo/screens.tsx\` · \`demo/screens-more.tsx\` | 완성된 화면 예 11개 | 패턴 › 각 화면 |
| \`dist/*.d.ts\` | 속성의 뜻과 기본값 | — |

## AI는 이렇게 읽는다

1. 프로젝트의 \`CLAUDE.md\` · \`AGENTS.md\`에 이어 둔 블록을 보고 \`node_modules/kion-ds/CLAUDE.md\`를 연다.
2. 하려는 일에 맞는 문서를 표에서 찾아 그것만 읽는다. 전부 읽지 않는다.
3. 컴포넌트를 쓰기 전에 \`docs/components/<이름>.md\`를 읽는다.
4. 만든 뒤 \`kion-check\`를 돌리고, 정해진 항목으로 보고한다.
`;

export function Structure() {
  return <Page title="AI 지침의 짜임" description="어떤 파일에 무엇이 있고, AI가 어떤 순서로 읽는지."><Md source={STRUCTURE} /></Page>;
}

/** 지침 한 편을 그대로 보이는 화면 */
export function DocPage({ title, file, children, crumb }: { title: string; file: string; children?: ReactNode; crumb?: { label: string; path: string } }) {
  return (
    <Page title={title} description={<Source file={file} />} breadcrumb={crumb && <Breadcrumb label="문서 경로" items={[{ label: crumb.label, href: to(crumb.path) }]} />}>
      <Md source={doc(file)} />
      {children}
    </Page>
  );
}

export function PatternsIndex() {
  return (
    <Page title="패턴" description="컴포넌트를 엮어 만든 화면과 흐름. 새 화면은 가장 가까운 예를 따라 짠다.">
      <Section title="예시 화면" description="실제로 움직이는 화면이다. 코드는 demo/screens.tsx와 screens-more.tsx에 있고 패키지에 함께 실린다.">
        <CardGrid columns={4}>
          <Go path="patterns/tasks" title="목록 · 표">거르기, 표, 선택 막대, 쪽 번호, 옆에서 여는 상세</Go>
          <Go path="patterns/dashboard" title="대시보드">섹션과 카드 격자, 차트와 숫자</Go>
          <Go path="patterns/settings" title="설정 · 폼">필드를 쌓은 폼과, 따로 떼어 둔 없애는 일</Go>
          <Go path="patterns/schedule" title="일정">화면을 채우는 달력</Go>
          <Go path="patterns/login" title="로그인">가운데 한 칸과, 넓은 화면의 색 면</Go>
          <Go path="patterns/pricing" title="요금제">첫머리와, 하나를 권하는 카드</Go>
          <Go path="patterns/board" title="칸반 보드">단계마다 끌어 옮기는 카드</Go>
          <Go path="patterns/chat" title="대화">아래에 붙은 입력창과 말풍선</Go>
          <Go path="patterns/order" title="주문 상세">지금 단계, 이름과 값, 금액</Go>
          <Go path="patterns/rooms" title="회의실 예약">큰 숫자와 시간표, 빈 칸을 눌러 여는 창</Go>
          <Go path="patterns/product" title="긴 양식">옆의 목차, 사진 순서, 아래에 붙는 저장 줄</Go>
        </CardGrid>
      </Section>
      <Gap><Md source={doc('docs/patterns.md')} /></Gap>
    </Page>
  );
}

export function RulesIndex() {
  return (
    <Page title="규칙" description="AI와 사람이 함께 지키는 것. 세 겹이다 — 늘 지키는 철칙, 판단이 필요한 화면 규칙, 기계가 잡는 검사.">
      <CardGrid>
        <Go path="rules" title="철칙">AI가 가장 먼저 읽는 CLAUDE.md — 순서, 하지 않는 것, 보고에 적는 것</Go>
        <Go path="rules/ui" title="화면 규칙">버튼 · 폼 · 결과 · 없애는 일 · 창 · 폭 · 날짜와 숫자 · 접근성. ID가 붙어 있다</Go>
        <Go path="rules/check" title="검사기">kion-check가 막는 것과 결과를 다루는 법</Go>
      </CardGrid>
      <Gap><p className="mb-space-16 text-neutral-3"><Source file="CLAUDE.md" /></p><Md source={doc('CLAUDE.md')} /></Gap>
    </Page>
  );
}
