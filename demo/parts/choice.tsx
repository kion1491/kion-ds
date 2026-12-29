import { useState } from 'react';
import { CalendarDays, LayoutGrid, List as ListIcon } from 'lucide-react';
import { AvatarChip, Checkbox, CheckboxGroup, Chip, ChipGroup, InputChip, List, ListItem, Radio, RadioGroup, SegmentedControl, Toggle } from 'kion-ds';
import { Box, Ex, type Part } from '../kit';
import { flag, play, select, text } from '../play';
import { nothing } from './sample';

function People() {
  const [people, setPeople] = useState(['김하늘', '이도윤']);
  return <Ex title="Avatar Chip" note="고른 사람">{people.map((p) => <AvatarChip key={p} name={p} onRemove={() => setPeople(people.filter((x) => x !== p))} />)}{!people.length && '모두 지웠습니다'}</Ex>;
}
function Switches() {
  const [on, setOn] = useState(true);
  return <Ex title="설정 줄" note="줄 어디를 눌러도 켜고 꺼진다" block><List label="설정" outlined divided><ListItem title="데스크톱 알림" supporting="새 댓글이 달리면 알려 준다" toggle={<Toggle label="데스크톱 알림" checked={on} onCheckedChange={setOn} />} /><ListItem title="메일 알림" toggle={<Toggle label="메일 알림" />} /></List></Ex>;
}

export const CHOICE: Record<string, Part> = {
  checkbox: {
    play: play({ label: text('알림 받기', 'label'), size: select(['m', 'l'], 'm'), defaultChecked: flag(true), indeterminate: flag(), help: flag(false, '도움말'), error: flag(false, '오류'), disabled: flag() }, ({ help, error, ...v }) => <Checkbox key={String(v.defaultChecked)} {...v} help={help ? '언제든 끌 수 있습니다' : undefined} error={error ? '동의해야 다음으로 갈 수 있습니다' : undefined} />),
    Examples: () => (
      <>
        <Ex title="상태"><Checkbox label="알림 받기" defaultChecked /><Checkbox label="일부만" indeterminate /><Checkbox label="쓸 수 없음" disabled /><Checkbox label="크게" size="l" /></Ex>
        <Ex title="전체 선택" note="allValues를 주고 맨 위에 parent"><CheckboxGroup label="알림 종류" allValues={['댓글', '언급', '마감']} defaultValue={['댓글']}><Checkbox parent label="모두" /><Checkbox value="댓글" label="댓글" /><Checkbox value="언급" label="언급" /><Checkbox value="마감" label="마감" /></CheckboxGroup></Ex>
        <Ex title="줄 안에서" block><List label="할 일" padding="inset"><ListItem title="토큰 정리하기" done checkbox={<Checkbox aria-label="토큰 정리하기" defaultChecked />} /><ListItem title="지침 다시 쓰기" checkbox={<Checkbox aria-label="지침 다시 쓰기" />} /></List></Ex>
      </>
    ),
  },
  radio: {
    play: play({ size: select(['m', 'l'], 'm'), horizontal: flag(true), error: flag(false, '오류'), disabled: flag() }, ({ size, error, ...v }) => <RadioGroup label="공개 범위" defaultValue="team" {...v} error={error ? '하나를 골라 주세요' : undefined}><Radio value="team" size={size}>팀만</Radio><Radio value="all" size={size}>모두</Radio></RadioGroup>),
    Examples: () => <><Ex title="가로"><RadioGroup label="공개 범위" defaultValue="team" horizontal><Radio value="team">팀만</Radio><Radio value="all">모두</Radio><Radio value="no" disabled>외부</Radio></RadioGroup></Ex><Ex title="세로" note="글이 길면 위아래로"><RadioGroup label="받는 때" defaultValue="now"><Radio value="now">댓글이 달리자마자</Radio><Radio value="day">하루에 한 번 모아서</Radio><Radio value="none">받지 않음</Radio></RadioGroup></Ex></>,
  },
  toggle: {
    play: play({ size: select(['m', 'l'], 'm'), defaultChecked: flag(true), disabled: flag() }, (v) => <Toggle key={String(v.defaultChecked)} label="알림" {...v} />),
    Examples: () => <><Ex title="상태"><Toggle label="알림" defaultChecked /><Toggle label="소리" /><Toggle label="크게" size="l" defaultChecked /><Toggle label="잠김" disabled /><Toggle label="켜진 채 잠김" defaultChecked disabled /></Ex><Switches /></>,
  },
  'segmented-control': {
    play: play({ size: select(['s', 'm'], 's'), icons: flag(false, '아이콘'), fill: flag(), count: select([2, 3], 3, '고를 것 수') }, ({ icons, count, ...v }) => <SegmentedControl key={count} label="보기" {...v} defaultValue="list" options={[{ value: 'list', label: '목록', icon: icons ? <ListIcon /> : undefined }, { value: 'grid', label: '격자', icon: icons ? <LayoutGrid /> : undefined }, { value: 'cal', label: '달력', icon: icons ? <CalendarDays /> : undefined }].slice(0, count)} />),
    Examples: () => <><Ex title="기간과 보기"><SegmentedControl label="기간" defaultValue="week" options={[{ value: 'day', label: '일' }, { value: 'week', label: '주' }, { value: 'month', label: '월' }]} /><SegmentedControl label="보기" size="m" defaultValue="list" options={[{ value: 'list', label: '목록', icon: <ListIcon /> }, { value: 'grid', label: '격자', icon: <LayoutGrid /> }]} /></Ex><Ex title="폭 채우기"><Box><SegmentedControl label="결제" fill size="m" defaultValue="month" options={[{ value: 'month', label: '매달' }, { value: 'year', label: '한 해' }]} /></Box></Ex></>,
  },
  chip: {
    play: play({ multiple: flag(), count: flag(true, '개수'), disabled: flag(false, '하나 못 고름') }, ({ multiple, count, disabled }) => { const chips = <><Chip value="all">전체</Chip><Chip value="doing" count={count ? 4 : undefined}>진행</Chip><Chip value="done" disabled={disabled}>완료</Chip></>; return multiple ? <ChipGroup key="m" label="상태" multiple defaultValue={['doing', 'done']}>{chips}</ChipGroup> : <ChipGroup key="s" label="상태" defaultValue="all">{chips}</ChipGroup>; }),
    Examples: () => <><Ex title="하나 고르기"><ChipGroup label="상태" defaultValue="all"><Chip value="all">전체</Chip><Chip value="doing" count={4}>진행</Chip><Chip value="done">완료</Chip></ChipGroup></Ex><Ex title="여럿 고르기"><ChipGroup label="종류" multiple defaultValue={['글']}><Chip value="글">글</Chip><Chip value="파일">파일</Chip><Chip value="일정">일정</Chip></ChipGroup></Ex><Ex title="Input Chip" note="고른 조건. ×로 뺀다"><InputChip label="담당자" value="김하늘" onRemove={nothing} /><InputChip value="진행" dot="green" onRemove={nothing} size="m" /></Ex><People /></>,
  },
};
