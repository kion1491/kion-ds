# Date · Time

> 날 · 기간 · 시각을 받는다. 값은 '2026-12-29' · '09:30' 글자로 주고받는다.
> 가져오는 이름: `DateField` · `DateRangeField` · `TimeField` · `InlineDateField`. 속성의 뜻과 기본값은 `dist/date-picker.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 날 | `DateField` |
| 기간 | `DateRangeField` |
| 시각 | `TimeField` |
| 표 · 상세 줄 안에서 바로 고친다 | `InlineDateField` |

## 쓰는 법

```tsx
<DateField label="마감일" value={due} onValueChange={setDue} min={today} />
<DateRangeField label="휴가 기간" value={{ start, end }} onValueChange={setRange} />
<TimeField label="알림 시각" value={time} onValueChange={setTime} />
<DateField label="회의" value={day} onValueChange={setDay} footer={<TimeField label="시각" labelPosition="side" value={time} onValueChange={setTime} />} />
```

## 규칙

- 날짜는 `'2026-12-29'`, 시각은 `'09:30'` 글자다. `Date`로 바꾸지 않는다. 비었으면 `null`.
- 꼭 있어야 하는 날은 `required`로 ×를 없앤다.
- 고를 수 없는 날은 `min` · `max`로 막고, 왜 그런지는 `help`에 적는다.
- 기간의 `end`는 **그날까지**다(다음 날이 아니다).
- 날과 시각을 함께 받으면 `DateField`의 `footer`에 `TimeField`를 넣는다.

## 함께 지키는 화면 규칙

TXT-02 · FRM-05 — `../ui-rules.md`
