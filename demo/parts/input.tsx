import { useState } from 'react';
import { AtSign, Eye, EyeOff, FileText, Folder, Paperclip, Search } from 'lucide-react';
import { Avatar, Button, ColorPicker, DateField, DateRangeField, Dropdown, DropZone, ExpandableSearch, FileButton, IconButton, ImageGrid, InlineDateField, InlineDropdown, InlineTextField, MessageField, NumberField, SearchField, StatusTag, TextArea, TextField, TimeField, type GridImage } from 'kion-ds';
import { Box, Ex, type Part } from '../kit';
import { flag, num, play, select, text } from '../play';
import { nothing, PEOPLE, PHOTOS, STATUS } from './sample';

const SIZES = ['s', 'm', 'l', 'xl'] as const;

function Password() {
  const [show, setShow] = useState(false);
  return <TextField label="비밀번호" type={show ? 'text' : 'password'} className="w-full" trailing={<IconButton label={show ? '비밀번호 숨기기' : '비밀번호 보기'} variant="ghost" size="xs" onClick={() => setShow(!show)}>{show ? <EyeOff /> : <Eye />}</IconButton>} />;
}
function Email() {
  const [value, setValue] = useState('haneul@');
  const ok = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value);
  return <TextField label="이메일" placeholder="name@company.com" icon={<AtSign />} clearable className="w-full" value={value} onChange={(e) => setValue(e.target.value)} help="업무 알림을 받을 주소" error={value && !ok ? '이메일 형식이 아닙니다. name@company.com처럼 적어 주세요' : undefined} success={ok ? '사용할 수 있는 주소입니다' : undefined} />;
}
function Comments() {
  const [messages, setMessages] = useState<string[]>([]);
  return <Ex title="댓글" note="Enter로 보내고 Shift+Enter로 줄을 바꾼다" code={'<MessageField label="댓글" avatar={<Avatar size="l" />} hideSend onSend={(text) => add(text)}\n  actions={<IconButton label="파일 첨부" variant="ghost"><Paperclip /></IconButton>} />'}><Box wide><ul>{messages.map((m, i) => <li key={i} className="pb-space-8 whitespace-pre-wrap">{m}</li>)}</ul><MessageField label="댓글" avatar={<Avatar size="l" />} actions={<IconButton label="파일 첨부" variant="ghost"><Paperclip /></IconButton>} onSend={(t) => setMessages([...messages, t])} /></Box></Ex>;
}
function Upload() {
  const [files, setFiles] = useState<string[]>([]);
  const add = (f: File[]) => setFiles(f.map((x) => x.name));
  return <Ex title="끌어 놓는 자리와 버튼" note="키보드와 터치에서도 올릴 수 있게 둘을 함께" block><DropZone description="게시물에 첨부됩니다." onFiles={add}><div className="flex flex-col items-center justify-center gap-space-12 rounded-8 border border-dashed border-neutral-1 py-space-32 text-neutral-3"><FileText className="size-space-32" /><p>{files.length ? files.join(', ') : '파일을 끌어다 놓거나 직접 고르세요.'}</p><FileButton onFiles={add} multiple render={<Button variant="secondary" size="s">파일 선택</Button>} /></div></DropZone></Ex>;
}
export function Photos() {
  const [images, setImages] = useState<GridImage[]>(PHOTOS);
  return <Ex title="끌어서 순서 바꾸기" note="첫 사진이 대표다. 사진마다 있는 메뉴로도 옮긴다" block code={'<ImageGrid label="상품 사진" images={images} onReorder={setImages} max={8}\n  onRemove={(image) => setImages(images.filter((x) => x.id !== image.id))} onAdd={upload} />'}><ImageGrid label="상품 사진" images={images} onReorder={setImages} onRemove={(x) => setImages(images.filter((i) => i.id !== x.id))} onAdd={(f) => setImages([...images, ...f.map((x, i) => ({ id: `${Date.now()}${i}`, name: x.name, src: URL.createObjectURL(x) }))])} max={8} /></Ex>;
}

