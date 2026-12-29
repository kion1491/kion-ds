# Search Field

> 찾는 말을 받는다.
> 가져오는 이름: `SearchField` · `ExpandableSearch`. 속성의 뜻과 기본값은 `dist/text-field.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 찾기 | `SearchField` |
| 자리가 좁다(헤더 · 위젯 제목 옆) | `ExpandableSearch` |
| 정해진 목록에서 고른다 | `Dropdown`(`dropdown.md`) |

## 쓰는 법

```tsx
<Toolbar><SearchField label="업무 검색" value={q} onChange={(e) => setQ(e.target.value)} /></Toolbar>
<ExpandableSearch label="파일 검색" />
```

## 규칙

- `label`은 무엇을 찾는지("업무 검색"). `Toolbar` 안에서는 폭을 `Toolbar`가 정한다.
- Esc는 적은 값만 지운다.
- 찾은 것이 없으면 그 자리에 `EmptyState`와 조건을 푸는 버튼.

## 함께 지키는 화면 규칙

FBK-04 — `../ui-rules.md`
