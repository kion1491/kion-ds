import { useState } from 'react';
import { Folder, Gift, Mail, Plus, Share2, Trash2, Users } from 'lucide-react';
import { AlertDialog, AppTile, Breadcrumb, Button, Dialog, DialogClose, EmojiCell, IconButton, List, ListItem, MessageField, Panel, Popover, PopoverClose, Tab, TabList, Tabs, TextField, toast, Tooltip, Truncate } from 'kion-ds';
import { Ex, type Part } from '../kit';
import { flag, play, select, text } from '../play';
import { nothing } from './sample';

/** 고치던 것이 있으면 닫기 전에 묻는다 */
function NewFolder({ onCreate }: { onCreate: (name: string) => void }) {
  const [open, setOpen] = useState(false);
  const [asking, setAsking] = useState(false);
  const [name, setName] = useState('');
  const [tried, setTried] = useState(false);
  const reset = () => { setOpen(false); setName(''); setTried(false); };
  return (
    <>
      <Dialog title="새 폴더 만들기" size="s" open={open} trigger={<Button><Plus />새 폴더</Button>}
        onOpenChange={(next, details) => { if (!next && name) { details.cancel(); setAsking(true); return; } setOpen(next); }}
        footer={<><DialogClose>취소</DialogClose><Button onClick={() => { setTried(true); if (name.trim()) { onCreate(name); reset(); } }}>만들기</Button></>}>
        <TextField label="폴더 이름" maxLength={20} showCount clearable value={name} onChange={(e) => setName(e.target.value)} error={tried && !name.trim() ? '이름이 비어 있습니다. 한 글자 이상 적어 주세요' : undefined} />
      </Dialog>
      <AlertDialog open={asking} onOpenChange={setAsking} title="적던 내용을 버릴까요?" description="닫으면 적은 이름이 사라집니다." confirmLabel="버리기" cancelLabel="계속 적기" danger onConfirm={() => { setAsking(false); reset(); }} />
    </>
  );
}
function Dialogs() {
  const [log, setLog] = useState('');
  const [step, setStep] = useState(1);
  return (
    <>
      <Ex title="입력 하나" note="고치던 것이 있으면 닫기 전에 묻는다"><NewFolder onCreate={(n) => setLog(`폴더 "${n}"을 만들었습니다`)} />{log && <p role="status" className="text-neutral-2">{log}</p>}</Ex>
      <Ex title="긴 본문" note="본문만 스크롤된다"><Dialog title="이용 안내" description="처음 쓰는 분을 위한 설명" size="m" trigger={<Button variant="secondary">긴 본문</Button>} footer={<DialogClose render={<Button>확인</Button>} />}><div className="flex flex-col gap-space-16">{Array.from({ length: 16 }, (_, i) => <p key={i}>{i + 1}. 본문만 스크롤되고 제목과 버튼은 그대로 있습니다. 아래에 내용이 더 있을 때만 버튼 위에 선이 보입니다.</p>)}</div></Dialog></Ex>
      <Ex title="단계" note="단계가 바뀌어도 크기는 그대로" code={'<Dialog title={step === 1 ? \'사람 고르기\' : \'권한 정하기\'} step={`${step}/2`} onBack={step === 2 ? () => setStep(1) : undefined}\n  footerAlign="between" footer={…}>…</Dialog>'}><Dialog title={step === 1 ? '사람 고르기' : '권한 정하기'} step={`${step}/2`} onBack={step === 2 ? () => setStep(1) : undefined} size="s" trigger={<Button variant="secondary">초대하기</Button>} onOpenChange={(o) => { if (o) setStep(1); }} footerAlign="between" footer={step === 1 ? <><DialogClose>취소</DialogClose><Button onClick={() => setStep(2)}>다음</Button></> : <><Button variant="secondary" onClick={() => setStep(1)}>이전</Button><DialogClose render={<Button>초대</Button>} /></>}><p>{step}단계 내용입니다.</p></Dialog></Ex>
    </>
  );
}
function Alerts() {
  const [log, setLog] = useState('아직 한 일이 없습니다');
  return <><Ex title="없애는 일" note="Promise를 돌려주면 끝날 때까지 버튼을 막는다"><AlertDialog title="업무를 삭제할까요?" description="삭제한 업무는 되돌릴 수 없습니다." confirmLabel="삭제" danger trigger={<Button variant="secondary"><Trash2 />업무 삭제</Button>} onConfirm={() => new Promise((r) => setTimeout(r, 700)).then(() => setLog('업무를 삭제했습니다'))} /><p role="status" className="text-neutral-2">{log}</p></Ex><Ex title="되돌릴 수 있는 일"><AlertDialog title="지금 배포할까요?" description="모든 사용자에게 바로 보입니다." confirmLabel="배포" trigger={<Button>배포하기</Button>} onConfirm={nothing} /></Ex></>;
}

