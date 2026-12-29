# Steps

> 지금 몇 번째 단계인지 — 주문 · 배송 · 가입.
> 가져오는 이름: `Steps`. 속성의 뜻과 기본값은 `dist/steps.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 정해진 차례 가운데 어디까지 왔는지(주문 · 신청 · 가입) | `Steps` |
| 얼마나 됐는지(%) | `ProgressBar`(`loading.md`) |
| 창 안의 단계 | `Dialog`의 `step`(`dialog.md`) |
| 긴 화면 안에서 옮겨 다닌다 | `AnchorNav`(`anchor-nav.md`) |

## 쓰는 법

```tsx
<Steps label="배송 진행" current={2} steps={[{ title: '주문', description: '12월 27일' }, { title: '준비', description: '12월 28일' }, { title: '배송', description: '오늘 도착' }, { title: '완료' }]} />
```

## 규칙

- `current`는 0부터다. `steps`의 수와 같으면 모두 끝난 것이다.
- 지금 단계에서 멈췄으면(반려 · 실패) `error`와 함께 까닭을 `description`에 적는다.
- 3~6단계, 이름은 한두 낱말로. 설명이 길면 `vertical`. 좁은 자리에서는 스스로 세로가 된다.
- 누르는 것이 아니다. 앞뒤로 옮기는 버튼은 화면이 따로 둔다.

## 함께 지키는 화면 규칙

A11Y-02 — `../ui-rules.md`
