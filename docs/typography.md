# 글자 — 스타일을 고르는 법

> 이름과 값은 `tokens.md`의 "글자" · "글자 색"에 있다. 글의 말투와 숫자 적는 법은 `ui-rules.md`의 TXT.

## 원칙

- 글자는 **텍스트 스타일 클래스 하나**로 준다 — `text-body-regular`처럼 크기 · 굵기 · 행간이 묶여 있다. 색은 따로 `text-neutral-*`로 준다.
- Tailwind 기본 글자 클래스(`text-sm` · `font-bold` · `leading-6`)는 꺼져 있다. 크기 · 굵기 · 행간을 따로 적지 않는다.
- 제목은 되도록 컴포넌트가 그린다 — 화면 제목(h1)은 `Page`, 덩어리 제목(h2)은 `Section`, 카드 제목(h3)은 `Card`, 창 제목은 `Dialog`. 단계를 건너뛰지 않는다.

## 고르는 순서

1. **컴포넌트가 그리는 글인가** → 적지 않는다. 버튼 · 필드 · 표 · 목록의 글자는 컴포넌트가 정한다.
2. **제목인가** → 아래 표에서 자리에 맞는 단계를 고르고 `-bold`를 붙인다.
3. **본문인가** → `text-body-regular`. 강조할 낱말만 `text-body-medium`.
4. **보조 정보인가**(날짜 · 개수 · 도움 글) → `text-caption-regular`와 `text-neutral-3`.

| 스타일 | 크기 / 행간 | 쓰는 곳 |
|---|---|---|
| `text-heading-1-*` | 28 / 40 | 온보딩처럼 화면을 여는 가장 큰 제목 |
| `text-heading-2-*` | 24 / 34 | 로그인 안내처럼 큰 영역을 여는 제목 |
| `text-heading-3-*` | 20 / 28 | 화면 제목 — `Page`가 쓴다 |
| `text-heading-4-*` | 18 / 26 | 영역 제목 — `Section` · `Dialog`가 쓴다 |
| `text-heading-5-*` | 16 / 24 | 카드와 `AlertDialog`의 제목 |
| `text-body-*` | 14 / 20 | 기본 글자 — 본문 · 메뉴 · 버튼 · 입력 |
| `text-caption-*` | 12 / 16 | 보조 정보 — 날짜 · 개수 · 칩 |

- 굵기: `-bold` 제목과 가장 센 강조, `-medium` 버튼 · 레이블 · 고른 것, `-regular` 읽는 글.
- 글 속 링크는 `LinkButton`이 그린다. 직접 쓰면 `text-body-link`와 `text-brand-1`.
- 끝난 일의 취소선은 `text-body-strikethrough` — `ListItem`의 `done`, `Table`의 `rowState`가 한다.

## 하지 않는 것

- `<h1>` ~ `<h6>`를 스타일 없이 쓰지 않는다. 직접 쓰면 `text-heading-*`를 꼭 붙인다(검사기 TEXT).
- 크기로만 위계를 만들지 않는다. 같은 크기에서 굵기와 색(`text-neutral-1` → `-2` → `-3`)으로 먼저 나눈다.
- `text-neutral-4`를 읽어야 하는 글에 쓰지 않는다. 안내 글(placeholder)에만.
- 글자 사이(`tracking-*`)와 기울임을 쓰지 않는다. 대문자로만 쓴 영어 제목도 쓰지 않는다.
- 한 줄로 잘라야 하면 `Truncate`. 잘린 글은 전체를 볼 길이 있어야 한다.

## 저절로 되는 것

- 글꼴은 `--font-sans` 하나다. 프로젝트의 전역 CSS에서 `@theme { --font-sans: … }`로 바꾸면 모든 글자가 따라간다.
- 터치 기기에서 입력 칸의 글자는 16px이 된다(확대되지 않게). 화면에서 따로 적지 않는다.
