# Text Field

> 한 줄 글을 받는다. 레이블을 안 적으면 타입 오류가 난다.
> 가져오는 이름: `TextField`. 속성의 뜻과 기본값은 `dist/text-field.d.ts` · `dist/field.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 한 줄 글 | `TextField` |
| 여러 줄 글 · 찾기 · Enter로 보내는 글 | `TextArea` · `SearchField` · `MessageField`(`text-area.md`) |
| 표 · 상세 줄 안에서 바로 고친다 | `InlineTextField`(`text-area.md`) |

## 쓰는 법

```tsx
<TextField label="폴더 이름" maxLength={20} showCount clearable value={name} onChange={(e) => setName(e.target.value)} error={error} />
<TextField label="프로젝트 검색" hideLabel icon={<Search />} clearable />
<TextField label="담당자" optional help="비워 두면 나에게 맡겨집니다" />
```

## 규칙

- `placeholder`에는 입력 예를 적는다. 예가 없으면 비운다("레이블 입력"으로 채워진다). 규칙이나 글자 수는 `help`에.
- `error`에는 왜 안 되는지와 어떻게 고치는지를 함께. 고칠 때까지 남긴다.
- `clearable`은 자주 지우는 필드(검색)에만.
- 고칠 수 없는 값은 `readOnly` 필드가 아니라 본문 글로 보인다.
- 없어도 되는 칸에만 `optional`을 적는다. 꼭 필요한 칸에는 표시하지 않는다.
- **`label`이 화면에 보이는 것은 필드와 `RadioGroup` · `CheckboxGroup`이다.** 나머지(`List` · `Table` · `ChipGroup` · `SegmentedControl` · `Tabs` · `Toggle` · 차트)의 `label`은 화면 낭독기만 읽는다 — 보이는 제목이 필요하면 `Section`이나 `Card`의 `title`로.
- 모든 필드가 `label`(필수) · `hideLabel` · `help` · `error` · `optional` · `disabled`를 똑같이 받는다.
- 필드를 쌓을 때는 `Form`, 나란히 놓을 때는 `FormRow`. 간격을 직접 주지 않는다.

## 함께 지키는 화면 규칙

FRM-02 · FRM-03 · FRM-05 · FRM-06 — `../ui-rules.md`
