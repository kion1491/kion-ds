# 시작하기 — AI가 따라 하는 설치와 연결

> 이 문서는 "Kion DS를 이 폴더에서 쓸 수 있게 준비해 줘"라는 부탁을 받은 AI 도구(Claude Code · Codex 등)가 읽고 그대로 따르는 순서다.
> 사람이 직접 하려면 `README.md`의 "쓰기"를 본다. 같은 문서를 언제 다시 따라도 된다 — 이미 된 단계는 확인만 하고 넘어간다.

쓰는 사람이 개발을 모를 수 있다. 쉬운 말로 한 번에 한 단계씩 진행하고, 사람이 해야 하는 일은 무엇을 누르는지까지 알려 준다.

## 0. 먼저 확인한다 (아직 아무것도 바꾸지 않는다)

- 네가 이 폴더의 파일을 읽고 명령을 실행할 수 있는지 확인한다.
  - **할 수 없으면**(웹 · 모바일 채팅 등) 설치하는 척하지 않는다. 이렇게만 안내하고 끝낸다: ① 폴더에서 명령을 실행할 수 있는 AI 도구를 연다(Claude Code · Codex 등) ② 새 폴더를 하나 만들어 그 도구로 연다 ③ 같은 부탁을 다시 한다.
- `node -v`로 Node.js를 확인한다. 없거나 20보다 낮으면 nodejs.org의 LTS 설치 파일을 안내하고, 설치를 마칠 때까지 기다린다. 관리자 비밀번호가 필요한 일은 네가 하지 않는다.
- 시작하기 전에 한 줄 알린다: "명령을 실행해도 되는지 묻는 창이 뜨면 내용을 보고 허용을 눌러 주세요."

## 1. 이 폴더가 무엇인지 본다 (묻지 않고 직접 본다)

`package.json`과 소스 폴더를 보고 아래 가운데 하나로 정한다.

| 폴더 | 다음 |
|---|---|
| `package.json`의 dependencies에 `kion-ds`가 이미 있다 | 3번으로 — 새 판으로 올리고 연결을 다시 확인한다 |
| React 프로젝트다(Next.js · Vite 등) | 2번의 조건을 확인하고 3번으로 |
| React가 아닌 프로젝트다(Vue · Svelte · 서버 템플릿 등) | 멈춘다. "Kion DS는 React 19 · Tailwind 4 프로젝트에서만 쓸 수 있습니다"라고 알린다 |
| 비어 있다 | 1-1로 |
| 홈 폴더 · 바탕화면 · 다운로드처럼 다른 파일이 섞인 곳이다 | 여기에 설치하지 않는다. 새 폴더를 만들어 그 안에서 하자고 제안한다 |

모노레포에서 어느 앱에 넣을지 애매하면 그때만 묻는다.

### 1-1. 빈 폴더일 때만 — 한 번 묻는다

아래를 그대로 보여 주고 답을 받는다.

> 빈 폴더라서 무엇으로 시작할지 여쭙니다. 번호로 답해 주세요. 잘 모르겠으면 1로 하겠습니다.
> 1. 화면을 만들어 보고 싶다 — 시안 · 연습 · 사내 도구 (Vite + React)
> 2. 주소마다 화면이 있고 검색에 걸려야 하는 서비스다 (Next.js)
>
> 그리고 처음 만들어 볼 화면을 한 줄로 알려 주세요. 예: 받은 업무 목록

- 1 → `npm create vite@latest . -- --template react-ts` 뒤 `npm install`
- 2 → `npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --import-alias "@/*"`
- 틀을 만드는 명령이 물으면 기본값으로 답한다. 받은 "첫 화면"은 6번에서 쓴다.

## 2. 조건을 확인한다

| 필요한 것 | 확인 | 모자라면 |
|---|---|---|
| React 19 이상 | `package.json`의 `react` | 멈추고 알린다. 판을 올리는 것은 화면 전체에 닿는 일이라 사람이 정한다 |
| Tailwind CSS 4.1 이상 | `package.json`의 `tailwindcss` | 없으면 3번에서 함께 설치한다. 3 이하가 있으면 멈추고 알린다 — 옮기는 일은 사람이 정한다 |

조건이 모자라 멈출 때는 무엇이 모자란지와, 올리려면 어떤 일이 따르는지를 한두 문장으로 알린다. 몰래 올리지 않는다.

## 3. 설치한다

- 패키지 관리자는 lockfile을 보고 그대로 쓴다(`pnpm-lock.yaml` → pnpm, `yarn.lock` → yarn, 그 밖 → npm). 섞지 않는다.
- `npm i kion-ds@latest lucide-react`
- Tailwind 4가 없으면 함께 설치한다.
  - Vite: `npm i tailwindcss @tailwindcss/vite` 뒤 `vite.config`의 `plugins`에 `tailwindcss()`를 더한다(`import tailwindcss from '@tailwindcss/vite'`).
  - Next.js: `npm i tailwindcss @tailwindcss/postcss` 뒤 `postcss.config.mjs`에 `plugins: { '@tailwindcss/postcss': {} }`.
- 설치가 막히면 오류를 그대로 보여 준다. 레지스트리 주소 · 인증 토큰 · 인증서 설정을 짐작해 바꾸지 않는다.

## 4. 연결한다

