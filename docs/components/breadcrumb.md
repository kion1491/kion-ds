# Breadcrumb · Pagination

> 어디에 있는지, 몇 쪽인지.
> 가져오는 이름: `Breadcrumb` · `Pagination`. 속성의 뜻과 기본값은 `dist/breadcrumb.d.ts` · `dist/pagination.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 상위 경로 | `Breadcrumb` |
| 쌓인 것을 쪽으로 나눠 본다 | `Pagination` |

## 쓰는 법

```tsx
<Page title="컴포넌트 옮기기" breadcrumb={<Breadcrumb items={[{ label: '전체 프로젝트', href: '/projects' }, { label: '디자인 시스템', color: 'blue', href: '/p/1' }]} />}>
  …
  <div className="flex justify-center pt-space-16"><Pagination label="업무" page={page} total={12} onPageChange={setPage} /></div>
</Page>
```

## 규칙

- `Breadcrumb`에는 상위 경로만 넣는다. 지금 화면 자신은 넣지 않는다 — 제목이 말한다.
- 화면 제목 위의 경로는 `Page`의 `breadcrumb` 자리에. 넘치면 가운데를 …으로 스스로 줄인다.
- `Pagination`의 `total`은 전체 쪽 수다(항목 수가 아니다). 목록 아래 가운데에 둔다.
- 쪽 번호는 늘 7칸이라 옮겨도 폭이 바뀌지 않는다. 휴대폰에서는 "6 / 20"으로 줄어든다 — 스스로 바뀐다.

## 함께 지키는 화면 규칙

A11Y-01 — `../ui-rules.md`
