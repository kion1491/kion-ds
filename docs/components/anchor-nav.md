# Anchor Nav

> 긴 화면의 목차. 지금 읽는 자리가 저절로 표시된다.
> 가져오는 이름: `AnchorNav`. 속성의 뜻과 기본값은 `dist/anchor-nav.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 긴 화면 안에서 옮겨 다닌다(설정 · 문서 · 긴 양식) | `AnchorNav` |
| 다른 내용으로 바꾼다 | `Tabs`(`tabs.md`) |
| 차례가 정해진 단계 | `Steps`(`steps.md`) |

## 쓰는 법

```tsx
<div className="flex gap-space-32">
  <div className="min-w-0 flex-1"><Form onSubmit={save}><section id="basic">…</section><section id="price">…</section></Form></div>
  <AnchorNav label="상품 등록 목차" className="sticky top-0 w-space-120 flex-none self-start max-lg:hidden"
    items={[{ id: 'basic', label: '기본 정보', state: 'done' }, { id: 'price', label: '가격', state: 'error' }]} />
</div>
```

## 규칙

- `id`는 화면에 있는 요소의 `id`와 같아야 한다. 지금 읽는 자리는 스스로 표시된다.
- 긴 양식에서는 `state`로 다 적은 덩어리(`done`)와 빠진 덩어리(`error`)를 알린다.
- `level: 2`는 바로 위 항목에 딸린 것이다. 들여 쓰고 글자가 작아진다. 한 항목 아래에 둘 이상일 때만 나눈다 — 하나뿐이면 틀어져 보인다.
- 옆에 붙여 두는 자리는 화면이 준다(`sticky top-0 self-start`). 좁은 화면에서는 `max-lg:hidden`으로 감춰도 된다 — 스크롤로 다 갈 수 있기 때문이다.
- 항목이 셋보다 적으면 두지 않는다.

## 함께 지키는 화면 규칙

A11Y-01 · A11Y-02 — `../ui-rules.md`
