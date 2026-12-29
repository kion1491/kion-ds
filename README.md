# Kion DS

Tailwind 4 · Base UI · Lucide로 만든 React 디자인시스템. 밝은 · 어두운 화면과 휴대폰부터 데스크톱까지 지원한다.

**[카탈로그 보기](https://kion1491.github.io/kion-ds/)** — 모든 컴포넌트와 예시 화면. main이 바뀌면 저절로 새로 올라간다.

## 쓰기

React 19 · Tailwind 4 프로젝트에서 쓴다.

```bash
npm i kion-ds lucide-react
```

npm에 올라가기 전이거나 아직 나오지 않은 수정을 먼저 쓰려면 깃허브에서 바로 설치한다: `npm i github:kion1491/kion-ds lucide-react`

```css
/* 전역 CSS — 이 순서대로 */
@import "tailwindcss";
@import "kion-ds/theme.css";
/* 글꼴을 바꾸려면 */
@theme { --font-sans: "글꼴 이름", sans-serif; }
```

앱의 가장 바깥에 한 번 둔다:

```tsx
// Next.js는 app/layout.tsx, Vite는 index.html의 <html data-theme="light">와 main.tsx
<html lang="ko" suppressHydrationWarning>
  <head><ThemeScript defaultTheme="system" /></head>   {/* 밝은 · 어두운 화면. 없으면 늘 밝다 */}
  <body>{children}<Toaster /></body>
</html>
```

프로젝트의 `CLAUDE.md`에 한 줄 더한다:

```md
UI를 만들거나 고칠 때는 먼저 `node_modules/kion-ds/CLAUDE.md`를 읽는다. 문서 경로는 그 폴더 기준이다.
```

검사: `npx kion-check src --css src/app.css` (`--json`이면 위반 수를 셀 수 있다)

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
3. `git push --follow-tags` — 깃허브가 검사하고 npm에 올린다

첫 버전만 직접 올린다: `npm login` → `npm publish`. 그다음 npmjs.com의 kion-ds → Settings → Trusted Publisher에 GitHub Actions · `kion1491` · `kion-ds` · `publish.yml`을 등록한다.

| 자리 | 내용 |
|---|---|
| `tokens/` | 토큰 원본. `color-role.json` 밝은 화면 · `color-dark.json` 어두운 화면 · `responsive.json` 폭과 터치 · `icons.json` 아이콘 이름표 |
| `src/` | 컴포넌트 |
| `CLAUDE.md` · `docs/` | AI와 사람이 읽는 지침 |
| `demo/screens.tsx` | 완성된 화면 예. 패키지에 함께 실린다 |
| `scripts/check.mjs` | 화면 코드 검사 |
| `test/` | 동작 · 키보드 · 접근성 · 모드 · 휴대폰 테스트 |

모든 컴포넌트는 `data-kion="이름"`을 단다. 화면이 디자인시스템으로 만들어졌는지 브라우저에서 센다: `document.querySelectorAll('[data-kion]').length`

## 라이선스

MIT