const field = { size: select(SIZES, 'm'), error: flag(false, '오류'), disabled: flag() };

export const INPUT: Record<string, Part> = {
  'text-field': {
    play: play({ label: text('업무명', 'label'), size: select(SIZES, 'm'), icon: flag(false, '앞 아이콘'), help: flag(false, '도움말'), error: flag(false, '오류'), optional: flag(), hideLabel: flag(), disabled: flag() }, ({ icon, help, error, ...v }) => <TextField {...v} icon={icon ? <Folder /> : undefined} help={help ? '프로젝트 안에서 겹치지 않는 이름' : undefined} error={error ? '이름이 비어 있습니다. 한 글자 이상 적어 주세요' : undefined} className="w-popover-m max-w-full" />),
    Examples: () => (
      <>
        <Ex title="도움말 · 글자 수 · 지우기" block><div className="grid gap-space-24 md:grid-cols-2"><TextField label="업무명" help="프로젝트 안에서 겹치지 않는 이름" maxLength={50} showCount /><TextField label="담당자" optional defaultValue="김하늘" clearable /><TextField label="프로젝트" defaultValue="디자인 시스템" disabled icon={<Folder />} /><TextField label="검색어" hideLabel icon={<Search />} clearable className="self-end" /></div></Ex>
        <Ex title="적는 동안 알려 주기" note="왜 안 되는지와 어떻게 고치는지를 함께" code={'<TextField label="이메일" value={value} onChange={(e) => setValue(e.target.value)} help="업무 알림을 받을 주소"\n  error={bad ? \'이메일 형식이 아닙니다. name@company.com처럼 적어 주세요\' : undefined} success={ok ? \'사용할 수 있는 주소입니다\' : undefined} />'}><Box><Email /></Box></Ex>
        <Ex title="비밀번호 보기" code={'<TextField label="비밀번호" type={show ? \'text\' : \'password\'}\n  trailing={<IconButton label="비밀번호 보기" variant="ghost" size="xs" onClick={toggle}><Eye /></IconButton>} />'}><Box><Password /></Box></Ex>
        <Ex title="크기와 레이블 자리" block><div className="grid items-end gap-space-24 md:grid-cols-2">{SIZES.map((s) => <TextField key={s} label={`크기 ${s}`} size={s} />)}<TextField label="옆 배치" labelPosition="side" size="l" /></div></Ex>
        <Ex title="Inline Text Field" note="평소에는 글처럼 보이고, 올리거나 포커스하면 테두리가 보인다"><Box><InlineTextField label="업무명" defaultValue="마우스를 올리면 테두리가 보인다" /></Box></Ex>
      </>
    ),
  },
  'text-area': {
    play: play({ help: flag(false, '도움말'), showCount: flag(true), error: flag(false, '오류'), optional: flag(), disabled: flag() }, ({ help, error, ...v }) => <TextArea label="설명" {...v} maxLength={200} help={help ? '적는 만큼 늘어난다' : undefined} error={error ? '설명이 비어 있습니다. 한 줄 이상 적어 주세요' : undefined} className="w-popover-m max-w-full" />),
    Examples: () => <Ex title="도움말과 오류" block><div className="grid gap-space-24 md:grid-cols-2"><TextArea label="설명" optional maxLength={200} showCount help="적는 만큼 늘어난다" /><TextArea label="반려 사유" error="사유가 비어 있습니다. 왜 반려하는지 적어 주세요" /></div></Ex>,
  },
  'search-field': {
    play: play({ size: select(SIZES, 'm'), value: text('디자인', '적힌 글'), disabled: flag() }, ({ value, ...v }) => <SearchField key={value} label="업무 검색" {...v} defaultValue={value} className="w-popover-s max-w-full" />),
    Examples: () => <><Ex title="Search Field" note="Esc는 적은 값만 지운다"><Box><SearchField label="업무 검색" defaultValue="디자인" /></Box></Ex><Ex title="Expandable Search" note="자리가 좁으면 아이콘에서 펼친다"><ExpandableSearch label="파일 검색" /></Ex></>,
  },
  'message-field': {
    small: true,
    play: play({ avatar: flag(false, '사진'), actions: flag(true, '첨부 버튼'), hideSend: flag(false), disabled: flag() }, ({ avatar, actions, ...v }) => <MessageField label="메시지" {...v} avatar={avatar ? <Avatar size="l" /> : undefined} actions={actions ? <IconButton label="파일 첨부" variant="ghost"><Paperclip /></IconButton> : undefined} onSend={nothing} />, { wide: true }),
    Examples: () => <Comments />,
  },
  'number-field': {
    play: play({ size: select(['m', 'l', 'xl'], 'm'), unit: text('명', 'unit'), min: num(1, 0, 10, 'min'), max: num(20, 5, 100, 'max'), step: select([1, 5, 10], 1), hideButtons: flag(), error: flag(false, '오류'), disabled: flag() }, ({ error, unit, ...v }) => <NumberField label="인원" {...v} unit={unit || undefined} defaultValue={4} error={error ? '20명까지 들어갑니다. 줄여 주세요' : undefined} />),
    Examples: () => <><Ex title="수량 · 인원 · 금액"><NumberField label="수량" defaultValue={2} min={1} max={10} unit="개" /><NumberField label="할인" defaultValue={10} min={0} max={100} step={5} unit="%" /><NumberField label="목표 금액" defaultValue={1200000} step={10000} unit="원" hideButtons /></Ex><Ex title="크기"><NumberField label="m" defaultValue={1} /><NumberField label="l" size="l" defaultValue={1} /><NumberField label="xl" size="xl" defaultValue={1} /></Ex></>,
  },
  dropdown: {
    play: play({ size: select(SIZES, 'm'), multiple: flag(false), clearable: flag(true), icon: flag(false, '앞 아이콘'), error: flag(false, '오류'), disabled: flag() }, ({ multiple, icon, error, ...v }) => { const rest = { ...v, icon: icon ? <AtSign /> : undefined, error: error ? '담당자를 골라 주세요' : undefined, className: 'w-popover-s max-w-full' }; return multiple ? <Dropdown key="m" label="담당자" options={PEOPLE} multiple defaultValue={['김하늘', '박서준']} {...rest} /> : <Dropdown key="s" label="담당자" options={PEOPLE} defaultValue="김하늘" {...rest} />; }),
    Examples: () => (
      <>
        <Ex title="하나 · 여럿 · 묶음" block><div className="grid gap-space-24 md:grid-cols-3"><Dropdown label="담당자" options={PEOPLE} clearable defaultValue="이도윤" /><Dropdown label="참조" multiple options={PEOPLE} defaultValue={['김하늘', '박서준']} /><Dropdown label="묶음" icon={<AtSign />} options={[{ label: '디자인팀', options: PEOPLE.slice(0, 3) }, { label: '개발팀', options: PEOPLE.slice(3) }]} /></div></Ex>
        <Ex title="상태" block><div className="grid gap-space-24 md:grid-cols-3"><Dropdown label="오류" options={STATUS} error="상태를 골라 주세요" /><Dropdown label="쓸 수 없음" options={STATUS} disabled /><Dropdown label="작게" options={STATUS} size="s" /></div></Ex>
        <Ex title="Inline Dropdown" note="표 · 상세 줄 안에서 바로 고친다"><InlineDropdown label="상태" options={STATUS} defaultValue="doing" /><StatusTag color="green">진행</StatusTag></Ex>
      </>
    ),
  },
  'date-field': {
    play: play({ min: flag(false, '고를 수 있는 날 제한'), footer: flag(false, '시각도 함께'), error: flag(false, '오류'), required: flag(), disabled: flag() }, ({ min, footer, error, ...v }) => <DateField label="마감일" {...v} defaultValue="2026-12-29" min={min ? '2026-12-10' : undefined} footer={footer ? <TimeField label="시각" labelPosition="side" defaultValue="14:00" /> : undefined} error={error ? '지난 날입니다. 오늘 이후로 골라 주세요' : undefined} className="w-popover-s max-w-full" />),
    Examples: () => (
      <>
        <Ex title="하루" block><div className="grid gap-space-24 md:grid-cols-2"><DateField label="마감일" defaultValue="2026-12-29" /><DateField label="시작일" min="2026-12-10" help="12월 10일부터 고를 수 있다" /><DateField label="회의" defaultValue="2026-12-30" footer={<TimeField label="시각" labelPosition="side" defaultValue="14:00" />} /><DateField label="오류" error="지난 날입니다. 오늘 이후로 골라 주세요" defaultValue="2026-01-02" /></div></Ex>
        <Ex title="Date Range Field" note="시작과 끝을 한 달력에서"><DateRangeField label="휴가 기간" defaultValue={{ start: '2026-12-24', end: '2026-12-31' }} /></Ex>
        <Ex title="Inline Date Field"><InlineDateField label="마감일" defaultValue="2026-12-29" /></Ex>
      </>
    ),
  },
  'time-field': {
    play: play({ size: select(['m', 'xl'], 'm'), error: field.error, disabled: field.disabled }, ({ error, ...v }) => <TimeField label="알림 시각" {...v} defaultValue="09:30" error={error ? '근무 시간 밖입니다. 9시 이후로 골라 주세요' : undefined} className="w-popover-s max-w-full" />),
    Examples: () => <Ex title="적거나 고르기" note="930이라고 적으면 09:30이 된다"><TimeField label="알림 시각" defaultValue="09:30" /><TimeField label="끝나는 시각" /></Ex>,
  },
  'color-picker': {
    play: play({ some: flag(false, '일부만(colors)') }, ({ some }) => <ColorPicker label="프로젝트 색" defaultValue="blue" colors={some ? ['red', 'orange', 'green', 'blue', 'purple'] : undefined} />),
    Examples: () => <Ex title="정해진 색에서"><ColorPicker label="프로젝트 색" defaultValue="mint" /></Ex>,
  },
  'file-upload': {
    small: true,
    play: play({ size: select(['s', 'm'], 'm'), disabled: flag() }, (v) => <DropZone {...v} onFiles={nothing}><div className="flex flex-col items-center gap-space-12 rounded-8 border border-dashed border-neutral-1 py-space-32 text-neutral-3"><p>파일을 끌어다 놓거나 직접 고르세요.</p><FileButton onFiles={nothing} render={<Button variant="secondary" size="s">파일 선택</Button>} /></div></DropZone>, { wide: true, single: true }),
    Examples: () => <><Upload /><Ex title="버튼만" note="받는 형식을 좁힌다 — accept"><FileButton accept=".pdf,image/*" onFiles={nothing} render={<Button variant="secondary"><Paperclip />PDF · 그림 첨부</Button>} /></Ex></>,
  },
  'image-grid': {
    small: true,
    play: play({ count: select([1, 2, 3, 4], 3, '사진 수'), sort: flag(true, '순서 바꾸기'), add: flag(true, '더하기'), mainLabel: text('대표', 'mainLabel') }, ({ count, sort, add, mainLabel }) => <ImageGrid key={count} label="상품 사진" images={PHOTOS.slice(0, count)} mainLabel={mainLabel} max={8} onReorder={sort ? nothing : undefined} onAdd={add ? nothing : undefined} onRemove={nothing} />, { wide: true, single: true }),
    Examples: () => <Photos />,
  },
};
