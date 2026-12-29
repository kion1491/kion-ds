import { useState } from 'react';
import { ArrowUp, Bell, Bookmark, ChevronRight, Copy, Ellipsis, FileText, ListFilter, MessageSquare, Pencil, Plus, Search, Share2, Star, ThumbsUp, Trash2 } from 'lucide-react';
import { ActionBar, Button, ButtonGroup, FloatingButton, IconButton, IconToggle, LinkButton, List, ListItem, Menu, MenuCheckItem, MenuDivider, MenuItem, MenuRadioGroup, MenuRadioItem, MenuSection, MenuSub, SplitButton, toast } from 'kion-ds';
import { Ex, type Part } from '../kit';
import { flag, num, play, select, text } from '../play';
import { nothing } from './sample';

const SIZES = ['xs', 's', 'm', 'l', 'xl'] as const;
const VARIANTS = ['primary', 'secondary', 'ghost', 'danger'] as const;

function Menus() {
  const [on, setOn] = useState({ name: true, due: false });
  const [sort, setSort] = useState('new');
  return (
    <>
      <Ex title="하위 메뉴와 없애는 줄">
        <Menu trigger={<IconButton label="더보기"><Ellipsis /></IconButton>}>
          <MenuItem icon={<Pencil />} shortcut="E">이름 바꾸기</MenuItem><MenuItem icon={<Copy />}>복제</MenuItem>
          <MenuSub label="옮기기" icon={<FileText />}><MenuItem>디자인 시스템</MenuItem><MenuItem>홈페이지 개편</MenuItem></MenuSub>
          <MenuDivider /><MenuItem icon={<Trash2 />} danger onClick={() => toast('업무를 삭제했습니다')}>삭제</MenuItem>
        </Menu>
      </Ex>
      <Ex title="켜고 끄는 줄" note="눌러도 닫히지 않는다"><Menu trigger={<Button variant="secondary">보일 열</Button>}><MenuSection label="열"><MenuCheckItem checked={on.name} onCheckedChange={(name) => setOn({ ...on, name })}>담당자</MenuCheckItem><MenuCheckItem checked={on.due} onCheckedChange={(due) => setOn({ ...on, due })}>마감일</MenuCheckItem></MenuSection></Menu></Ex>
      <Ex title="하나 고르는 줄"><Menu trigger={<Button variant="secondary">정렬</Button>}><MenuRadioGroup label="정렬" value={sort} onValueChange={setSort}><MenuRadioItem value="new">최근 순</MenuRadioItem><MenuRadioItem value="name">이름 순</MenuRadioItem></MenuRadioGroup></Menu></Ex>
    </>
  );
}
function Picked() {
  const [picked, setPicked] = useState(3);
  return <Ex title="여럿을 골랐을 때" note="× 를 누르면 모두 풀린다. count가 0이면 숨는다">{picked ? <ActionBar inline count={picked} onClear={() => setPicked(0)}><Button variant="ghost">담당자 변경</Button><Button variant="ghost">상태 변경</Button><Button variant="ghost">삭제</Button></ActionBar> : <Button variant="secondary" onClick={() => setPicked(3)}>세 개 고르기</Button>}</Ex>;
}
const MenuThumb = () => <div className="surface-raised flex w-space-120 flex-col rounded-8 border border-neutral-1 p-space-4 text-caption-regular shadow-2"><span className="rounded-4 bg-neutral-1-hover px-space-8 py-space-4">이름 바꾸기</span><span className="px-space-8 py-space-4">복제</span><span className="px-space-8 py-space-4 text-danger-1">삭제</span></div>;

