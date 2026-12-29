import { useState } from 'react';
import { AtSign, ChevronRight, Ellipsis, Eye, EyeOff, Folder, ListFilter, Plus, Search, Trash2 } from 'lucide-react';
import { AlertDialog, Button, ButtonGroup, Dialog, DialogClose, IconButton, TextField } from 'kion-ds';
import { Row, Section } from './kit';

const SIZES = ['xs', 's', 'm', 'l', 'xl'] as const;

function Password() {
  const [show, setShow] = useState(false);
  return (
    <TextField
      label="비밀번호"
      type={show ? 'text' : 'password'}
      className="w-full"
      trailing={<IconButton label={show ? '비밀번호 숨기기' : '비밀번호 보기'} variant="ghost" size="xs" onClick={() => setShow(!show)}>{show ? <EyeOff /> : <Eye />}</IconButton>}
    />
  );
}

function Email() {
  const [value, setValue] = useState('haneul@');
  const ok = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value);
  return (
    <TextField
      label="이메일" placeholder="name@company.com" icon={<AtSign />} clearable className="w-full"
      value={value} onChange={(e) => setValue(e.target.value)}
      help="업무 알림을 받을 주소" error={value && !ok ? '이메일 형식이 아닙니다. name@company.com처럼 적어 주세요' : undefined} success={ok ? '사용할 수 있는 주소입니다' : undefined}
    />
  );
}

/** 고치던 것이 있으면 닫기 전에 묻는다 */
function NewFolder({ onCreate }: { onCreate: (name: string) => void }) {
  const [open, setOpen] = useState(false);
  const [asking, setAsking] = useState(false);
  const [name, setName] = useState('');
  const [tried, setTried] = useState(false);
  const reset = () => { setOpen(false); setName(''); setTried(false); };
  return (
    <>
      <Dialog
        title="새 폴더 만들기" size="s" open={open}
        trigger={<Button><Plus />새 폴더</Button>}
        onOpenChange={(next, details) => {
          if (!next && name) { details.cancel(); setAsking(true); return; }
          setOpen(next);
        }}
        footer={<>
          <DialogClose>취소</DialogClose>
          <Button onClick={() => { setTried(true); if (name.trim()) { onCreate(name); reset(); } }}>만들기</Button>
        </>}
      >
        <TextField label="폴더 이름" maxLength={20} showCount clearable value={name} onChange={(e) => setName(e.target.value)} error={tried && !name.trim() ? '폴더 이름이 비어 있습니다. 한 글자 이상 적어 주세요' : undefined} />
      </Dialog>
      <AlertDialog title="쓰던 내용을 두고 나갈까요?" description="적은 폴더 이름은 저장되지 않습니다." confirmLabel="나가기" danger open={asking} onOpenChange={setAsking} onConfirm={() => { setAsking(false); reset(); }} />
    </>
  );
}

export function Basic() {
  const [log, setLog] = useState('아직 한 일이 없습니다');
  return (
    <>
      <Section title="Button" note="행동을 시작하는 버튼. 묶음에 넣으면 크기를 묶음이 정한다.">
        <Row name="위계"><Button>저장</Button><Button variant="secondary">취소</Button><Button variant="ghost">수정</Button><Button variant="danger">삭제</Button></Row>
        <Row name="크기">{SIZES.map((s) => <Button key={s} size={s}>버튼</Button>)}</Row>
        <Row name="아이콘"><Button variant="secondary"><ListFilter />필터</Button><Button><Plus />업무 추가</Button><Button>다음<ChevronRight /></Button></Row>
        <Row name="쓸 수 없음"><Button disabled>저장</Button><Button variant="secondary" disabled>취소</Button><Button variant="ghost" disabled>수정</Button></Row>
        <Row name="Icon Button">{SIZES.map((s) => <IconButton key={s} size={s} label="더보기"><Ellipsis /></IconButton>)}<IconButton variant="ghost" label="검색"><Search /></IconButton><IconButton label="삭제" disabled><Trash2 /></IconButton></Row>
        <Row name="링크로"><Button variant="secondary" render={<a href="#top" />}>위로 가기</Button></Row>
        <Row name="묶음"><ButtonGroup size="s"><Button variant="secondary">취소</Button><Button>저장</Button></ButtonGroup><ButtonGroup size="l"><Button variant="secondary">취소</Button><Button>저장</Button></ButtonGroup></Row>
      </Section>

      <Section title="Text Field" note="레이블을 안 적으면 타입 오류가 난다. 안내 글을 비우면 레이블로 채운다.">
        <div className="grid gap-space-24 md:grid-cols-2">
          <TextField label="업무명" help="프로젝트 안에서 겹치지 않는 이름" maxLength={50} showCount />
          <Email />
          <Password />
          <TextField label="담당자" optional defaultValue="김하늘" clearable />
          <TextField label="프로젝트" defaultValue="디자인 시스템" disabled icon={<Folder />} />
          <TextField label="검색어" hideLabel icon={<Search />} clearable className="self-end" />
          <TextField label="작게" size="s" />
          <TextField label="옆 배치" labelPosition="side" size="l" />
        </div>
      </Section>

      <Section title="Dialog" note="Dialog는 뒤 화면을 막지 않고, Alert Dialog는 답할 때까지 막는다.">
        <Row name="Dialog">
          <NewFolder onCreate={(n) => setLog(`폴더 "${n}"을 만들었습니다`)} />
          <Dialog title="이용 안내" description="처음 쓰는 분을 위한 설명" size="m" trigger={<Button variant="secondary">긴 본문</Button>} footer={<DialogClose render={<Button>확인</Button>} />}>
            <div className="flex flex-col gap-space-16">{Array.from({ length: 16 }, (_, i) => <p key={i}>{i + 1}. 본문만 스크롤되고 제목과 버튼은 그대로 있습니다. 아래에 내용이 더 있을 때만 버튼 위에 선이 보입니다.</p>)}</div>
          </Dialog>
        </Row>
        <Row name="Alert Dialog">
          <AlertDialog title="업무를 삭제할까요?" description="삭제한 업무는 되돌릴 수 없습니다." confirmLabel="삭제" danger trigger={<Button variant="secondary"><Trash2 />업무 삭제</Button>} onConfirm={() => new Promise((r) => setTimeout(r, 700)).then(() => setLog('업무를 삭제했습니다'))} />
        </Row>
        <p role="status" className="rounded-8 bg-neutral-2 p-space-16 text-neutral-2">{log}</p>
      </Section>
    </>
  );
}
