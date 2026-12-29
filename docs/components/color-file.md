# Color Picker · File Upload

> 색 고르기와 파일 올리기.
> 가져오는 이름: `ColorPicker` · `DropZone` · `FileButton`. 속성의 뜻과 기본값은 `dist/color-picker.d.ts` · `dist/file-upload.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 정해진 색 가운데 하나(프로젝트 색 · 일정 색) | `ColorPicker` |
| 파일을 올린다 | `DropZone`과 `FileButton`을 함께 |

## 쓰는 법

```tsx
<ColorPicker label="프로젝트 색" value={color} onValueChange={setColor} />
<DropZone description="게시물에 첨부됩니다." onFiles={add}>
  <FileButton onFiles={add} multiple render={<Button variant="secondary">파일 선택</Button>} />
</DropZone>
```

## 규칙

- `ColorPicker`는 정해진 12색에서 고른다. 색을 지어내지 않는다. 일부만 쓰려면 `colors`.
- 끌어 놓는 자리(`DropZone`)만 두지 않는다. 누르는 버튼(`FileButton`)을 늘 함께 둔다 — 키보드와 터치에서도 올릴 수 있어야 한다.
- `DropZone`의 `children`이 평소에 보이는 내용이고, 파일을 끌고 들어올 때만 놓는 자리가 그 위에 뜬다. `description`에는 놓으면 어떻게 되는지.
- 받는 형식은 `FileButton`의 `accept`(".pdf,image/*")로 좁힌다.

## 함께 지키는 화면 규칙

A11Y-02 — `../ui-rules.md`
