# Banner · Empty · Loading

> 화면에 남는 안내, 빈 화면, 기다리는 동안.
> 가져오는 이름: `InlineBanner` · `EmptyState` · `Spinner` · `Skeleton` · `ProgressBar`. 속성의 뜻과 기본값은 `dist/banner.d.ts` · `dist/empty-state.d.ts` · `dist/loading.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 화면에 계속 남는 안내 | `InlineBanner` |
| 비었다 · 불러오지 못했다 | `EmptyState` |
| 기다린다 | 모양을 알면 `Skeleton`, 모르면 `Spinner`, 얼마나 됐는지 알면 `ProgressBar` |
| 방금 한 일의 결과 | `toast()`(`toast.md`) |

## 쓰는 법

```tsx
<InlineBanner tone="warning" action={<LinkButton>저장 공간 늘리기</LinkButton>}>저장 공간이 거의 찼습니다.</InlineBanner>
<EmptyState icon={<Inbox />} title="받은 업무가 없습니다" actions={<Button variant="secondary">업무 추가</Button>}>누군가 업무를 맡기면 여기에 보입니다.</EmptyState>
<div aria-busy="true" className="flex flex-col gap-space-8"><Skeleton /><Skeleton className="w-1/2" /><Skeleton shape="rect" className="h-space-80" /></div>
<Spinner showLabel />
<ProgressBar label="올리는 중" value={64} />
```

## 규칙

- `InlineBanner`의 `tone`: `info`(기본) 알아 둘 것, `warning` 잃거나 막히는 것. 방금 한 일의 결과는 `toast`.
- `EmptyState`의 글은 왜 비었는지, `actions`는 다음에 할 행동 — 보조 버튼 하나둘. 할 일이 없으면 비운다.
- `EmptyState`의 `size`: `s` 목록 안 한 줄, `m`(기본) 위젯 · 패널, `l` 화면 전체.
- 불러오지 못했을 때도 그 자리에 `EmptyState` — 무엇을 못 불러왔는지와 "다시 시도" 버튼.
- 불러오기가 1초 안에 끝나면 표시하지 않는다. `Skeleton`은 올 내용의 모양대로, 보이는 만큼만 — 묶음에 `aria-busy`를 단다.
- `Skeleton`의 폭과 (`rect`면) 높이는 `className`으로 준다.
- `ProgressBar`의 `value`는 0~100, 모르면 비운다. 실패하면 `error`.

## 함께 지키는 화면 규칙

FBK-02 · FBK-03 · FBK-04 — `../ui-rules.md`