export const ACTION: Record<string, Part> = {
  button: {
    play: play({ variant: select(VARIANTS, 'primary'), size: select(SIZES, 'm'), children: text('저장', '글자'), icon: flag(false, '아이콘'), disabled: flag() }, ({ icon, children, ...v }) => <Button {...v}>{icon && <Plus />}{children}</Button>),
    Examples: () => (
      <>
        <Ex title="위계"><Button>저장</Button><Button variant="secondary">취소</Button><Button variant="ghost">수정</Button><Button variant="danger">삭제</Button></Ex>
        <Ex title="모양과 크기" note="크기 다섯 × 모양 넷" block><div className="flex flex-col gap-space-12">{VARIANTS.map((v) => <div key={v} className="flex flex-wrap items-center gap-space-12">{SIZES.map((s) => <Button key={s} variant={v} size={s}>버튼</Button>)}</div>)}</div></Ex>
        <Ex title="아이콘" note="글자 앞에. 다음으로 넘어가는 뜻일 때만 뒤에"><Button variant="secondary"><ListFilter />필터</Button><Button><Plus />업무 추가</Button><Button>다음<ChevronRight /></Button></Ex>
        <Ex title="쓸 수 없음"><Button disabled>저장</Button><Button variant="secondary" disabled>취소</Button><Button variant="ghost" disabled>수정</Button><Button variant="danger" disabled>삭제</Button></Ex>
        <Ex title="링크로" note="모양은 버튼, 하는 일은 옮겨 가기"><Button variant="secondary" render={<a href="#/components/button" />}>버튼 문서로</Button></Ex>
        <Ex title="Button Group" note="크기를 묶음에 한 번만 적는다"><ButtonGroup size="s"><Button variant="secondary">취소</Button><Button>저장</Button></ButtonGroup><ButtonGroup size="l"><Button variant="secondary">취소</Button><Button>저장</Button></ButtonGroup></Ex>
        <Ex title="Button Group — 폭 채우기" block><ButtonGroup align="fill" size="l"><Button variant="secondary">취소</Button><Button>저장</Button></ButtonGroup></Ex>
        <Ex title="Link Button" note="글 속에서 누른다"><p>자세한 내용은 <LinkButton>이용 안내</LinkButton>에서 봅니다.</p><LinkButton variant="neutral" size="s">신고하기</LinkButton></Ex>
      </>
    ),
  },
  'icon-button': {
    play: play({ variant: select(['outline', 'ghost'], 'outline'), size: select(SIZES, 'm'), badge: num(0, 0, 1200, 'badge'), disabled: flag() }, ({ badge, ...v }) => <IconButton label="알림" {...v} badge={badge || undefined}><Bell /></IconButton>),
    Examples: () => (
      <>
        <Ex title="크기">{SIZES.map((s) => <IconButton key={s} size={s} label="더보기"><Ellipsis /></IconButton>)}</Ex>
        <Ex title="줄 안에서" note="여럿을 나란히 둘 때는 ghost"><ButtonGroup size="s"><IconButton variant="ghost" label="검색"><Search /></IconButton><IconButton variant="ghost" label="공유"><Share2 /></IconButton><IconButton variant="ghost" label="이름 바꾸기"><Pencil /></IconButton></ButtonGroup></Ex>
        <Ex title="읽지 않은 수"><IconButton label="알림" badge={3}><Bell /></IconButton><IconButton label="댓글" variant="ghost" badge={1200}><MessageSquare /></IconButton><IconButton label="삭제" disabled><Trash2 /></IconButton></Ex>
        <Ex title="Icon Toggle" note="켜면 그림이 채워진다"><IconToggle label="즐겨찾기" tone="favorite" defaultPressed><Star /></IconToggle><IconToggle label="북마크"><Bookmark /></IconToggle><IconToggle label="좋아요" defaultPressed><ThumbsUp /></IconToggle></Ex>
      </>
    ),
  },
  'split-button': {
    play: play({ variant: select(['primary', 'secondary'], 'primary'), size: select(['s', 'm', 'l'], 'm'), icon: flag(true, '아이콘'), disabled: flag() }, ({ icon, ...v }) => <SplitButton {...v} menuLabel="다른 추가 동작" menu={<><MenuItem>여러 업무 추가</MenuItem><MenuItem>엑셀로 추가</MenuItem></>}>{icon && <Plus />}업무 추가</SplitButton>),
    Examples: () => <Ex title="저장과 임시 저장"><SplitButton variant="secondary" size="s" menuLabel="다른 저장 동작" menu={<MenuItem>임시 저장</MenuItem>}>저장</SplitButton><SplitButton menuLabel="다른 보내기" menu={<><MenuItem>예약해서 보내기</MenuItem><MenuItem>나에게 먼저 보내기</MenuItem></>}>보내기</SplitButton></Ex>,
  },
  'floating-button': {
    play: play({ size: select(['l', 'xl'], 'l'), strong: flag(true), extended: flag(false), label: text('새 업무', 'label') }, (v) => <FloatingButton {...v} icon={<Plus />} />),
    Examples: () => <><Ex title="맨 위로 · 채팅 · 새 글"><FloatingButton label="맨 위로" icon={<ArrowUp />} /><FloatingButton label="채팅" icon={<MessageSquare />} strong size="xl" /><FloatingButton label="새 글 3개" icon={<Bell />} extended strong /></Ex><Ex title="화면 구석에 두기" note="fixed를 주면 화면의 오른쪽 아래에 붙고, Page가 마지막 줄이 가리지 않게 자리를 비운다" code={'<Page title="받은 업무">\n  …\n  <FloatingButton fixed strong label="새 업무" icon={<Plus />} />\n</Page>'}><p className="text-neutral-2">이 예시는 자리에 놓인 모양만 보인다.</p><FloatingButton strong label="새 업무" icon={<Plus />} /></Ex></>,
  },
  'action-bar': {
    small: true,
    play: play({ count: num(3, 1, 99, 'count'), actions: select([1, 2, 3], 3, '버튼 수') }, ({ count, actions }) => <ActionBar inline count={count} onClear={nothing}>{['담당자 변경', '상태 변경', '삭제'].slice(0, actions).map((t) => <Button key={t} variant="ghost">{t}</Button>)}</ActionBar>, { single: true }),
    Examples: () => <Picked />,
  },
  menu: {
    thumb: <MenuThumb />,
    play: play({ side: select(['top', 'bottom', 'left', 'right'], 'bottom'), align: select(['start', 'center', 'end'], 'start'), icons: flag(true, '아이콘'), danger: flag(true, '없애는 줄') }, ({ side, align, icons, danger }) => <Menu side={side} align={align} trigger={<Button variant="secondary">메뉴 열기</Button>}><MenuItem icon={icons ? <Pencil /> : undefined}>이름 바꾸기</MenuItem><MenuItem icon={icons ? <Copy /> : undefined}>복제</MenuItem>{danger && <MenuDivider />}{danger && <MenuItem icon={icons ? <Trash2 /> : undefined} danger>삭제</MenuItem>}</Menu>, { single: true }),
    Examples: () => <><Menus /><Ex title="줄 끝의 더보기" block><List label="파일" padding="inset"><ListItem title="회의록.docx" leading={<FileText />} trailing={<Menu trigger={<IconButton label="회의록.docx 더보기" variant="ghost"><Ellipsis /></IconButton>}><MenuItem>내려받기</MenuItem></Menu>} /></List></Ex></>,
  },
};
