import { useState } from 'react';
import { Copy, Ellipsis, FileText, Gift, Mail, Pencil, Trash2, Users } from 'lucide-react';
import { AppTile, Breadcrumb, Button, Dialog, DialogClose, EmojiCell, IconButton, List, ListItem, Menu, MenuCheckItem, MenuDivider, MenuItem, MenuRadioGroup, MenuRadioItem, MenuSection, MenuSub, MessageField, Panel, Popover, PopoverClose, Tab, TabList, TabPanel, Tabs, TextField, toast } from 'kion-ds';
import { Box, Row, Section } from './kit';

export function Overlay() {
  const [on, setOn] = useState({ name: true, due: false });
  const [sort, setSort] = useState('new');
  const [step, setStep] = useState(1);
  return (
    <>
      <Section title="Menu" note="누르면 바로 하는 일의 목록.">
        <Row name="Menu">
          <Menu trigger={<IconButton label="더보기"><Ellipsis /></IconButton>}>
            <MenuItem icon={<Pencil />} shortcut="E">이름 바꾸기</MenuItem><MenuItem icon={<Copy />}>복제</MenuItem>
            <MenuSub label="옮기기" icon={<FileText />}><MenuItem>디자인 시스템</MenuItem><MenuItem>홈페이지 개편</MenuItem></MenuSub>
            <MenuDivider /><MenuItem icon={<Trash2 />} danger onClick={() => toast('업무를 삭제했습니다')}>삭제</MenuItem>
          </Menu>
          <Menu trigger={<Button variant="secondary">보일 열</Button>}><MenuSection label="열"><MenuCheckItem checked={on.name} onCheckedChange={(name) => setOn({ ...on, name })}>담당자</MenuCheckItem><MenuCheckItem checked={on.due} onCheckedChange={(due) => setOn({ ...on, due })}>마감일</MenuCheckItem></MenuSection></Menu>
          <Menu trigger={<Button variant="secondary">정렬</Button>}><MenuRadioGroup label="정렬" value={sort} onValueChange={setSort}><MenuRadioItem value="new">최근 순</MenuRadioItem><MenuRadioItem value="name">이름 순</MenuRadioItem></MenuRadioGroup></Menu>
        </Row>
      </Section>

      <Section title="Popover" note="연 자리 옆에서 짧게 고친다.">
        <Row name="Popover">
          <Popover title="이름 바꾸기" closable trigger={<Button variant="secondary">이름 바꾸기</Button>} footer={<><PopoverClose render={<Button variant="secondary">취소</Button>} /><PopoverClose render={<Button>저장</Button>} /></>}><TextField label="폴더 이름" defaultValue="새 폴더" /></Popover>
          <Popover title="이모지" hideTitle trigger={<Button variant="secondary">이모지</Button>}><div className="grid grid-cols-6">{['😀', '😂', '😍', '👍', '🎉', '🔥', '🙏', '👀', '✅', '💡', '🚀', '❤️'].map((e) => <EmojiCell key={e} label={e}>{e}</EmojiCell>)}</div></Popover>
          <Popover title="바로가기" trigger={<Button variant="secondary">앱</Button>}><div className="grid grid-cols-3 justify-items-center"><AppTile icon={<Mail />}>메일</AppTile><AppTile icon={<Users />}>조직도</AppTile><AppTile icon={<Gift />}>복지몰</AppTile></div></Popover>
        </Row>
      </Section>

      <Section title="Panel · 단계가 있는 창" note="목록과 함께 보는 상세, 그리고 Dialog의 뒤로 · 단계.">
        <Row name="Panel">
          <Panel belowHeader={false} title="알림" trigger={<Button variant="secondary">알림 패널</Button>} flush top={<Tabs defaultValue="all" size="m"><TabList label="알림 종류"><Tab value="all">전체</Tab><Tab value="me">언급</Tab></TabList></Tabs>}><List label="알림">{['댓글을 남겼습니다', '업무를 맡겼습니다', '마감이 내일입니다'].map((t, i) => <ListItem key={t} actor="김하늘" title={t} strong={i === 0} supporting="디자인 시스템 컴포넌트 옮기기" stack={{ top: `${i + 1}시간 전` }} onClick={() => undefined} />)}</List></Panel>
          <Panel belowHeader={false} size="l" title="업무 상세" header={<Breadcrumb items={[{ label: '디자인 시스템', color: 'blue', onClick: () => undefined }, { label: '컴포넌트', onClick: () => undefined }]} />} trigger={<Button variant="secondary">업무 상세</Button>} bottom={<MessageField label="댓글" onSend={() => undefined} />}><h3 className="text-heading-3-bold">컴포넌트 옮기기</h3><p className="mt-space-12">경로가 제목 자리에 보이고, 아래에는 댓글 필드가 붙어 있습니다.</p></Panel>
        </Row>
        <Row name="단계"><Dialog title={step === 1 ? '사람 고르기' : '권한 정하기'} step={`${step}/2`} onBack={step === 2 ? () => setStep(1) : undefined} size="s" trigger={<Button variant="secondary">초대하기</Button>} onOpenChange={(o) => { if (o) setStep(1); }} footerAlign="between" footer={step === 1 ? <><DialogClose>취소</DialogClose><Button onClick={() => setStep(2)}>다음</Button></> : <><Button variant="secondary" onClick={() => setStep(1)}>이전</Button><DialogClose render={<Button>초대</Button>} /></>}><p>{step}단계 내용입니다.</p></Dialog></Row>
      </Section>

      <Section title="Toast" note="한 일의 결과를 잠깐 알린다. 하나만 뜬다.">
        <Row name="Toast"><Button variant="secondary" onClick={() => toast('저장했습니다')}>성공</Button><Button variant="secondary" onClick={() => toast('저장하지 못했습니다. 다시 시도해 주세요', { error: true })}>오류</Button><Button variant="secondary" onClick={() => toast('업무를 보관했습니다', { action: { label: '실행 취소', onClick: () => toast('되돌렸습니다') } })}>행동 있음</Button></Row>
      </Section>

      <Section title="Tabs" note="한 자리에서 다른 내용으로 옮겨 간다.">
        <Tabs defaultValue="task"><TabList label="프로젝트"><Tab value="task" count={12}>업무</Tab><Tab value="file">파일</Tab><Tab value="cal">일정</Tab></TabList><TabPanel value="task"><p className="py-space-16">업무 내용</p></TabPanel><TabPanel value="file"><p className="py-space-16">파일 내용</p></TabPanel><TabPanel value="cal"><p className="py-space-16">일정 내용</p></TabPanel></Tabs>
        <Row name="채우기"><Box><Tabs defaultValue="a" size="m" fill><TabList label="정보"><Tab value="a">정보</Tab><Tab value="b">활동</Tab></TabList></Tabs></Box></Row>
      </Section>
    </>
  );
}
