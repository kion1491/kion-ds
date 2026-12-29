# Toast

> 한 일의 결과를 잠깐 알린다. 하나만 뜬다.
> 가져오는 이름: `toast` · `Toaster`. 속성의 뜻과 기본값은 `dist/toast.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 한 일의 결과 | `toast()` |
| 화면에 계속 남는 안내 | `InlineBanner`(`banner.md`) |
| 꼭 답해야 하는 것 | `AlertDialog`(`dialog.md`) |

## 쓰는 법

```tsx
<Toaster />                                  {/* 앱의 가장 바깥에 한 번 */}
toast('저장했습니다');
toast('저장하지 못했습니다. 다시 시도해 주세요', { error: true });
toast('업무를 보관했습니다', { action: { label: '실행 취소', onClick: undo } });
```

## 규칙

- 화면이 바뀌어 결과가 보이면 띄우지 않는다. 필드 오류는 필드의 `error`로.
- 읽지 못하고 사라져도 괜찮은 것만. 꼭 읽어야 하면 `InlineBanner`나 `AlertDialog`.
- 한 번에 하나만 보인다. 새것이 뜨면 앞의 것은 사라진다.
- `action`은 하나, 되돌리는 일에 쓴다("실행 취소"). 행동이 있으면 더 오래 남는다.
- 글은 "-했습니다"로 끝나는 한 문장. 못 했으면 무엇을 못 했는지와 다시 할 방법.

## 함께 지키는 화면 규칙

FRM-09 · FBK-01 · TXT-01 — `../ui-rules.md`
