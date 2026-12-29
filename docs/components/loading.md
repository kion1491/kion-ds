# Loading

> 기다리는 동안.
> 가져오는 이름: `Spinner` · `Skeleton` · `ProgressBar`. 속성의 뜻과 기본값은 `dist/loading.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 올 내용의 모양을 안다 | `Skeleton` |
| 모양을 모른다 | `Spinner` |
| 얼마나 됐는지 안다 | `ProgressBar` |
| 버튼을 눌러 보내는 중 | 버튼을 `disabled`로 막고, 오래 걸리면 `ProgressBar` |

## 쓰는 법

```tsx
<div aria-busy="true" className="flex flex-col gap-space-8"><Skeleton /><Skeleton className="w-1/2" /><Skeleton shape="rect" className="h-space-80" /></div>
<Spinner showLabel />
<ProgressBar label="올리는 중" value={64} />
```

## 규칙

- 불러오기가 1초 안에 끝나면 표시하지 않는다.
- `Skeleton`은 올 내용의 모양대로, 보이는 만큼만 — 묶음에 `aria-busy`를 단다. 폭과 (`rect`면) 높이는 `className`으로 준다.
- `ProgressBar`의 `value`는 0~100, 모르면 비운다. 실패하면 `error`.

## 함께 지키는 화면 규칙

FBK-02 — `../ui-rules.md`
