# Toolbar

> 표 · 목록 위의 검색과 거르기.
> 가져오는 이름: `Toolbar`. 속성의 뜻과 기본값은 `dist/layout.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 표 · 목록 위의 검색과 거르기 | `Toolbar` |
| 여럿을 골랐을 때 할 일 | `ActionBar`(`action-bar.md`) |

## 쓰는 법

```tsx
<Toolbar end={<InlineDropdown label="정렬" options={sorts} value={sort} onValueChange={setSort} />}>
  <SearchField label="업무 검색" value={q} onChange={(e) => setQ(e.target.value)} />
  <Dropdown label="담당자" hideLabel clearable options={people} value={who} onValueChange={setWho} />
</Toolbar>
```

## 규칙

- 왼쪽부터 검색 → 거르기, 오른쪽 끝(`end`)에 정렬 · 보기 방식.
- 거르기의 레이블은 `hideLabel`로 숨긴다. 폭과 크기는 `Toolbar`가 정한다 — 적지 않는다.
- 만들기 버튼은 여기가 아니라 `Page`의 `actions`에.

## 함께 지키는 화면 규칙

RSP-03 · FBK-04 — `../ui-rules.md`
