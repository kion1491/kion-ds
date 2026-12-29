import { useState } from 'react';
import { AtSign, Bookmark, LayoutGrid, List as ListIcon, Paperclip, Star, ThumbsUp } from 'lucide-react';
import { Avatar, AvatarChip, Checkbox, CheckboxGroup, Chip, ChipGroup, DateField, DateRangeField, Dropdown, ExpandableSearch, IconButton, IconToggle, InlineDateField, InlineDropdown, InlineTextField, InputChip, MessageField, Radio, RadioGroup, SearchField, SegmentedControl, StatusTag, TextArea, TimeField, Toggle } from 'kion-ds';
import { Box, Row, Section } from './kit';

const PEOPLE = ['김하늘', '이도윤', '박서준', '최지우', '정민서', '한유진', '오지호'].map((label) => ({ value: label, label }));
const STATUS = [{ value: 'todo', label: '요청' }, { value: 'doing', label: '진행' }, { value: 'done', label: '완료' }];

export function Input() {
  const [people, setPeople] = useState(['김하늘', '이도윤']);
  const [messages, setMessages] = useState<string[]>([]);
  return (
    <>
      <Section title="Text Area · Search · Message" note="글을 적는 다른 필드들.">
        <div className="grid gap-space-24 md:grid-cols-2">
          <TextArea label="설명" optional maxLength={200} showCount help="적는 만큼 늘어난다" />
          <TextArea label="반려 사유" error="사유가 비어 있습니다. 왜 반려하는지 적어 주세요" />
        </div>
        <Row name="Search Field"><Box><SearchField label="업무 검색" defaultValue="디자인" /></Box><ExpandableSearch label="파일 검색" /></Row>
        <Row name="Inline Text Field"><Box><InlineTextField label="업무명" defaultValue="마우스를 올리면 테두리가 보인다" /></Box></Row>
        <Row name="Message Field"><Box wide><ul>{messages.map((m, i) => <li key={i} className="pb-space-8">{m}</li>)}</ul><MessageField label="댓글" avatar={<Avatar size="l" />} actions={<IconButton label="파일 첨부" variant="ghost"><Paperclip /></IconButton>} onSend={(t) => setMessages([...messages, t])} /></Box></Row>
      </Section>

      <Section title="Checkbox · Radio · Toggle" note="고르고, 켜고 끈다.">
        <Row name="Checkbox"><Checkbox label="알림 받기" defaultChecked /><Checkbox label="일부만" indeterminate /><Checkbox label="쓸 수 없음" disabled /><Checkbox label="크게" size="l" /></Row>
        <Row name="전체 선택"><CheckboxGroup label="알림 종류" allValues={['댓글', '언급', '마감']} defaultValue={['댓글']}><Checkbox parent label="모두" /><Checkbox value="댓글" label="댓글" /><Checkbox value="언급" label="언급" /><Checkbox value="마감" label="마감" /></CheckboxGroup></Row>
        <Row name="Radio"><RadioGroup label="공개 범위" defaultValue="team" horizontal><Radio value="team">팀만</Radio><Radio value="all">모두</Radio><Radio value="no" disabled>외부</Radio></RadioGroup></Row>
        <Row name="Toggle"><Toggle label="알림" defaultChecked /><Toggle label="소리" /><Toggle label="크게" size="l" defaultChecked /><Toggle label="잠김" disabled /></Row>
        <Row name="Icon Toggle"><IconToggle label="즐겨찾기" tone="favorite" defaultPressed><Star /></IconToggle><IconToggle label="북마크"><Bookmark /></IconToggle><IconToggle label="좋아요" defaultPressed><ThumbsUp /></IconToggle></Row>
        <Row name="Segmented Control"><SegmentedControl label="기간" defaultValue="week" options={[{ value: 'day', label: '일' }, { value: 'week', label: '주' }, { value: 'month', label: '월' }]} /><SegmentedControl label="보기" size="m" defaultValue="list" options={[{ value: 'list', label: '목록', icon: <ListIcon /> }, { value: 'grid', label: '격자', icon: <LayoutGrid /> }]} /></Row>
      </Section>

      <Section title="Chip" note="거르기와 고른 사람들.">
        <Row name="하나 고르기"><ChipGroup label="상태" defaultValue="all"><Chip value="all">전체</Chip><Chip value="doing" count={4}>진행</Chip><Chip value="done">완료</Chip></ChipGroup></Row>
        <Row name="Input Chip"><InputChip label="담당자" value="김하늘" onRemove={() => undefined} /><InputChip value="진행" dot="green" onRemove={() => undefined} size="m" /></Row>
        <Row name="Avatar Chip">{people.map((p) => <AvatarChip key={p} name={p} onRemove={() => setPeople(people.filter((x) => x !== p))} />)}{!people.length && '모두 지웠습니다'}</Row>
      </Section>

      <Section title="Dropdown" note="정해진 목록에서 고른다.">
        <div className="grid gap-space-24 md:grid-cols-3">
          <Dropdown label="담당자" options={PEOPLE} clearable defaultValue="이도윤" />
          <Dropdown label="참조" multiple options={PEOPLE} defaultValue={['김하늘', '박서준']} />
          <Dropdown label="묶음" icon={<AtSign />} options={[{ label: '디자인팀', options: PEOPLE.slice(0, 3) }, { label: '개발팀', options: PEOPLE.slice(3) }]} />
          <Dropdown label="오류" options={STATUS} error="상태를 골라 주세요" />
          <Dropdown label="쓸 수 없음" options={STATUS} disabled />
          <Dropdown label="작게" options={STATUS} size="s" />
        </div>
        <Row name="Inline Dropdown"><InlineDropdown label="상태" options={STATUS} defaultValue="doing" /><StatusTag color="green">진행</StatusTag></Row>
      </Section>

      <Section title="Date · Time" note="값은 '2026-12-29' · '09:30' 글자로 주고받는다.">
        <div className="grid gap-space-24 md:grid-cols-2">
          <DateField label="마감일" defaultValue="2026-12-29" />
          <DateField label="시작일" min="2026-12-10" help="12월 10일부터 고를 수 있다" />
          <DateRangeField label="휴가 기간" defaultValue={{ start: '2026-12-24', end: '2026-12-31' }} />
          <TimeField label="알림 시각" defaultValue="09:30" />
          <DateField label="회의" defaultValue="2026-12-30" footer={<TimeField label="시각" labelPosition="side" defaultValue="14:00" />} />
          <DateField label="오류" error="지난 날입니다. 오늘 이후로 골라 주세요" defaultValue="2026-01-02" />
        </div>
        <Row name="Inline Date Field"><InlineDateField label="마감일" defaultValue="2026-12-29" /></Row>
      </Section>
    </>
  );
}
