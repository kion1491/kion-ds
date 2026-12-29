# Calendar

> 날짜 위에 놓인 일정.
> 가져오는 이름: `Calendar`. 속성의 뜻과 기본값은 `dist/calendar.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 날짜 위의 일정 | `Calendar` |
| 여러 일의 기간 | `GanttChart`(`gantt-chart.md`) |
| 날 하나를 고른다 | `DateField`(`date-field.md`) |

## 쓰는 법

```tsx
<Calendar label="팀 일정" events={events} defaultDate="2026-12-29" className="md:min-h-0 md:flex-1"
  onEventClick={(e) => open(e.id)} onSlotClick={(date, time) => create(date, time)}
  actions={<Button><Plus />일정 추가</Button>} />
```

## 규칙

- 일정의 `end`는 **그날까지**다(다음 날이 아니다).
- 일정 색은 뜻 없이 구별하는 색이다. 답하지 않은 일정은 `status="tentative"`, 참석하지 않으면 `"declined"`.
- 서버에서 그리는 화면이면 `defaultDate`를 준다. 서버와 브라우저의 날짜가 다를 수 있다.
- 화면 전체를 쓰면 `Page fill`과 함께 높이를 준다. 좁은 자리에서는 점과 그날의 목록이 된다 — 스스로 바뀐다.

## 함께 지키는 화면 규칙

TXT-02 — `../ui-rules.md`
