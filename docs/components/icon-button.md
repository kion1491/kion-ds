# Icon Button

> 아이콘만으로 뜻이 통하는 버튼과, 켜고 끄는 아이콘.
> 가져오는 이름: `IconButton` · `IconToggle`. 속성의 뜻과 기본값은 `dist/button.d.ts` · `dist/toggle.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 자리가 좁고 아이콘만으로 뜻이 통한다 | `IconButton` |
| 내 표시를 켜고 끈다(즐겨찾기 · 북마크 · 좋아요) | `IconToggle` |
| 뜻이 헷갈리는 아이콘 | 글자를 함께 둔 `Button`(`button.md`) |

## 쓰는 법

```tsx
<IconButton label="더보기" variant="ghost"><Ellipsis /></IconButton>
<IconButton label="알림" variant="ghost" badge={3}><Bell /></IconButton>
<IconToggle label="즐겨찾기" tone="favorite" pressed={starred} onPressedChange={setStarred}><Star /></IconToggle>
```

## 규칙

- `label`은 꼭 적는다 — 이름이자 스스로 띄우는 Tooltip이다. `Tooltip`으로 또 감싸지 않는다.
- `IconToggle`의 `label`은 켜져도 바꾸지 않는다("즐겨찾기"). 켜짐은 채운 그림으로 보인다 — 직접 채우지 않는다.
- 아이콘에 `size` · `strokeWidth` · `color`를 적지 않는다. 읽지 않은 수는 `badge`로.
- 줄마다 되풀이되면 `variant="ghost"`.

## 함께 지키는 화면 규칙

BTN-01 · A11Y-02 — `../ui-rules.md`
