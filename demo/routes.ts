import parts from './components.json';

export type Part = { slug: string; title: string; ko: string; group: string; summary: string; names: string[] };
export const PARTS = parts as Part[];
const GROUP: [string, string][] = [
  ['화면 틀', '화면의 뼈대. 새 화면은 여기서 시작한다'], ['행동', '눌러서 무언가를 한다'], ['입력', '적거나 골라 넣는다'], ['선택', '몇 가지 가운데 고르거나 켜고 끈다'],
  ['겹쳐 뜨는 것', '화면 위에 잠깐 뜬다'], ['데이터', '여럿을 늘어놓고 견준다'], ['표시', '하나의 상태나 정보를 보인다'], ['이동 · 나누기', '옮겨 가거나 덩어리를 나눈다'],
];
export const GROUPS = GROUP.map(([name, note]) => ({ name, note, id: `g-${name.replace(/ /g, '')}`, parts: PARTS.filter((p) => p.group === name) }));

export type Link = { path: string; title: string };
export const GUIDE: Link[] = [{ path: '', title: '시작하기' }, { path: 'guide/install', title: '설치 지침 원본' }, { path: 'guide/docs', title: 'AI 지침의 짜임' }, { path: 'guide/changes', title: '바뀐 것' }];
export const FOUNDATIONS: Link[] = [
  { path: 'foundations', title: '파운데이션 길잡이' }, { path: 'foundations/color', title: '색' }, { path: 'foundations/primitives', title: '원색' }, { path: 'foundations/typography', title: '글자' },
  { path: 'foundations/shape', title: '모양 · 크기' }, { path: 'foundations/layout', title: '배치' }, { path: 'foundations/icons', title: '아이콘' }, { path: 'foundations/tokens', title: '토큰 표' },
];
export const PATTERNS: Link[] = [
  { path: 'patterns', title: '패턴 길잡이' }, { path: 'patterns/tasks', title: '목록 · 표' }, { path: 'patterns/dashboard', title: '대시보드' },
  { path: 'patterns/settings', title: '설정 · 폼' }, { path: 'patterns/schedule', title: '일정' }, { path: 'patterns/login', title: '로그인' }, { path: 'patterns/pricing', title: '요금제' }, { path: 'patterns/board', title: '칸반 보드' },
  { path: 'patterns/chat', title: '대화' }, { path: 'patterns/order', title: '주문 상세' }, { path: 'patterns/rooms', title: '회의실 예약' }, { path: 'patterns/product', title: '긴 양식' },
];
export const RULES: Link[] = [{ path: 'rules', title: '철칙' }, { path: 'rules/ui', title: '화면 규칙' }, { path: 'rules/check', title: '검사기' }];
export const MENU = [{ label: '파운데이션', path: 'foundations' }, { label: '컴포넌트', path: 'components' }, { label: '패턴', path: 'patterns' }, { label: '규칙', path: 'rules' }];

/** 예전 주소. 앞의 넷은 demo/screens.tsx 안의 링크가 쓴다 */
export const ALIAS: Record<string, string> = {
  업무: 'patterns/tasks', 대시보드: 'patterns/dashboard', 일정: 'patterns/schedule', 설정: 'patterns/settings',
  'components/color-file': 'components/color-picker', 'components/date-time': 'components/date-field',
};
export const to = (path: string) => `#/${path}`;
