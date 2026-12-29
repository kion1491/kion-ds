# Dropdown

> 정해진 목록에서 골라 필드에 남긴다.
> 가져오는 이름: `Dropdown` · `InlineDropdown`. 속성의 뜻과 기본값은 `dist/dropdown.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 5개부터 하나 또는 여럿 | `Dropdown` |
| 글 사이 · 표 줄 · 위젯 제목 옆에서 바로 고친다 | `InlineDropdown` |
| 2~4개가 모두 보여야 한다 | `RadioGroup`(`radio.md`) |
| 누르면 바로 하는 일 | `Menu`(`menu.md`) |

## 쓰는 법

```tsx
<Dropdown label="담당자" options={people} value={who} onValueChange={setWho} clearable />
<Dropdown label="참조" multiple options={people} value={cc} onValueChange={setCc} />
<Dropdown label="묶음" options={[{ label: '디자인팀', options: design }, { label: '개발팀', options: dev }]} />
<Toolbar end={<InlineDropdown label="정렬" options={sorts} value={sort} onValueChange={setSort} />}>…</Toolbar>
```

## 규칙

- 선택지는 `{ value, label }`이다. 묶으려면 `{ label, options }`를 넣는다.
- 비울 수 있는 값에만 `clearable`. 여럿은 `multiple` — 고른 것은 "김하늘 외 2"로 줄여 보인다.
- 선택지가 둘에서 넷이고 모두 보여야 하면 `RadioGroup`.
- `Toolbar` 안의 거르기는 `hideLabel`로 레이블을 숨긴다. 폭은 `Toolbar`가 정한다.
- 필드 공통 속성(`label` · `help` · `error` · `optional` · `disabled`)은 `TextField`와 같다.

## 함께 지키는 화면 규칙

FRM-02 · FRM-05 — `../ui-rules.md`
