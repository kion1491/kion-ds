# Pagination

> 쌓인 것을 쪽으로 나눠 본다.
> 가져오는 이름: `Pagination`. 속성의 뜻과 기본값은 `dist/pagination.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 쌓인 것을 쪽으로 나눠 본다 | `Pagination` |
| 이어서 더 본다(새 소식 · 대화) | 목록 끝에 `Button variant="secondary"` "더 보기" |

## 쓰는 법

```tsx
<div className="flex justify-center pt-space-16"><Pagination label="업무" page={page} total={12} onPageChange={setPage} /></div>
```

## 규칙

- `total`은 전체 쪽 수다(항목 수가 아니다). 목록 아래 가운데에 둔다. 한 쪽뿐이면 두지 않는다.
- 쪽 번호는 늘 7칸이라 옮겨도 폭이 바뀌지 않는다. 휴대폰에서는 "6 / 20"으로 줄어든다 — 스스로 바뀐다.
- 검색 · 거르기가 바뀌면 1쪽으로 돌린다.

## 함께 지키는 화면 규칙

A11Y-01 — `../ui-rules.md`
