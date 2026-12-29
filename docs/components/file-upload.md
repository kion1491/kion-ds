# File Upload

> 끌어 놓는 자리와 누르는 버튼을 함께 둔다.
> 가져오는 이름: `DropZone` · `FileButton`. 속성의 뜻과 기본값은 `dist/file-upload.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 파일을 올린다 | `DropZone`과 `FileButton`을 함께 |
| 사진을 올리고 순서를 정한다 | `ImageGrid`(`image-grid.md`) |

## 쓰는 법

```tsx
<DropZone description="게시물에 첨부됩니다." onFiles={add}>
  <FileButton onFiles={add} multiple render={<Button variant="secondary">파일 선택</Button>} />
</DropZone>
```

## 규칙

- 끌어 놓는 자리(`DropZone`)만 두지 않는다. 누르는 버튼(`FileButton`)을 늘 함께 둔다 — 키보드와 터치에서도 올릴 수 있어야 한다.
- `DropZone`의 `children`이 평소에 보이는 내용이고, 파일을 끌고 들어올 때만 놓는 자리가 그 위에 뜬다. `description`에는 놓으면 어떻게 되는지.
- 받는 형식은 `FileButton`의 `accept`(".pdf,image/*")로 좁힌다.
- 올리는 동안은 `ProgressBar`, 올린 파일은 `List`로 보인다.

## 함께 지키는 화면 규칙

A11Y-02 — `../ui-rules.md`
