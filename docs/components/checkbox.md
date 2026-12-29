# Checkbox · Radio · Toggle

> 고르고, 켜고 끈다.
> 가져오는 이름: `Checkbox` · `CheckboxGroup` · `RadioGroup` · `Radio` · `Toggle` · `IconToggle` · `SegmentedControl`. 속성의 뜻과 기본값은 `dist/checkbox.d.ts` · `dist/radio.d.ts` · `dist/toggle.d.ts` · `dist/segmented-control.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 켜면 바로 반영된다 | `Toggle` |
| 저장을 눌러야 반영된다 · 여럿 고르기 | `Checkbox` · `CheckboxGroup` |
| 2~4개 가운데 하나 | `RadioGroup` · 보는 방식이면 `SegmentedControl` · 목록 거르기면 `ChipGroup`(`chip.md`) |
| 5개부터 하나 또는 여럿 | `Dropdown`(`dropdown.md`) |
| 내 표시를 켜고 끈다(즐겨찾기 · 북마크 · 좋아요) | `IconToggle` |

## 쓰는 법

```tsx
<CheckboxGroup label="알림 종류" allValues={['댓글', '언급', '마감']} value={kinds} onValueChange={setKinds}>
  <Checkbox parent label="모두" /><Checkbox value="댓글" label="댓글" /><Checkbox value="언급" label="언급" /><Checkbox value="마감" label="마감" />
</CheckboxGroup>
<RadioGroup label="공개 범위" value={scope} onValueChange={setScope}><Radio value="team">팀만</Radio><Radio value="all">모두</Radio></RadioGroup>
<ListItem title="메일 알림" toggle={<Toggle label="메일 알림" checked={on} onCheckedChange={setOn} />} />
<IconToggle label="즐겨찾기" tone="favorite" pressed={starred} onPressedChange={setStarred}><Star /></IconToggle>
<SegmentedControl label="보기" value={view} onValueChange={setView} options={[{ value: 'list', label: '목록', icon: <List /> }, { value: 'grid', label: '격자', icon: <LayoutGrid /> }]} />
```

## 규칙

- 누르는 순간 반영되면 `Toggle`, 저장을 눌러야 반영되면 `Checkbox`. 한 폼 안에서 둘을 섞지 않는다.
- `RadioGroup`은 둘에서 넷. 다섯부터는 `Dropdown`. 늘 하나가 골라져 있게 기본값을 준다.
- 표 · 목록 줄처럼 옆에 글이 없는 `Checkbox`에는 `label` 대신 `aria-label`("접근성 점검 선택").
- 전체 선택은 묶음에 `allValues`를 주고 맨 위에 `<Checkbox parent label="모두" />`. 일부만 골라진 모양은 스스로 된다.
- 설정 줄의 `Toggle`은 `ListItem`의 `toggle` 자리에 넣는다 — 줄 어디를 눌러도 켜고 꺼진다.
- `IconToggle`의 `label`은 켜져도 바꾸지 않는다("즐겨찾기"). 켜짐은 채운 그림으로 보인다 — 직접 채우지 않는다.
- `SegmentedControl`은 같은 내용을 보는 방식 2~5개. 다른 내용으로 가면 `Tabs`, 목록을 거르면 `ChipGroup`.

## 함께 지키는 화면 규칙

FRM-02 · A11Y-02 — `../ui-rules.md`
