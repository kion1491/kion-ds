# Number Field

> 수량 · 인원처럼 하나씩 늘리고 줄이는 숫자.
> 가져오는 이름: `NumberField`. 속성의 뜻과 기본값은 `dist/number-field.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 수량 · 인원처럼 하나씩 늘리고 줄이는 숫자 | `NumberField` |
| 금액처럼 직접 적는 숫자 | `NumberField hideButtons` |
| 전화번호 · 인증번호 · 우편번호 | 숫자가 아니라 글이다 — `TextField inputMode="numeric"`(`text-field.md`) |

## 쓰는 법

```tsx
<NumberField label="인원" value={count} onValueChange={setCount} min={1} max={8} unit="명" />
<NumberField label="목표 금액" hideButtons value={goal} onValueChange={setGoal} step={10000} unit="원" />
```

## 규칙

- 값은 숫자다. 비면 `null` — 0과 다르다. 천 단위 쉼표는 스스로 붙는다.
- `min` · `max`에 닿으면 −/+ 가 스스로 막힌다. 왜 그런지 헷갈리면 `help`에 적는다("8명까지").
- 단위는 `unit`에. 레이블에 "(명)"처럼 적지 않는다.

## 함께 지키는 화면 규칙

FRM-05 · TXT-03 — `../ui-rules.md`
