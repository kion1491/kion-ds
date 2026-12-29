# Chart

> 여러 값을 그림으로 견준다. 같은 값의 표가 화면 낭독기용으로 함께 들어 있다.
> 가져오는 이름: `Chart`. 속성의 뜻과 기본값은 `dist/chart.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 여러 값 | `Chart` |
| 숫자 하나 · 비율 하나 | `Statistic` · `Meter`(`meter.md`) |

## 쓰는 법

```tsx
<Card title="주별 처리 업무">
  <Chart label="주별 처리 업무" summary="5주에 75건으로 가장 많이 처리했습니다" type="bar"
    categories={['1주', '2주', '3주']} series={[{ name: '요청', values: [40, 62, 55] }, { name: '처리', values: [32, 50, 58] }]} />
</Card>
```

## 규칙

- `summary`는 차트가 보여 주는 결론 한 문장. 제목을 되풀이하지 않는다.
- 색은 적지 않는다. 차례대로 붙는다. 상태처럼 색에 뜻이 있을 때만 `color` · `colors`(요청 sky · 진행 green · 피드백 orange · 완료 purple · 보류 gray).
- 단위가 다른 두 값을 한 차트에 넣지 않는다.
- 막대와 면은 늘 0에서 시작한다. 작은 변화는 `type="line"`과 `fit`.
- 보이는 제목은 `Card`의 `title`이 그린다. `label`은 화면 낭독기만 읽는다.

## 함께 지키는 화면 규칙

A11Y-02 · TXT-03 — `../ui-rules.md`
