# Gantt Chart

> 여러 일의 기간. 막대를 끌어 옮기고 끝을 끌어 늘린다.
> 가져오는 이름: `GanttChart`. 속성의 뜻과 기본값은 `dist/gantt-chart.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 여러 일의 기간 | `GanttChart` |
| 날짜 위의 일정 | `Calendar`(`calendar.md`) |

## 쓰는 법

```tsx
<SegmentedControl label="단위" value={scale} onValueChange={setScale} options={[{ value: 'day', label: '일' }, { value: 'week', label: '주' }, { value: 'month', label: '월' }]} />
<GanttChart label="프로젝트 일정" rows={plan} scale={scale} columns={[{ key: 'start', header: '시작일', width: 120 }]}
  onChange={(id, range) => save(id, range)} />
```

## 규칙

- 기간의 `end`는 **그날까지**다(다음 날이 아니다).
- `onChange`는 놓았을 때 한 번 불린다. 저장은 화면이 한다.
- 막대에 포커스하고 화살표 키로도 옮긴다 — 끌기만 되는 조작을 따로 만들지 않는다.
- 단위(`scale`)를 바꾸는 컨트롤은 `SegmentedControl`로 화면이 둔다.
- 얼마나 했는지는 `progress`(0~100), 막대 옆의 짧은 글은 `note`. 늦었거나 막혔으면 `late`를 함께 — 빨간 글과 경고 아이콘이 된다. 색만으로 알리지 않는다.

## 함께 지키는 화면 규칙

FRM-09 — `../ui-rules.md`
