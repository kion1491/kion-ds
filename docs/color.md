# 색 — 고르는 순서와 어두운 화면

> 이름은 `tokens.md`에 있다. 역할로 고르면 밝은 화면과 어두운 화면이 함께 맞는다.

## 고르는 순서

1. **무엇을 칠하나** → 면 `bg-`, 글자 · 아이콘 `text-`, 선 `border-`.
2. **뜻이 있나** → 오류 · 없애기 `danger`, 미리 알림 `warning`, 잘 끝남 `success`, 참고 `info`, 주요 행동 · 링크 `brand-1`, 고른 것 `brand-selected`. 뜻이 없으면 `neutral`.
3. **무엇 위에 놓이나** → `bg-brand-1` · `bg-danger-1` · `bg-inverse-*` 위의 글자는 `text-inverse-1`.
4. **얼마나 눈에 띄어야 하나** → `text-neutral-1` 본문 · 제목, `-2` 보조, `-3` 날짜 · 개수. `-4`는 안내 글(placeholder)에만 — 읽어야 하는 글에 쓰지 않는다.

- 면은 `bg-neutral-1`이 기본이다. 한 단계 물러난 자리만 `bg-neutral-2`, 채운 회색 조각은 `-3`.
- **brand를 꾸밈에 쓰지 않는다.** 주요 버튼 · 링크 · 고른 것에만. 하나를 앞세우는 일은 컴포넌트가 한다 — 첫머리 `Hero`, 권하는 카드 `Card highlight`, 가장 먼저 볼 숫자 `StatisticGrid lead`.
- 구별하려고 칠하는 색(프로젝트 · 일정 · 상태)은 컴포넌트의 `color` 속성으로 준다. `bg-palette-*`를 화면에 직접 쓰지 않는다.
- 상태 색: 요청 `sky` · 진행 `green` · 피드백 `orange` · 완료 `purple` · 보류 `gray`.
- 색만으로 알리지 않는다. 글이나 아이콘을 함께 둔다.

## 어두운 화면

```tsx
// 가장 바깥 — 저장된 모드를 첫 그림 전에 건다
<html lang="ko" suppressHydrationWarning><head><ThemeScript /></head>…
// 바꾸는 버튼
const { theme, dark, setTheme } = useTheme();   // 'light' | 'dark' | 'system'
```

- `<html data-theme="…">`가 모드다. `ThemeScript`를 두지 않고 아무것도 적지 않으면 늘 밝다. 한 모드만 쓰려면 `data-theme="light"`를 적는다.
- **`dark:`로 색을 적지 않는다.** 역할 색이 스스로 바뀐다. `dark:`는 로고 그림을 바꿔 끼울 때만.
- 떠 있는 면은 어두운 화면에서 한 단계 밝다. 직접 띄우는 상자에는 `bg-neutral-1` 대신 `surface-raised`와 `shadow-2`, `border border-neutral-1`을 함께 준다.
- 그림 파일의 바탕이 흰색이면 어두운 화면에서 튄다. 투명한 그림을 쓴다.
