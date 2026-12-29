# Time Field

> 시각을 받는다. 값은 '09:30' 글자로 주고받는다.
> 가져오는 이름: `TimeField`. 속성의 뜻과 기본값은 `dist/date-picker.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 시각 | `TimeField` |
| 날과 시각을 함께 | `DateField`의 `footer`에 `TimeField`(`date-field.md`) |
| 하루의 빈 시간을 보고 잡는다 | `Timetable`(`timetable.md`) |

## 쓰는 법

```tsx
<TimeField label="알림 시각" value={time} onValueChange={setTime} />
```

## 규칙

- 값은 `'09:30'` 글자다. 비었으면 `null`.
- 시작과 끝을 함께 받으면 `FormRow`에 둘을 나란히.
- 필드 공통 속성(`label` · `help` · `error` · `optional` · `disabled`)은 `TextField`와 같다.

## 함께 지키는 화면 규칙

TXT-02 · FRM-05 — `../ui-rules.md`
