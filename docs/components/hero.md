# Hero

> 처음 만나는 화면의 첫머리. 색 면 위에 큰 글과 버튼.
> 가져오는 이름: `Hero`. 속성의 뜻과 기본값은 `dist/hero.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 처음 만나는 화면(소개 · 요금제 · 로그인 옆면)의 첫머리 | `Hero` |
| 매일 쓰는 업무 화면의 제목 | `Page`의 `title`(`page.md`) |

## 쓰는 법

```tsx
<Hero level={1} eyebrow="새로 나왔습니다" title="하루의 일을 한 화면에서" description="업무 · 일정 · 파일을 오가지 않아도 됩니다."
  actions={<><Button size="l">무료로 시작하기</Button><Button size="l" variant="secondary">둘러보기</Button></>}
  media={<img alt="" src="/product.png" />} />
```

## 규칙

- 화면에 하나. 매일 보는 업무 화면에는 두지 않는다 — 자리만 차지한다.
- `tone`: `solid`(기본) 브랜드 색 면, `gradient` 가장 강한 첫인상, `soft` 옅은 면.
- `solid` · `gradient` 위의 버튼과 글자 색은 `Hero`가 맞춘다. 색을 적지 않는다.
- `media`에는 그림 하나. 색 면 위에 카드 · 표를 얹지 않는다.
- 화면 제목을 겸하면 `level={1}`이고, 그때 `Page`는 두지 않거나 `Hero`를 `Page` 밖에 둔다. 제목(h1)은 하나다.

## 함께 지키는 화면 규칙

BTN-01 · A11Y-04 — `../ui-rules.md`
