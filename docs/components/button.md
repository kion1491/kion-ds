# Button

> 행동을 시작하는 버튼. 묶음에 넣으면 크기를 묶음이 정한다.
> 가져오는 이름: `Button` · `IconButton` · `LinkButton` · `ButtonGroup`. 속성의 뜻과 기본값은 `dist/button.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 행동을 시작한다 | `Button` |
| 자리가 좁고 아이콘만으로 뜻이 통한다 | `IconButton` · 켜고 끄면 `IconToggle`(`checkbox.md`) |
| 버튼을 둘 이상 놓는다 | `ButtonGroup` |
| 글 속에서 누른다 | `LinkButton` |

## 쓰는 법

```tsx
<ButtonGroup>
  <Button variant="secondary">취소</Button>
  <Button><Plus />업무 추가</Button>
</ButtonGroup>
<Button variant="secondary" render={<Link href="/projects/new" />}>새 프로젝트</Button>
<IconButton label="더보기" variant="ghost"><Ellipsis /></IconButton>
<p>자세한 내용은 <LinkButton>이용 안내</LinkButton>에서 봅니다.</p>
```

## 규칙

- 주요 버튼(`primary`)은 한 묶음에 하나. 한 화면에 둘 이상은 피한다. 나머지는 `secondary`, 되풀이되는 행동은 `ghost`.
- `danger`는 없애거나 떠나는 행동을 확정하는 버튼에만. 삭제를 처음 누르는 버튼은 `ghost`나 `secondary`로 두고 `AlertDialog`로 묻는다.
- 취소가 왼쪽, 주요가 오른쪽 끝. `align="left"`와 `center`에서는 주요가 먼저.
- 글자는 하는 일의 동사("저장" · "삭제"). "확인"은 알림을 닫을 때만.
- 크기는 묶음에 한 번만 적는다. 기본 `m`, 창의 끝내는 버튼 `l`, 목록 줄 안 `xs`.
- 아이콘은 글자 앞에 뜻을 보탤 때, 뒤에는 다음 단계로 갈 때(`<Button>다음<ChevronRight /></Button>`).
- `IconButton`의 `label`은 꼭 적는다 — 이름이자 스스로 띄우는 Tooltip이다. 뜻이 헷갈리는 아이콘이면 글자를 함께 둔 `Button`.
- 다른 화면으로 옮겨 가는 버튼은 `render={<a href="…" />}` · `render={<Link href="…" />}`. `onClick`으로 주소를 바꾸지 않는다.

## 함께 지키는 화면 규칙

BTN-01 · BTN-02 · BTN-04 · FBK-01 — `../ui-rules.md`
