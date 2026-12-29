# Tooltip

> 마우스를 올리거나 포커스했을 때 뜨는 짧은 설명.
> 가져오는 이름: `Tooltip` · `Truncate`. 속성의 뜻과 기본값은 `dist/tooltip.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 짧은 설명 | `Tooltip` |
| 한 줄로 자르고, 잘렸을 때만 전체 글을 보인다 | `Truncate` |
| 누를 것이 있는 설명 · 꼭 읽어야 하는 안내 | `Popover` · `InlineBanner` |

## 쓰는 법

```tsx
<Tooltip content="프로젝트에 참여한 사람만 볼 수 있습니다"><Button variant="secondary"><Users />비공개</Button></Tooltip>
<span className="flex w-space-120"><Truncate>잘렸을 때만 전체 글이 뜨는 아주 긴 이름</Truncate></span>
```

## 규칙

- `IconButton`은 `label`을 스스로 띄운다. `Tooltip`으로 또 감싸지 않는다.
- `content`에는 짧은 글만. 누를 수 있는 것을 넣지 않는다.
- 없으면 일을 못 하는 정보는 Tooltip에만 두지 않는다 — 터치에서는 마우스를 올릴 수 없다.
- `children`은 포커스를 받는 요소 하나(버튼 · 링크)다.

## 함께 지키는 화면 규칙

A11Y-02 — `../ui-rules.md`
