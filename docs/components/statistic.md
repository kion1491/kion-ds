# Statistic

> 숫자 하나와 그 변화. 여럿이면 한 상자로 묶는다.
> 가져오는 이름: `Statistic` · `StatisticGrid`. 속성의 뜻과 기본값은 `dist/statistic.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 숫자 하나와 그 변화 | `Statistic` |
| 큰 숫자 여럿을 나란히 | `StatisticGrid` |
| 전체 가운데 얼마인지 | `Meter`(`meter.md`) |
| 여러 값의 흐름 | `Chart`(`chart.md`) |

## 쓰는 법

```tsx
<StatisticGrid label="오늘 매출" lead>
  <Statistic label="매출" value="1,284" unit="만원" delta={{ value: '12%', direction: 'up', tone: 'good', label: '어제보다 12% 늘어남' }} href="/sales" />
  <Statistic label="주문" value={342} unit="건" />
  <Statistic label="취소" value={7} unit="건" delta={{ value: '3건', direction: 'up', tone: 'bad', label: '어제보다 3건 늘어남' }} />
</StatisticGrid>
```

## 규칙

- `StatisticGrid`에는 2~5개. 가장 먼저 봐야 할 숫자가 있으면 `lead` — 첫 숫자가 넓고 옅은 브랜드 면이 된다.
- `value`는 쉼표를 넣은 글이나 숫자, 단위는 `unit`으로 따로.
- `delta`의 `label`은 화면 낭독기가 읽는 문장이다("지난주보다 3건 늘어남"). 늘어난 것이 나쁜 값이면 `tone="bad"`.
- 어떻게 센 값인지 헷갈리면 `info`에 한 문장. 자세히 보는 화면이 있으면 `href`.

## 함께 지키는 화면 규칙

TXT-03 · A11Y-02 — `../ui-rules.md`
