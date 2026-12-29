# Page

> 화면 하나 — 제목 줄, 제목이 붙은 덩어리, 카드 격자.
> 가져오는 이름: `Page` · `Section` · `CardGrid`. 속성의 뜻과 기본값은 `dist/layout.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 화면 하나 — 제목 · 버튼 · 탭 | `Page` |
| 제목이 붙은 덩어리 | `Section` |
| 카드를 격자로 | `CardGrid` |

## 쓰는 법

```tsx
<Page title="홈" actions={<Button><Plus />업무 추가</Button>}>
  <Section title="오늘" description="오전 9시 기준">
    <CardGrid columns="2:1"><Card title="처리량">…</Card><Card title="할 일">…</Card></CardGrid>
  </Section>
</Page>
<Page title="이도윤" bottom={<MessageField label="메시지" onSend={send} />}><MessageList label="이도윤과의 대화">…</MessageList></Page>
```

## 규칙

- 화면 제목(h1)은 `Page`, 덩어리 제목(h2)은 `Section`, 카드 제목(h3)은 `Card`가 그린다. 단계를 건너뛰지 않는다.
- 읽고 적는 화면은 `width="post"` — 680 한 칸이 가운데에 놓인다. 목록 · 표 · 대시보드는 기본(`full`).
- 화면은 그대로 두고 표 · 달력만 스크롤하려면 `fill`과, 안쪽에 `className="md:min-h-0 md:flex-1"`.
- 본문만 스크롤되고 아래에 늘 붙어 있을 것(대화의 입력창)은 `bottom`.
- `CardGrid`의 `columns`: 3(기본) · 숫자 하나뿐인 카드는 4 · 글과 차트가 넓은 카드는 2 · 넓은 차트 옆에 좁은 카드를 두면 `"2:1"`. 휴대폰에서는 한 칸으로 스스로 바뀐다.
- 주요 버튼은 `actions`의 오른쪽 끝에 하나.

## 함께 지키는 화면 규칙

BTN-01 · RSP-01 — `../ui-rules.md`
