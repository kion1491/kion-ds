// Kion 공식 로고(Kion-Duo-NoEye). 원본의 선을 그대로 쓰고 색만 바탕을 따른다 — 밝은 화면 #1b4b90, 어두운 화면과 브랜드 색 면 위에서는 흰색
const BEAR = 'M 166 605 C 364 482 398 242 729 242 C 890 242 1000 349 951 449 C 870 411 826 427 761 486 C 690 420 611 535 704 577 C 604 756 732 822 782 924 C 713 691 1056 636 986 549 Q 979 540 941 522 Q 925 513 949 502 C 1077 452 1084 461 1059 558 C 1089 698 798 704 854 966 C 551 1005 414 716 218 866 C 279 692 410 564 612 517 C 450 475 294 599 166 605 Z';

export const Mark = ({ className }: { className?: string }) => <svg viewBox="156 232 938 744" fill="currentColor" fillRule="evenodd" aria-hidden="true" className={className}><path d={BEAR} /></svg>;
