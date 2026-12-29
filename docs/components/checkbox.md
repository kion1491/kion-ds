# Checkbox

> 여럿 고르기와, 저장을 눌러야 반영되는 켜고 끄기.
> 가져오는 이름: `Checkbox` · `CheckboxGroup`. 속성의 뜻과 기본값은 `dist/checkbox.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 여럿 고르기 | `CheckboxGroup` |
| 저장을 눌러야 반영되는 켜고 끄기 · 동의 | `Checkbox` |
| 켜면 바로 반영된다 | `Toggle`(`toggle.md`) |

## 쓰는 법

```tsx
<CheckboxGroup label="알림 종류" allValues={['댓글', '언급', '마감']} value={kinds} onValueChange={setKinds}>
  <Checkbox parent label="모두" /><Checkbox value="댓글" label="댓글" /><Checkbox value="언급" label="언급" /><Checkbox value="마감" label="마감" />
</CheckboxGroup>
<Checkbox label="약관에 동의합니다" checked={agree} onCheckedChange={setAgree} />
```

## 규칙

- 누르는 순간 반영되면 `Toggle`, 저장을 눌러야 반영되면 `Checkbox`. 한 폼 안에서 둘을 섞지 않는다.
- 표 · 목록 줄처럼 옆에 글이 없는 `Checkbox`에는 `label` 대신 `aria-label`("접근성 점검 선택").
- 전체 선택은 묶음에 `allValues`를 주고 맨 위에 `<Checkbox parent label="모두" />`. 일부만 골라진 모양은 스스로 된다.

## 함께 지키는 화면 규칙

FRM-02 · A11Y-02 — `../ui-rules.md`
