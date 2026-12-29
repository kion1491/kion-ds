# Timetable

> 여러 회의실 · 사람의 하루. 빈 칸을 눌러 잡는다.
> 가져오는 이름: `Timetable`. 속성의 뜻과 기본값은 `dist/timetable.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 여러 회의실 · 사람의 하루를 견주고 빈 시간을 잡는다 | `Timetable` |
| 날짜 위의 일정(월 · 주) | `Calendar`(`calendar.md`) |
| 여러 날에 걸친 일 | `GanttChart`(`gantt-chart.md`) |

## 쓰는 법

```tsx
<Legend items={[{ label: '내 예약', color: 'blue' }, { label: '다른 예약', color: 'gray' }]} />
<Timetable label="12월 29일 회의실" date="2026-12-29" from="09:00" to="18:00" step={30}
  rows={[{ id: 'han', name: '한강', description: '8명 · 화상 회의' }]}
  events={[{ id: '1', rowId: 'han', title: '디자인 검토', start: '14:00', end: '15:30', mine: true }]}
  onSlotClick={(slot) => reserve(slot)} onEventClick={(e) => open(e.id)} isSlotDisabled={(slot) => slot.start < now} />
```

## 규칙

- 한 줄 안의 일정은 서로 겹치지 않아야 한다. 겹칠 수 있는 일정은 `Calendar`.
- 내 것은 `mine`으로 진하게, 남의 것은 옅게. 색의 뜻은 위에 `Legend`로 적는다.
- 지난 시간처럼 누를 수 없는 칸은 `isSlotDisabled`. 오늘이면 `date`를 주면 지금 시각에 선이 보이고, 그 자리가 보이게 열린다.
- 빈 칸을 누르면 그 시간이 채워진 `Dialog`나 `Popover`를 연다.
- 자리가 좁으면 시간이 위에서 아래로 흐른다 — 스스로 바뀐다.

## 함께 지키는 화면 규칙

A11Y-02 · TXT-02 — `../ui-rules.md`
