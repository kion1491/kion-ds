import parts from './components.json';

export type Part = { slug: string; title: string; group: string; summary: string; names: string[] };
export const PARTS = parts as Part[];
export const GROUPS = ['행동', '입력', '위에 뜬다', '보여 준다', '나누고 옮겨 간다'].map((name) => ({ name, parts: PARTS.filter((p) => p.group === name) }));

export type Link = { path: string; title: string };
export const GUIDE: Link[] = [{ path: '', title: '시작하기' }, { path: 'guide/install', title: '설치 지침 원본' }, { path: 'guide/docs', title: 'AI 지침의 짜임' }];
export const FOUNDATIONS: Link[] = [
  { path: 'foundations', title: '파운데이션 길잡이' }, { path: 'foundations/color', title: '색' }, { path: 'foundations/typography', title: '글자' },
  { path: 'foundations/shape', title: '모양 · 크기' }, { path: 'foundations/layout', title: '배치' }, { path: 'foundations/icons', title: '아이콘' }, { path: 'foundations/tokens', title: '토큰 표' },
];
export const PATTERNS: Link[] = [
  { path: 'patterns', title: '패턴 길잡이' }, { path: 'patterns/tasks', title: '목록 · 표' }, { path: 'patterns/dashboard', title: '대시보드' },
  { path: 'patterns/settings', title: '설정 · 폼' }, { path: 'patterns/schedule', title: '일정' },
];
export const RULES: Link[] = [{ path: 'rules', title: '철칙' }, { path: 'rules/ui', title: '화면 규칙' }, { path: 'rules/check', title: '검사기' }];
export const MENU = [{ label: '파운데이션', path: 'foundations' }, { label: '컴포넌트', path: 'components' }, { label: '패턴', path: 'patterns' }, { label: '규칙', path: 'rules' }];

/** 예전 주소 — demo/screens.tsx 안의 링크가 쓴다 */
export const ALIAS: Record<string, string> = { 업무: 'patterns/tasks', 대시보드: 'patterns/dashboard', 일정: 'patterns/schedule', 설정: 'patterns/settings' };
export const to = (path: string) => `#/${path}`;
