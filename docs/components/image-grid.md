# Image Grid

> 올린 사진을 보이고, 끌어서 순서를 바꾼다.
> 가져오는 이름: `ImageGrid`. 속성의 뜻과 기본값은 `dist/image-grid.d.ts`.

## 언제 쓰나

| 하려는 일 | 쓰는 것 |
|---|---|
| 사진을 올리고 순서를 정한다(상품 · 게시물) | `ImageGrid` |
| 사진 말고 다른 파일 | `DropZone` · `FileButton`(`file-upload.md`) |

## 쓰는 법

```tsx
<ImageGrid label="상품 사진" images={photos} max={8} onReorder={setPhotos}
  onRemove={(photo) => remove(photo.id)} onAdd={(files) => upload(files)} />
```

## 규칙

- 끌어서 옮기기와 사진마다의 메뉴(앞으로 · 뒤로)가 함께 들어 있다. 끄는 라이브러리를 더하지 않는다.
- 첫 사진에 "대표"가 붙는다. 순서가 뜻이 없으면 `mainLabel=""`.
- `onReorder`는 새 차례의 배열을 준다. 저장은 화면이 한다.
- `name`은 화면 낭독기가 읽는 이름이다. 파일 이름이라도 넣는다.

## 함께 지키는 화면 규칙

A11Y-04 · RSP-02 — `../ui-rules.md`
