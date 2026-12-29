# Meter

> 전체 가운데 얼마인지.
> 가져오는 이름: `Meter` · `MeterBar`. 속성의 뜻과 기본값은 `dist/meter.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 전체 가운데 얼마인지 | `Meter` |
| 옆에 값 글이 이미 있다 | `MeterBar` |
| 끝나 가는 일 | `ProgressBar`(`loading.md`) |
| 숫자 하나 | `Statistic`(`statistic.md`) |

## 쓰는 법

```tsx
<Meter label="완료" value={12} max={20} valueText="12건" color="purple" dot />
```

## 규칙

- `Meter`는 지금 상태의 비율, `ProgressBar`는 끝나 가는 일이다. 섞어 쓰지 않는다.
- 값은 글로도 보인다(`valueText`). 색만으로 알리지 않는다.

## 함께 지키는 화면 규칙

TXT-03 · A11Y-02 — `../ui-rules.md`
