'use client';
// 구성원 관리 — 설정 · 관리
// 언제: 관리자가 사람을 부르고, 권한을 바꾸고, 내보낸다
// 짜임: Page → Toolbar → Table(줄 안의 InlineDropdown) → 부르기는 Dialog, 내보내기는 AlertDialog
// 바꿀 것: PEOPLE과 ROLES, 부르기 · 권한 바꾸기 · 내보내기가 하는 일
// 틀: AppShell 안에
import { useState } from 'react';
import { Ellipsis, Mail, UserMinus, UserPlus, Users } from 'lucide-react';
import {
  AlertDialog, Button, Dialog, DialogClose, Dropdown, EmptyState, Form, IconButton, InfoTag, InlineDropdown, Menu, MenuDivider, MenuItem, Page, Radio,
  RadioGroup, SearchField, Table, TextArea, toast, Toolbar, UserProfile, type Column,
} from 'kion-ds';

type Person = { id: string; name: string; email: string; role: string; seen: string; waiting?: boolean };
const ROLES = [{ value: 'admin', label: '관리자' }, { value: 'member', label: '구성원' }, { value: 'guest', label: '손님' }];
const PEOPLE: Person[] = [
  { id: 'm1', name: '김하늘', email: 'haneul@company.com', role: 'admin', seen: '지금' }, { id: 'm2', name: '이도윤', email: 'doyun@company.com', role: 'member', seen: '10분 전' }, { id: 'm3', name: '박서준', email: 'seojun@company.com', role: 'member', seen: '어제' },
  { id: 'm4', name: '최지우', email: 'jiwoo@company.com', role: 'member', seen: '3일 전' }, { id: 'm5', name: '정민서', email: 'minseo@partner.com', role: 'guest', seen: '—', waiting: true },
];

/** 구성원 — 마지막 관리자의 권한은 바꾸거나 내보낼 수 없다 */
export function Members() {
  const [people, setPeople] = useState(PEOPLE);
  const [query, setQuery] = useState('');
  const [role, setRole] = useState<string | null>(null);
  const [inviting, setInviting] = useState(false);
  const [emails, setEmails] = useState('');
  const [as, setAs] = useState('member');
  const [error, setError] = useState<string>();
  const [out, setOut] = useState<Person | null>(null);
  const rows = people.filter((p) => (p.name + p.email).includes(query) && (!role || p.role === role));
  const locked = (p: Person) => p.role === 'admin' && people.filter((x) => x.role === 'admin').length === 1;
  const invite = () => {
    const list = emails.split(/[\s,]+/).filter(Boolean); const wrong = list.filter((x) => !/^\S+@\S+\.\S+$/.test(x));
    if (!list.length || wrong.length) { setError(list.length ? `이메일이 아닙니다: ${wrong.join(', ')}. 고쳐서 다시 보내 주세요.` : '이메일이 비어 있습니다. 부를 사람의 이메일을 적어 주세요.'); return; }
    setPeople((all) => [...all, ...list.map((x) => ({ id: x, name: x.split('@')[0], email: x, role: as, seen: '—', waiting: true }))]); setInviting(false); setEmails(''); toast(`${list.length}명을 불렀습니다`);
  };
  const columns: Column<Person>[] = [
    { key: 'name', header: '이름', actions: (p) => <Menu align="end" trigger={<IconButton label={`${p.name} 더 보기`} variant="ghost"><Ellipsis /></IconButton>}>{p.waiting && <MenuItem icon={<Mail />} onClick={() => toast('다시 보냈습니다')}>다시 부르기</MenuItem>}{p.waiting && <MenuDivider />}<MenuItem icon={<UserMinus />} danger disabled={locked(p)} onClick={() => setOut(p)}>내보내기</MenuItem></Menu>, cell: (p) => <div className="flex min-w-0 items-center gap-space-8"><UserProfile name={p.name} size="s" />{p.waiting && <InfoTag>답 기다림</InfoTag>}</div> },
    { key: 'email', header: '이메일', width: 240 },
    { key: 'role', header: '권한', width: 140, cell: (p) => <InlineDropdown className="-ms-space-12" label={`${p.name}의 권한`} options={ROLES} value={p.role} disabled={locked(p)} onValueChange={(next) => { setPeople((all) => all.map((x) => (x.id === p.id ? { ...x, role: next ?? x.role } : x))); toast('권한을 바꿨습니다'); }} /> },
    { key: 'seen', header: '마지막 접속', width: 120, align: 'center' },
  ];

  return (
    <Page title="구성원" description={`${people.length}명 · 관리자는 한 명 이상 있어야 합니다`} actions={<Button onClick={() => setInviting(true)}><UserPlus />사람 부르기</Button>}>
      <Toolbar><SearchField label="이름 · 이메일 검색" value={query} onChange={(e) => setQuery(e.target.value)} /><Dropdown label="권한" hideLabel options={ROLES} value={role} onValueChange={setRole} clearable /></Toolbar>
      <Table label="구성원" columns={columns} rows={rows} rowKey={(p) => p.id} rowName={(p) => p.name} empty={<EmptyState icon={<Users />} title="맞는 사람이 없습니다" actions={<Button variant="secondary" onClick={() => { setQuery(''); setRole(null); }}>조건 지우기</Button>}>다른 이름으로 찾거나 권한을 지워 보세요.</EmptyState>} />
      <Dialog open={inviting} onOpenChange={(next) => { setInviting(next); setError(undefined); }} size="s" title="사람 부르기" footer={<><DialogClose>취소</DialogClose><Button type="submit" form="invite">부르기</Button></>}>
        <Form id="invite" onSubmit={(e) => { e.preventDefault(); invite(); }}>
          <TextArea label="이메일" placeholder="name@company.com" help="여럿이면 쉼표나 줄바꿈으로 나눠 적으세요" value={emails} onChange={(e) => { setEmails(e.target.value); setError(undefined); }} error={error} />
          <RadioGroup label="권한" value={as} onValueChange={setAs}><Radio value="admin">관리자 — 사람과 결제까지</Radio><Radio value="member">구성원 — 모든 프로젝트</Radio><Radio value="guest">손님 — 부른 프로젝트만</Radio></RadioGroup>
        </Form>
      </Dialog>
      <AlertDialog open={out !== null} onOpenChange={(next) => { if (!next) setOut(null); }} title={`${out?.name ?? '구성원'} 님을 내보낼까요?`} description="바로 들어올 수 없게 됩니다. 쓴 글과 파일은 남습니다." confirmLabel="내보내기" danger onConfirm={() => { setPeople((all) => all.filter((p) => p.id !== out?.id)); setOut(null); toast('내보냈습니다'); }} />
    </Page>
  );
}