**전역 CSS** — 앱이 불러오는 전역 CSS 파일 맨 위에 이 두 줄이 이 순서로 있게 한다. `@import "tailwindcss";`가 이미 있으면 바로 다음 줄에 둘째 줄만 더한다.

```css
@import "tailwindcss";
@import "kion-ds/theme.css";
```

- 이 연결은 Tailwind의 기본 색 · 간격 · 글자 크기를 끈다. **이미 화면이 있는 프로젝트**에서 `p-4` · `text-sm` · `bg-gray-100` 같은 기본 클래스를 쓰고 있으면 그 화면의 모양이 사라진다. 그런 클래스가 있는지 먼저 찾아보고, 있으면 연결하기 전에 몇 군데인지 알리고 어떻게 할지 묻는다.
- 틀을 만든 명령이 넣어 둔 예시 CSS(`App.css` · `index.css`의 예시 스타일)는 지운다.
- 글꼴을 바꾸려면 그 아래에 `@theme { --font-sans: "글꼴 이름", sans-serif; }`.

**앱의 가장 바깥** — 밝은 · 어두운 화면과 토스트를 한 번 둔다.

```tsx
// Next.js — app/layout.tsx
import { ThemeScript, Toaster } from 'kion-ds';

<html lang="ko" suppressHydrationWarning>
  <head><ThemeScript defaultTheme="system" /></head>
  <body>{children}<Toaster /></body>
</html>
```

```html
<!-- Vite — index.html의 <head> 안. main.tsx의 가장 바깥에는 <Toaster />를 둔다 -->
<script>try{document.documentElement.dataset.theme=localStorage.getItem('theme')||'system'}catch(e){document.documentElement.dataset.theme='system'}</script>
```

- `index.html`의 `<html>`에는 `lang="ko"`를 적는다.
- 어두운 화면을 쓰지 않을 프로젝트면 위 스크립트 대신 `<html data-theme="light">`만 적는다.

## 5. AI 지침을 잇는다

프로젝트 루트의 `CLAUDE.md`와 `AGENTS.md` 두 파일에 아래 블록을 넣는다. 파일이 없으면 만든다. 블록이 이미 있으면(`<!-- kion-ds:start -->` ~ `<!-- kion-ds:end -->`) 그 사이만 바꾼다. 블록 밖의 글은 건드리지 않는다.

```md
<!-- kion-ds:start -->
## 디자인시스템 — Kion DS

- UI를 만들거나 고칠 때는 먼저 `node_modules/kion-ds/CLAUDE.md`를 읽는다. 거기 적힌 문서 경로는 `node_modules/kion-ds/` 기준이다.
- 보여 주기 전에 `npm run ds:check`를 돌려 막힘을 0으로 만든다.
- `node_modules/kion-ds/` 안의 파일은 고치지 않는다.
<!-- kion-ds:end -->
```

`package.json`의 `scripts`에 검사 명령을 넣는다. 전역 CSS와 화면 폴더는 이 프로젝트의 자리로 적는다.

```json
"ds:check": "kion-check src --css src/index.css"
```

(Next.js면 `kion-check app --css app/globals.css`처럼.)

## 6. 확인한다

1. 임시 화면을 하나 만든다 — 디자인시스템 버튼 하나와 토큰 클래스를 붙인 상자 하나.

   ```tsx
   import { Button } from 'kion-ds';
   export default function Check() {
     return <div className="flex items-center gap-space-16 p-space-24"><Button>저장</Button><div className="size-space-48 rounded-8 bg-brand-1" /></div>;
   }
   ```

2. 빌드나 개발 서버가 오류 없이 도는지 본다. 화면을 볼 수 있으면 직접 열어, 버튼이 파랗게 채워져 있고 상자에 색과 크기가 나오는지 본다. 볼 수 없으면 사람에게 열어 보라고 하고 무엇이 보이는지 묻는다.
3. `npm run ds:check`가 "통과"를 내는지 본다.
4. 임시 화면을 지운다. 1-1에서 첫 화면을 받았으면 `node_modules/kion-ds/CLAUDE.md`를 읽고 그 순서대로 첫 화면을 만든다.
5. git이 없는 폴더면 나중에 되돌릴 수 있게 `git init`을 권한다(싫다고 하면 하지 않는다).

## 7. 끝나면 알린다 (개발자가 아니어도 알아듣게)

- 바꾼 파일, 고른 방식과 까닭, 확인한 것, 막힌 것.
- 마지막에 아래를 그대로 전한다.
  1. 이 대화를 닫고 같은 폴더에서 새로 열어 주세요. 새 대화부터 AI가 디자인시스템 지침을 읽습니다.
  2. 다음부터는 "○○ 화면 만들어 줘"처럼 말하면 됩니다.
  3. 컴포넌트와 규칙은 https://kion1491.github.io/kion-ds/ 에서 볼 수 있습니다.
  4. 같은 부탁을 다시 하면 새 판으로 올리고 연결을 다시 확인합니다.

## 지키는 것

- 커밋 · 푸시는 사람이 말할 때만 한다.
- `node_modules` 안의 파일을 고치지 않는다. 시스템 설정 · 보안 설정을 바꾸지 않는다.
- 이미 있는 화면의 코드를 디자인시스템으로 바꿔 쓰지 않는다. 연결까지만 한다 — 바꾸는 것은 사람이 따로 부탁할 때.
- 이 문서에 없는 일은 지어내지 않고 묻는다.
