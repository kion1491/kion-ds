'use client';
// 내 계정 — 설정 · 관리
// 언제: 쓰는 사람이 자기 정보 · 알림 · 보안을 바꾼다
// 짜임: Page width="post" → Section마다 — 저장하는 것은 Form, 누르면 바로 바뀌는 것은 List의 toggle
// 바꿀 것: 필드, ALERTS · DEVICES, 저장 · 로그아웃 · 탈퇴가 하는 일
// 틀: AppShell 안에
import { useState } from 'react';
import { KeyRound, Laptop, Smartphone, Trash2 } from 'lucide-react';
import {
  AlertDialog, Avatar, Button, ButtonGroup, FileButton, Form, FormRow, InfoTag, LeadingTile, List, ListItem, Meta, Page, Section, TextField, toast,
  Toggle,
} from 'kion-ds';

const ALERTS = [
  { id: 'mention', title: '나를 부름', note: '댓글이나 글에서 이름을 불렀을 때', on: true }, { id: 'due', title: '마감', note: '하루 전 오전 9시에', on: true }, { id: 'news', title: '새 기능 소식', note: '한 달에 한 번 메일로', on: false },
];
const DEVICES = [{ id: 'd1', name: '맥 · 크롬', where: '서울', time: '지금 쓰는 중', now: true, icon: <Laptop /> }, { id: 'd2', name: '아이폰 · 앱', where: '서울', time: '3시간 전', icon: <Smartphone /> }];

/** 내 계정 — 저장하는 것과 바로 바뀌는 것을 다른 덩어리에 둔다 */
export function AccountSettings() {
  const [name, setName] = useState('김하늘');
  const [photo, setPhoto] = useState<string>();
  const [tried, setTried] = useState(false);
  const [alerts, setAlerts] = useState(ALERTS);
  const [devices, setDevices] = useState(DEVICES);
  const [asking, setAsking] = useState(false);

  return (
    <Page title="내 계정" width="post">
      <Section title="프로필" description="같은 팀 사람에게 보입니다">
        <Form onSubmit={(e) => { e.preventDefault(); setTried(true); if (name.trim()) toast('저장했습니다'); }} footer={<Button type="submit">저장</Button>}>
          <div className="flex items-center gap-space-16">
            <Avatar size="xl" src={photo} />
            <ButtonGroup align="left" size="s">
              <FileButton accept="image/*" onFiles={([file]) => setPhoto(URL.createObjectURL(file))} render={<Button variant="secondary">사진 바꾸기</Button>} />
              {photo && <Button variant="ghost" onClick={() => setPhoto(undefined)}>빼기</Button>}
            </ButtonGroup>
          </div>
          <TextField label="이름" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} error={tried && !name.trim() ? '이름이 비어 있습니다. 한 글자 이상 적어 주세요.' : undefined} />
          <FormRow><TextField label="맡은 일" optional defaultValue="디자이너" /><TextField label="전화" optional type="tel" autoComplete="tel" placeholder="010-0000-0000" /></FormRow>
        </Form>
      </Section>
      <Section title="알림" description="켜고 끄면 바로 바뀝니다">
        <List label="알림" outlined divided>
          {alerts.map((a) => <ListItem key={a.id} title={a.title} supporting={a.note} toggle={<Toggle label={a.title} checked={a.on} onCheckedChange={(on) => setAlerts((all) => all.map((x) => (x.id === a.id ? { ...x, on } : x)))} />} />)}
        </List>
      </Section>
      <Section title="로그인과 보안">
        <List label="로그인과 보안" outlined divided>
          <ListItem leading={<LeadingTile><KeyRound /></LeadingTile>} title="비밀번호" supporting="3달 전에 바꿨습니다" trailing={<Button variant="secondary">바꾸기</Button>} />
          {devices.map((d) => <ListItem key={d.id} leading={<LeadingTile>{d.icon}</LeadingTile>} title={d.name} tag={d.now ? <InfoTag tone="info">이 기기</InfoTag> : undefined} meta={<Meta>{[d.where, d.time]}</Meta>} trailing={d.now ? undefined : <Button variant="secondary" onClick={() => { setDevices((all) => all.filter((x) => x.id !== d.id)); toast(`${d.name}에서 로그아웃했습니다`); }}>로그아웃</Button>} />)}
        </List>
      </Section>
      <Section title="계정 삭제" description="내가 쓴 글과 파일이 모두 사라지고 되돌릴 수 없습니다.">
        <Button variant="secondary" onClick={() => setAsking(true)}><Trash2 />계정 삭제</Button>
      </Section>
      <AlertDialog open={asking} onOpenChange={setAsking} title="계정을 삭제할까요?" description="내가 쓴 글과 파일이 모두 사라지고 되돌릴 수 없습니다." confirmLabel="삭제" danger onConfirm={() => toast('계정을 삭제했습니다')} />
    </Page>
  );
}
