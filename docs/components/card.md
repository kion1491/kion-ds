# Card

> 하나의 대상이나 위젯을 담는 상자.
> 가져오는 이름: `Card`. 속성의 뜻과 기본값은 `dist/card.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 대상 하나나 위젯 | `Card` |
| 여러 가운데 하나를 권한다(요금제) | `Card highlight="추천"` |
| 카드를 격자로 | `CardGrid`(`page.md`) |
| 큰 숫자 여럿 | `StatisticGrid`(`statistic.md`) |
| 제목이 붙은 덩어리(상자 없이) | `Section`(`page.md`) |

## 쓰는 법

```tsx
<CardGrid columns={3}>
  <Card title="받은 업무" icon={<Inbox />} count={12} actions={<IconButton label="설정" variant="ghost"><Settings /></IconButton>}>…</Card>
  <Card title="디자인 시스템" size="s" href="/p/1"><Meta>{['참여자 8명', '어제 고침']}</Meta></Card>
  <Card title="팀" highlight="추천">…</Card>
</CardGrid>
```

## 규칙

- 카드 안에 카드를 넣지 않는다. 안쪽은 `List`나 `Divider`로 나눈다.
- 누르는 카드는 `href`나 `onClick`으로 — 안의 `actions` · `checkbox`는 따로 눌린다.
- `size`: `m`(기본) 위젯, `s` 격자에 놓는 작은 카드. 제목은 두 줄까지 보이고 넘으면 줄인다.
- `highlight`는 한 묶음에 하나. 그 카드의 버튼만 주요 버튼으로 둔다. 위에 이름표가 걸치니 카드 격자의 첫 줄 위에 자리를 둔다.
- 카드 사이 간격은 `CardGrid`가 정한다. 3칸이 기본, 숫자 하나뿐인 카드는 4, 글과 차트가 넓은 카드는 2.
- 제목의 단계는 `Section` 안에서 기본(h3)이다. 다른 자리면 `level`로 맞춘다.
- 그림은 `media`에. 높이를 맞춰야 하면 `className`으로 높이를 준다.

## 함께 지키는 화면 규칙

BTN-01 — `../ui-rules.md`
