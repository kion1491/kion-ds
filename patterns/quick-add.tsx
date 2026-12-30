'use client';
// 창에서 만들기 — 만들기 · 입력
// 언제: 목록을 떠나지 않고 필드 서넛으로 하나를 만든다
// 짜임: 목록 화면의 주요 버튼 → Dialog size="m" → Form, 적던 것이 있으면 AlertDialog로 묻고 닫는다
// 바꿀 것: 필드, 만들기가 하는 일(save). defaultOpen은 미리 볼 때만 쓴다
// 틀: AppShell 안에
import { useRef, useState } from 'react';
import { Plus, SquareCheck } from 'lucide-react';
import {
  AlertDialog, Button, DateField, Dialog, DialogClose, Dropdown, Form, FormRow, LeadingTile, List, ListItem, Meta, Page, TextArea, TextField, toast,
} from 'kion-ds';

type Task = { id: number; name: string; owner: string; due: string | null };
const PEOPLE = ['김하늘', '이도윤', '박서준', '최지우', '정민서'].map((name) => ({ value: name, label: name }));

/** 창에서 만들기 — 만든 것이 목록 맨 위에 바로 보인다 */
export function QuickAdd({ defaultOpen = false }: { defaultOpen?: boolean }) {
  const [tasks, setTasks] = useState<Task[]>([{ id: 1, name: '주간 회의 자료 올리기', owner: '김하늘', due: '2026-12-29' }, { id: 2, name: '가격표 고치기', owner: '박서준', due: '2026-12-31' }]);
  const [open, setOpen] = useState(defaultOpen);
  const [asking, setAsking] = useState(false);
  const [name, setName] = useState('');
  const [owner, setOwner] = useState<string | null>('김하늘');
  const [due, setDue] = useState<string | null>(null);
  const [error, setError] = useState<string>();
  const field = useRef<HTMLInputElement>(null);
  const close = () => { setOpen(false); setName(''); setOwner('김하늘'); setDue(null); setError(undefined); };
  const save = () => {
    if (!name.trim()) { setError('업무 이름이 비어 있습니다. 무엇을 할지 한 줄로 적어 주세요.'); field.current?.focus(); return; }
    setTasks((all) => [{ id: all.length + 1, name: name.trim(), owner: owner ?? '—', due }, ...all]); close(); toast('업무를 만들었습니다');
  };

  return (
    <Page title="업무" actions={<Button onClick={() => setOpen(true)}><Plus />업무 추가</Button>}>
      <List label="업무" outlined divided>{tasks.map((t) => <ListItem key={t.id} leading={<LeadingTile><SquareCheck /></LeadingTile>} title={t.name} meta={<Meta>{[t.due ?? '마감 없음', t.owner]}</Meta>} href="#task" />)}</List>
      <Dialog
        size="m" title="업무 추가" open={open}
        onOpenChange={(next, details) => { if (next) setOpen(true); else if (name || due) { details.cancel(); setAsking(true); } else close(); }}
        footer={<><DialogClose>취소</DialogClose><Button type="submit" form="quick-add">만들기</Button></>}
      >
        <Form id="quick-add" onSubmit={(e) => { e.preventDefault(); save(); }}>
          <TextField ref={field} label="업무 이름" value={name} onChange={(e) => { setName(e.target.value); setError(undefined); }} error={error} />
          <FormRow><Dropdown label="담당자" options={PEOPLE} value={owner} onValueChange={setOwner} /><DateField label="마감일" optional value={due} onValueChange={setDue} min="2026-12-29" /></FormRow>
          <TextArea label="설명" optional />
        </Form>
      </Dialog>
      <AlertDialog open={asking} onOpenChange={setAsking} title="적던 업무를 버릴까요?" description="적은 내용이 사라집니다." confirmLabel="버리기" cancelLabel="계속 적기" danger onConfirm={close} />
    </Page>
  );
}
