# Meter · Statistic

> 숫자 하나와 그 비율.
> 가져오는 이름: `Meter` · `MeterBar` · `Statistic`. 속성의 뜻과 기본값은 `dist/meter.d.ts` · `dist/statistic.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 큰 숫자 하나 | `Statistic` |
| 전체 가운데 얼마인지 | `Meter` · 옆에 값 글이 있으면 `MeterBar` |
| 끝나 가는 일 | `ProgressBar`(`banner.md`) |
| 여러 값 | `Chart`(`chart.md`) |

## 쓰는 법

```tsx
<CardGrid columns={4}>
  <Card title="이번 주" size="s"><Statistic label="처리한 업무" value={128} unit="건" delta={{ value: '12%', direction: 'up', tone: 'good', label: '지난주보다 12% 늘어남' }} /></Card>
</CardGrid>
<Meter label="완료" value={12} max={20} valueText="12건" color="purple" dot />
```

## 규칙

- `Statistic`의 `value`는 쉼표를 넣은 글이나 숫자, 단위는 `unit`으로 따로.
- `delta`의 `label`은 화면 낭독기가 읽는 문장이다("지난주보다 3건 늘어남"). 늘어난 것이 나쁜 값이면 `tone="bad"`.
- 어떻게 센 값인지 헷갈리면 `info`에 한 문장.
- `Meter`는 지금 상태의 비율, `ProgressBar`는 끝나 가는 일이다. 섞어 쓰지 않는다.
- 숫자 하나뿐인 카드는 `CardGrid columns={4}`에 `Card size="s"`.

## 함께 지키는 화면 규칙

TXT-03 · A11Y-02 — `../ui-rules.md`
