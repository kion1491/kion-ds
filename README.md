# Kion DS

Tailwind 4 · Base UI · Lucide로 만든 React 디자인시스템. 밝은 · 어두운 화면과 휴대폰부터 데스크톱까지 지원한다.

**[문서 사이트 보기](https://kion1491.github.io/kion-ds/)** — 시작하기 · 파운데이션 · 컴포넌트 · 패턴 · 규칙. main이 바뀌면 저절로 새로 올라간다.

## 시작하기

React 19 · Tailwind 4 프로젝트에서 쓴다. **AI 도구에 맡기는 것이 가장 빠르다.** 쓸 폴더를 Claude Code · Codex 같은 도구로 열고 아래를 그대로 붙여 넣는다.

```text
Kion DS(npm 패키지 kion-ds)를 이 폴더에서 쓸 수 있게 준비해 줘.

1. 먼저 https://kion1491.github.io/kion-ds/docs/start.md 를 읽어 줘.
2. 그 문서에 적힌 순서를 처음부터 끝까지 그대로 따라 줘. 문서에 없는 것은 지어내지 말고 나에게 물어봐 줘.
3. 주소를 열 수 없으면 설치하는 척하지 말고 그렇다고 알려 줘.
```

설치 뒤에는 "○○ 화면 만들어 줘"라고 말하면 된다. AI가 따르는 순서의 원본은 [`docs/start.md`](docs/start.md)다.

### 직접 하려면

```bash
npm i kion-ds lucide-react
```

```css
/* 전역 CSS — 이 순서대로 */
@import "tailwindcss";
@import "kion-ds/theme.css";
/* 글꼴을 바꾸려면 */
@theme { --font-sans: "글꼴 이름", sans-serif; }
```

앱의 가장 바깥에 한 번 둔다:

```tsx
// Next.js는 app/layout.tsx. Vite는 docs/start.md의 4번을 본다
<html lang="ko" suppressHydrationWarning>
  <head><ThemeScript defaultTheme="system" /></head>   {/* 밝은 · 어두운 화면. 없으면 늘 밝다 */}
  <body>{children}<Toaster /></body>
</html>
```

프로젝트의 `CLAUDE.md`와 `AGENTS.md`에 한 줄 더한다:

```md
UI를 만들거나 고칠 때는 먼저 `node_modules/kion-ds/CLAUDE.md`를 읽는다. 문서 경로는 그 폴더 기준이다.
```

검사: `npx kion-check src --css src/app.css` (`--json`이면 위반 수를 셀 수 있다)

아직 나오지 않은 수정을 먼저 쓰려면 깃허브에서 바로 설치한다: `npm i github:kion1491/kion-ds lucide-react`

## 고치기

```bash
npm install
npm run demo        # 데모 화면
npm run brand 285   # 브랜드 색을 색상 각도로 바꾼다 → npm run build
npm run build       # tokens/ → theme.css · docs/tokens.md, src/ → dist/
npm run check       # 데모 화면 검사 + 두 모드의 색 대비
```

브라우저 테스트는 도구를 한 번 받아 두고 돌린다:

```bash
npm i --no-save playwright axe-core && npx playwright install chromium && npm run link
npm run demo:build && npm test
```

## 새 버전 내기

1. `CHANGELOG.md`에 바뀐 것을 적고 커밋한다
2. `npm version patch`(고쳐도 되는 수정) 또는 `npm version minor`(쓰던 코드를 고쳐야 하는 변경)
3. main에 올린다 — `package.json`의 버전이 npm에 아직 없으면 깃허브가 검사하고 npm에 올린다. 이미 있는 버전이면 아무 일도 없다

첫 버전만 직접 올린다: `npm login` → `npm publish`. 그다음 npmjs.com의 kion-ds → Settings → Trusted Publisher에 GitHub Actions · `kion1491` · `kion-ds` · `publish.yml`을 등록한다.

| 자리 | 내용 |
|---|---|
| `tokens/` | 토큰 원본. `color-role.json` 밝은 화면 · `color-dark.json` 어두운 화면 · `responsive.json` 폭과 터치 · `icons.json` 아이콘 이름표 |
| `src/` | 컴포넌트 |
| `CLAUDE.md` | AI가 가장 먼저 읽는 길 안내와 철칙 |
| `docs/` | 주제마다 한 파일 — 시작하기(`start`) · 배치 · 색 · 글자 · 모양 · 아이콘 · 토큰 · 패턴 · 화면 규칙 · 검사기 |
| `docs/components/` | 컴포넌트마다 한 파일 — 언제 쓰나 · 쓰는 법 · 규칙 |
| `demo/logo.tsx` · `demo/favicon.*` | Kion 공식 로고와 탭 아이콘. 문서 사이트에서만 쓰고 패키지에는 싣지 않는다 |
| `demo/` | 문서 사이트. 지침 파일을 그대로 읽어 보여 준다 |
| `patterns/` | 가져다 쓰는 화면 33가지와 서비스 틀. 한 파일이 화면 하나이고 패키지에 함께 실린다. 머리글을 고치면 고르는 표와 문서 사이트가 따라 바뀐다(`npm run catalog`). 모양이 바뀌면 `npm run shots`로 목록의 그림을 다시 찍는다 |
| `demo/components.json` | 컴포넌트의 묶음과 이름. 문서 사이트와 속성 표가 이것을 따른다 |
| `scripts/check.mjs` | 화면 코드 검사 |
| `test/` | 동작 · 키보드 · 접근성 · 모드 · 휴대폰 테스트 |

모든 컴포넌트는 `data-kion="이름"`을 단다. 화면이 디자인시스템으로 만들어졌는지 브라우저에서 센다: `document.querySelectorAll('[data-kion]').length`

## 라이선스

MIT
