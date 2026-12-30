'use client';
// 프로젝트 설정 — 설정 · 관리
// 언제: 프로젝트 · 팀 하나의 값을 고치고 저장한다. 없애는 일이 함께 있다
// 짜임: Page width="post" → Form footer → 따로 Section(삭제)
// 바꿀 것: 필드, 저장 · 삭제가 하는 일
// 틀: AppShell 안에
import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import {
  AlertDialog, Button, Checkbox, CheckboxGroup, DateField, Dropdown, Form, FormRow, List, ListItem, Page, Radio, RadioGroup, Section, TextArea,
  TextField, toast, Toggle,
} from 'kion-ds';

const PEOPLE = ['김하늘', '이도윤', '박서준', '최지우', '정민서'].map((name) => ({ value: name, label: name }));

/** 설정 — 폼과, 따로 떼어 둔 없애는 일 */
export function ProjectSettings() {
  const [name, setName] = useState('디자인 시스템');
  const [tried, setTried] = useState(false);
  const [asking, setAsking] = useState(false);
  const error = tried && !name.trim() ? '이름이 비어 있습니다. 한 글자 이상 적어 주세요' : undefined;
  return (
    <Page title="프로젝트 설정" width="post">
      <Form onSubmit={(e) => { e.preventDefault(); setTried(true); if (name.trim()) toast('저장했습니다'); }} footer={<><Button variant="secondary">취소</Button><Button type="submit">저장</Button></>}>
        <TextField label="프로젝트 이름" value={name} onChange={(e) => setName(e.target.value)} maxLength={30} showCount error={error} />
        <TextArea label="설명" optional />
        <FormRow><Dropdown label="관리자" options={PEOPLE} defaultValue="김하늘" /><DateField label="시작일" defaultValue="2026-12-29" required /></FormRow>
        <RadioGroup label="공개 범위" defaultValue="team" help="나중에 바꿀 수 있습니다"><Radio value="team">참여자만</Radio><Radio value="all">회사 모두</Radio></RadioGroup>
        <CheckboxGroup label="알림" defaultValue={['comment']}><Checkbox label="댓글" value="comment" /><Checkbox label="마감" value="due" /></CheckboxGroup>
        <List label="권한" padding="none"><ListItem title="댓글 허용" supporting="참여자가 아닌 사람도 댓글을 단다" toggle={<Toggle label="댓글 허용" />} /></List>
      </Form>
      <Section title="프로젝트 삭제" description="업무와 파일이 모두 사라지고 되돌릴 수 없습니다.">
        <Button variant="secondary" onClick={() => setAsking(true)}><Trash2 />프로젝트 삭제</Button>
      </Section>
      <AlertDialog open={asking} onOpenChange={setAsking} title="프로젝트를 삭제할까요?" description="업무와 파일이 모두 사라지고 되돌릴 수 없습니다." confirmLabel="삭제" danger onConfirm={() => { toast('삭제했습니다'); }} />
    </Page>
  );
}