const Sheet = ({ title, danger }: { title: string; danger?: boolean }) => <div className="surface-raised flex w-popover-s max-w-full flex-col gap-space-8 rounded-8 border border-neutral-1 p-space-12 shadow-2"><span className="text-caption-bold">{title}</span><span className="h-space-6 w-3/4 rounded-full bg-neutral-4" /><div className="flex justify-end gap-space-4 pt-space-4"><span className="h-space-16 w-space-32 rounded-2 border border-neutral-1" /><span className={`h-space-16 w-space-32 rounded-2 ${danger ? 'bg-danger-1' : 'bg-brand-1'}`} /></div></div>;
const Side = () => <div className="flex mock overflow-hidden rounded-6 border border-neutral-1 bg-neutral-2"><div className="flex flex-1 flex-col gap-space-8 p-space-10"><span className="h-space-6 rounded-full bg-neutral-4" /><span className="h-space-6 w-3/4 rounded-full bg-neutral-4" /><span className="h-space-6 rounded-full bg-neutral-4" /></div><div className="flex w-space-64 flex-col gap-space-6 border-s border-neutral-1 bg-neutral-1 p-space-8 shadow-2"><span className="text-caption-bold">상세</span><span className="h-space-6 rounded-full bg-neutral-3" /><span className="h-space-6 rounded-full bg-neutral-3" /></div></div>;

export const OVERLAY: Record<string, Part> = {
  tooltip: {
    thumb: <div className="flex flex-col items-center gap-space-8"><span className="rounded-4 bg-inverse-1 px-space-8 py-space-4 text-caption-regular text-inverse-1">참여한 사람만 봅니다</span><Button variant="secondary" tabIndex={-1}><Users />비공개</Button></div>,
    play: play({ content: text('프로젝트에 참여한 사람만 볼 수 있습니다', 'content'), side: select(['top', 'bottom', 'left', 'right'], 'top') }, (v) => <Tooltip {...v}><Button variant="secondary"><Users />비공개</Button></Tooltip>, { single: true }),
    Examples: () => <><Ex title="Icon Button은 이름을 스스로 띄운다"><IconButton label="공유"><Share2 /></IconButton><Tooltip content="프로젝트에 참여한 사람만 볼 수 있습니다"><Button variant="secondary"><Users />비공개</Button></Tooltip></Ex><Ex title="Truncate" note="잘렸을 때만 전체 글이 뜬다"><span className="flex w-space-120"><Truncate>잘렸을 때만 전체 글이 뜨는 아주 긴 이름</Truncate></span></Ex></>,
  },
  popover: {
    thumb: <Sheet title="이름 바꾸기" />,
    play: play({ size: select(['s', 'm', 'l'], 's'), side: select(['top', 'bottom', 'left', 'right'], 'bottom'), align: select(['start', 'center', 'end'], 'start'), closable: flag(true), footer: flag(true, '끝내는 버튼') }, ({ footer, ...v }) => <Popover title="이름 바꾸기" {...v} trigger={<Button variant="secondary">이름 바꾸기</Button>} footer={footer ? <><PopoverClose render={<Button variant="secondary">취소</Button>} /><PopoverClose render={<Button>저장</Button>} /></> : undefined}><TextField label="폴더 이름" defaultValue="새 폴더" /></Popover>, { single: true }),
    Examples: () => (
      <>
        <Ex title="짧게 고치기"><Popover title="이름 바꾸기" closable trigger={<Button variant="secondary">이름 바꾸기</Button>} footer={<><PopoverClose render={<Button variant="secondary">취소</Button>} /><PopoverClose render={<Button>저장</Button>} /></>}><TextField label="폴더 이름" defaultValue="새 폴더" /></Popover></Ex>
        <Ex title="Emoji Cell"><Popover title="이모지" hideTitle trigger={<Button variant="secondary">이모지</Button>}><div className="grid grid-cols-6">{['😀', '😂', '😍', '👍', '🎉', '🔥', '🙏', '👀', '✅', '💡', '🚀', '❤️'].map((e) => <EmojiCell key={e} label={e}>{e}</EmojiCell>)}</div></Popover></Ex>
        <Ex title="App Tile"><Popover title="바로가기" trigger={<Button variant="secondary">앱</Button>}><div className="grid grid-cols-3 justify-items-center"><AppTile icon={<Mail />}>메일</AppTile><AppTile icon={<Users />}>조직도</AppTile><AppTile icon={<Gift />}>복지몰</AppTile></div></Popover></Ex>
      </>
    ),
  },
  dialog: {
    thumb: <Sheet title="새 폴더 만들기" />,
    play: play({ size: select(['xs', 's', 'm', 'l', 'xl'], 's'), title: text('새 폴더 만들기', 'title'), description: flag(false, '설명'), step: flag(false, '단계'), footerAlign: select(['right', 'between'], 'right') }, ({ description, step, ...v }) => <Dialog {...v} description={description ? '프로젝트 안에서만 보입니다' : undefined} step={step ? '1/2' : undefined} trigger={<Button>창 열기</Button>} footer={<><DialogClose>취소</DialogClose><DialogClose render={<Button>만들기</Button>} /></>}><TextField label="폴더 이름" /></Dialog>, { single: true }),
    Examples: () => <Dialogs />,
  },
  'alert-dialog': {
    thumb: <Sheet title="삭제할까요?" danger />,
    play: play({ danger: flag(true), title: text('업무를 삭제할까요?', 'title'), description: text('삭제한 업무는 되돌릴 수 없습니다.', 'description'), confirmLabel: text('삭제', 'confirmLabel') }, (v) => <AlertDialog {...v} trigger={<Button variant="secondary">업무 삭제</Button>} onConfirm={nothing} />, { single: true }),
    Examples: () => <Alerts />,
  },
  panel: {
    thumb: <Side />,
    play: play({ size: select(['s', 'l'], 's'), push: flag(false), title: text('업무 상세', 'title'), bottom: flag(false, '댓글 필드(bottom)') }, ({ bottom, ...v }) => <Panel {...v} trigger={<Button>패널 열기</Button>} bottom={bottom ? <MessageField label="댓글" onSend={nothing} /> : undefined}><p>목록을 보며 함께 보는 내용입니다.</p></Panel>, { single: true }),
    Examples: () => (
      <>
        <Ex title="알림"><Panel title="알림" trigger={<Button variant="secondary">알림 패널</Button>} flush top={<Tabs defaultValue="all" size="m"><TabList label="알림 종류"><Tab value="all">전체</Tab><Tab value="me">언급</Tab></TabList></Tabs>}><List label="알림">{['댓글을 남겼습니다', '업무를 맡겼습니다', '마감이 내일입니다'].map((t, i) => <ListItem key={t} actor="김하늘" title={t} strong={i === 0} supporting="디자인 시스템 컴포넌트 옮기기" stack={{ top: `${i + 1}시간 전` }} onClick={nothing} />)}</List></Panel></Ex>
        <Ex title="상세와 댓글"><Panel size="l" title="업무 상세" header={<Breadcrumb items={[{ label: '디자인 시스템', color: 'blue', onClick: nothing }, { label: '컴포넌트', onClick: nothing }]} />} trigger={<Button variant="secondary">업무 상세</Button>} bottom={<MessageField label="댓글" onSend={nothing} />}><h3 className="text-heading-3-bold">컴포넌트 옮기기</h3><p className="mt-space-12">경로가 제목 자리에 보이고, 아래에는 댓글 필드가 붙어 있습니다.</p></Panel></Ex>
        <Ex title="본문이 비켜서기" note="push — 넓은 화면에서 목록을 가리지 않는다"><Panel push title="폴더" trigger={<Button variant="secondary"><Folder />비켜서는 패널</Button>}><p>본문이 왼쪽으로 줄어들었습니다.</p></Panel></Ex>
      </>
    ),
  },
  toast: {
    thumb: <div className="flex items-center gap-space-12 rounded-8 bg-inverse-1 px-space-16 py-space-10 text-caption-medium text-inverse-1">저장했습니다</div>,
    play: play({ message: text('업무를 보관했습니다', 'message'), error: flag(), action: flag(true, '행동(실행 취소)') }, ({ message, error, action }) => <Button variant="secondary" onClick={() => toast(message, { error, action: action ? { label: '실행 취소', onClick: () => toast('되돌렸습니다') } : undefined })}>토스트 띄우기</Button>, { single: true }),
    Examples: () => <Ex title="성공 · 오류 · 되돌리기" code={"toast('저장했습니다');\ntoast('저장하지 못했습니다. 다시 시도해 주세요', { error: true });\ntoast('업무를 보관했습니다', { action: { label: '실행 취소', onClick: undo } });"}><Button variant="secondary" onClick={() => toast('저장했습니다')}>성공</Button><Button variant="secondary" onClick={() => toast('저장하지 못했습니다. 다시 시도해 주세요', { error: true })}>오류</Button><Button variant="secondary" onClick={() => toast('업무를 보관했습니다', { action: { label: '실행 취소', onClick: () => toast('되돌렸습니다') } })}>행동 있음</Button></Ex>,
  },
};
