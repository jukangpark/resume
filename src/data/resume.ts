export type Link = { label: string; href: string }

export type Experience = {
  index: string
  title: string
  period: string
  role: string
  manual?: Link
  contributions: { text: string; href?: string }[]
  results: string[]
  tech?: string
}

export type Project = {
  title: string
  description: string
  href: string
  tags: string[]
  status: string
  image?: string
}

export const profile = {
  nameKo: '박주강',
  nameEn: 'JuKangPark',
  headline: '기획부터 납품까지\n책임지는 프론트엔드 개발자',
  tagline: 'Frontend Developer · React · TypeScript',
  birth: '1996년생 (만 29세)',
  location: '광주 북구 두암동',
  company: '(주) 엔키아 · 2022.05 ~ 2026.08 (4년 3개월)',
  companyHref: 'http://www.nkia.co.kr',
  email: 'skyqkrwnkrd@gmail.com',
  phone: '010-4292-9339',
}

export const socials: Link[] = [
  { label: 'GitHub', href: 'https://github.com/jukangpark' },
  { label: 'YouTube', href: 'https://www.youtube.com/@CodeKingAcademy' },
  { label: 'Instagram', href: 'https://www.instagram.com/code_king_academy/' },
  { label: 'Email', href: 'mailto:skyqkrwnkrd@gmail.com' },
]

export const about =
  '편집기·시각화 제품을 기획부터 고객사 납품까지 리드해 온 4년 차 React·TypeScript 프론트엔드 개발자입니다.'

// 히어로 간단 소개 불릿 (정본: 8-Career/내 이력서 - dev-resume-kr 스킬 기반.md)
export const introHighlights: string[] = [
  '실시간 동시 편집 대시보드 빌더(Builder R3) 프론트엔드 리드: 처음부터 설계해 팀 주력 제품으로 정착, 첫 로딩 2.35초 → 623ms',
  '3D 데이터센터 관제 솔루션(DOMS) 설계 주도: 신제품을 삼성카드·LG CNS 등 대기업에 납품해 회사 핵심 매출원으로 성장',
  '카카오톡 챗봇(강이봇) 1인 창업: 누적 사용자 약 2,000명, 판매 시작 2개월 만에 유료 고객 8곳',
]

export const stats = [
  { value: '4년', label: '프론트엔드 개발' },
  { value: '4곳+', label: '고객사 구축·납품' },
  { value: '80%', label: '테스트 커버리지' },
  { value: '3개월', label: '단독 제품 출시' },
]

export const skills: { group: string; items: string[] }[] = [
  { group: 'Core', items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS'] },
  { group: 'Editor / Visualization', items: ['Konva', 'React Three Fiber', 'Three.js', 'React Flow', 'ECharts'] },
  { group: 'State / Form', items: ['Recoil', 'JSON Schema (rjsf)', 'ajv'] },
  { group: 'Testing & Tooling', items: ['Jest', 'Webpack', 'Rspack', 'Vite', 'Code Review'] },
]

// 로고 월(마퀴)에 흐를 기술 스택 — react-icons/si 키와 라벨
export const techStack: { icon: string; label: string }[] = [
  { icon: 'react', label: 'React' },
  { icon: 'typescript', label: 'TypeScript' },
  { icon: 'javascript', label: 'JavaScript' },
  { icon: 'threejs', label: 'Three.js' },
  { icon: 'jest', label: 'Jest' },
  { icon: 'html5', label: 'HTML5' },
  { icon: 'css', label: 'CSS3' },
  { icon: 'vite', label: 'Vite' },
  { icon: 'webpack', label: 'Webpack' },
  { icon: 'nodejs', label: 'Node.js' },
  { icon: 'git', label: 'Git' },
]

// "What I do?" 아코디언
export const whatIDo: { category: string; items: string[] }[] = [
  {
    category: '제품 리드',
    items: [
      '기획 단계부터 UI/UX와 컴포넌트 구조 · 데이터 스키마 설계',
      '기능 우선순위와 공수를 나눠 팀 KPI 일정 안에 출시',
      '출시 지연 상황에서 제품을 단독 배포판으로 떼어 3개월 만에 납품',
    ],
  },
  {
    category: '편집기 · 시각화',
    items: [
      '캔버스 편집기 — 줌·패닝·스냅, 협업 편집 undo/redo',
      'React Three Fiber 기반 3D 데이터센터 관제와 고객사별 좌표계 일반화',
      'JSON Schema 기반 위젯 설정 폼 — 스키마만 작성하면 새 컴포넌트 추가',
    ],
  },
  {
    category: '팀 생산성',
    items: [
      '테스트가 없던 팀에 Jest 도입 (커버리지 80%)',
      '코드 컨벤션 · Contributing 문서 · MR 템플릿으로 코드 리뷰 정착',
      '런타임 데이터 검증(ajv)을 처음 도입하고 다른 제품까지 확산',
    ],
  },
]

export const experiences: Experience[] = [
  {
    index: '01',
    title: 'Builder R3 — 실시간 동시 편집 대시보드 빌더 (프론트엔드 리드)',
    period: '2023.06 — 2026.08',
    role: 'FE 2명(리드 본인, 신입 1) + BE 1명으로 시작',
    manual: { label: '사용자 매뉴얼', href: 'https://jkng-96.gitbook.io/devlog/home/r3' },
    contributions: [
      { text: 'Yorkie(CRDT) 변경 반영을 행위 단위로 바꿔 레이어 1,428개 대시보드 첫 로딩 2.35초 → 623ms', href: 'https://jkng-96.gitbook.io/devlog/home/crdt' },
      { text: '커맨드 패턴으로 남의 작업은 되돌리지 않는 실시간 동시 협업 undo/redo 구현 (history 모듈 기여도 약 74%)' },
      { text: '코드 스플리팅·지연 로딩으로 초기 로드 번들 26.16MB → 7.79MB', href: 'https://jkng-96.gitbook.io/devlog/home/code-splitting' },
      { text: '스키마만 쓰면 새 위젯이 추가되는 JSON Schema 설정 구조 설계, 사내 처음 ajv 검증 도입·확산' },
      { text: 'Jest를 도입해 단위 테스트 1,200여 개 작성, 코드 컨벤션·MR 템플릿으로 코드 리뷰 정착' },
    ],
    results: ['UI/UX 기획부터 프론트엔드 설계까지 맡아 팀 주력 제품으로 정착 (2024.07 정식 릴리즈)'],
    tech: 'React, TypeScript, Recoil, react-konva, Yorkie(CRDT), react-jsonschema-form, ajv, Jest, Webpack',
  },
  {
    index: '02',
    title: 'DOMS — 3D 데이터센터 관제 솔루션 (편집기·3D 설계 주도)',
    period: '2022.06 — 2024.01',
    role: 'UI 3명 + BE 2명, 회사 신사업',
    contributions: [
      { text: '고객사마다 다른 랙 좌표계를 3D에 올리는 공통 좌표계 스키마 설계', href: 'https://jkng-96.gitbook.io/devlog/home/3d-1' },
      { text: '코드 없이 고객사 3D 관제 대시보드를 만드는 빌더 UI/UX 설계 주도' },
      { text: '고객사 현장의 저사양 PC에서도 3D 관제 화면이 돌아가도록 그래픽 최적화' },
      { text: '효성·KLID 등 고객사 현장 구축에 직접 참여해 요구사항을 듣고 제품에 반영' },
    ],
    results: ['신사업 제품을 삼성카드·LG CNS 등 대기업에 납품, 핵심 매출원으로 성장'],
    tech: 'React, React Three Fiber, Three.js, drei, Recoil, JavaScript',
  },
]

// 제이케이랩 (1인 사업자) 경력
export const jklabCompany: Link = { label: '제이케이랩 · 대표 / 1인 개발 · 2026.08 ~ 현재', href: 'https://jklab.app' }

export const jklabExperiences: Experience[] = [
  {
    index: '01',
    title: '강이봇 — 카카오톡 챗봇 (기획·개발·판매)',
    period: '2026.08 — 현재',
    role: '1인 기획·개발·판매',
    manual: { label: '사이트 바로가기', href: 'https://kangi-bot.jklab.app/' },
    contributions: [
      { text: 'Claude Code로 1인 개발: 설계·검증은 직접 맡아 4개월간 명령어 220여 개 개발' },
      { text: '이미지 렌더가 다른 메시지를 막던 병목을 워커 스레드로 분리, k6 부하 테스트에서 일반 메시지 p95 1,122ms → 24ms' },
      { text: 'Jest 테스트 약 1,800개로 배포마다 기존 기능을 검증하며 안정적으로 운영' },
      { text: '잦은 배포에도 서비스가 끊기지 않도록 blue/green 무중단 배포 구성' },
      { text: '크몽 판매부터 운영·마케팅·고객 응대(CS)까지 1인으로 수행' },
    ],
    results: ['유료 구독 서비스로 판매: 커뮤니티 11곳 누적 사용자 약 2,000명, 판매 시작 2개월 만에 유료 고객 8곳'],
    tech: 'TypeScript, Node.js, Express, React, SQLite, Docker, Jest, GitHub Actions, Claude Code',
  },
]

// 개인적으로 기획·개발·운영한 프로젝트 경험 (경력기술서와 동일한 형식)
export const personalExperiences: Experience[] = [
  {
    index: '01',
    title: '강이봇 — 카카오톡 오픈채팅방 커뮤니티 챗봇 (월 구독 판매)',
    period: '2026.07 — 현재',
    role: '오픈채팅방 방장들이 방을 활성화하는 데 쓰는 챗봇을 직접 기획해 월 구독으로 판매하고 있습니다. 1인 개발이라 AI 코딩 도구를 적극 활용했습니다.',
    manual: { label: '사이트 바로가기', href: 'https://kangi-bot.jklab.app/' },
    contributions: [
      { text: '레벨 · 출석 · 랭킹 · 미니게임 등 명령어 220여 개 기획 · 개발' },
      { text: 'React로 소개 사이트와 방장용 관리 페이지 개발' },
      { text: '홈서버에서 직접 운영하며 배포부터 장애 대응까지 경험하고, 고객 요청을 받아 기능을 고치며 운영' },
    ],
    results: [
      '출시 몇 달 만에 매달 구독료가 들어오는 서비스로 성장',
      '2026년 12월 기준 커뮤니티 11곳 · 누적 사용자 약 2,000명',
      '누적 약 136만 건의 메시지 처리',
    ],
  },
  {
    index: '02',
    title: 'AI 살롱 광주 — 모임장 (운영 중)',
    period: '2026.05 — 현재',
    role: '광주에서 AI 활용법을 함께 나누는 모임을 만들어 모임장으로 운영하고 있습니다.',
    manual: { label: '사이트 바로가기', href: 'https://ai-salon.jklab.app/' },
    contributions: [
      { text: '정기 모임과 하루 만에 서비스를 만드는 해커톤 기획 · 진행' },
      { text: '모임 소개 사이트(ai-salon.jklab.app)를 직접 제작' },
    ],
    results: ['2026년 5월부터 모임 11회 · 해커톤 3회 진행, 현재 멤버 34명'],
  },
  {
    index: '03',
    title: '유튜브 개발 강의 채널 「코드킹 아카데미」',
    period: '2024.01 — 2025.10',
    role: 'React 기초와 실무 경험을 강의 영상으로 정리해 공유했습니다.',
    manual: { label: '채널 바로가기', href: 'https://www.youtube.com/@CodeKingAcademy' },
    contributions: [
      { text: 'useState · useEffect · useRef, 클로저, 렌더 · 커밋 단계, 컴포넌트 상태 분리 등 React 기초 강의' },
      { text: '팀 생산성 · 주니어 개발자 습관 같은 실무 경험 공유' },
    ],
    results: ['영상 14개 · 구독자 283명 · 누적 조회수 약 7,200회 (2026년 12월 기준)'],
  },
  {
    index: '04',
    title: '술개팅 — 광주 소개팅 · 파티 매칭 서비스 (외주 제작)',
    period: '2024 — 현재',
    role: '로테이션 방식의 술자리 소개팅 · 파티 매칭 웹 서비스를 외주로 제작했습니다.',
    manual: { label: '사이트 바로가기', href: 'https://sulgaeting.com/' },
    contributions: [
      { text: '소개팅 · 파티 매칭 흐름을 정의하고 React 기반 웹 서비스로 구현' },
      { text: '예약 신청을 Google Sheets와 연동해 자동 수집' },
      { text: '관리자 페이지에서 참여 현황 통계 · 참여 승인 관리 기능 구현' },
    ],
    results: ['실서비스 도메인(sulgaeting.com)으로 배포 및 운영'],
  },
  {
    index: '05',
    title: '온리보컬아카데미 — 1:1 맞춤 지도 피드백 시스템 (외주 제작)',
    period: '2024 — 현재',
    role: '보컬 학원의 1:1 맞춤 지도 피드백 운영을 자동화하는 시스템을 외주로 제작했습니다.',
    manual: { label: '사이트 바로가기', href: 'https://onlyvocalacademy.com/' },
    contributions: [
      { text: 'Google Forms → Google Sheets → Solapi로 이어지는 흐름을 연동해 카카오톡 알림 자동 발송' },
      { text: '코치별 학생 관리와 1:1 피드백 운영 시스템 설계' },
    ],
    results: ['수기로 관리하던 피드백 · 알림 프로세스를 자동화해 실제 학원 운영에 적용'],
  },
]

export const projects: Project[] = [
  {
    title: '강이봇',
    description:
      '카카오톡 오픈채팅방 활성화 챗봇. 레벨·출석·랭킹·미니게임 등 220여 개 명령어로 방을 굴립니다. 월 구독으로 판매해 2026년 12월 기준 커뮤니티 11곳에서 누적 약 2,000명이 쓰고, 누적 약 136만 건의 메시지를 처리했습니다.',
    href: 'https://kangi-bot.jklab.app/',
    tags: ['카카오 챗봇', 'Node.js', 'TypeScript', 'SQLite'],
    status: '직접 운영중',
    image: '/projects/kangi-bot.png',
  },
  {
    title: 'Mirrorly (미러리)',
    description:
      '셀카 한 장으로 퍼스널 컬러·얼굴형·어울리는 헤어스타일을 분석해 주는 AI 뷰티 서비스. 브라우저 MediaPipe로 사진을 서버에 보내지 않고 분석하고, 정밀 리포트는 비전 LLM이 집필합니다. 기획부터 결제(토스페이먼츠)·배포까지 직접 만들고 운영하고 있습니다.',
    href: 'https://mirrorly.jklab.app/',
    tags: ['React', 'MediaPipe', 'AI'],
    status: '직접 운영중',
    image: '/projects/mirrorly.png',
  },
  {
    title: '코드킹 아카데미',
    description:
      'AI로 만드는 웹 서비스 실전 클래스. 만들고 싶은 서비스·자동화하고 싶은 업무를 AI로 직접 만들어 실제 배포까지, 광주 소규모 & 온라인 1:1로 진행하는 교육 브랜드를 직접 기획·개발·운영하고 있습니다.',
    href: 'https://codekingacademy.jklab.app/',
    tags: ['React', 'AI', 'Education'],
    status: '직접 운영중',
    image: '/projects/codeking-academy.png',
  },
  {
    title: 'AI 살롱 광주',
    description:
      '광주에서 AI 활용법을 함께 나누는 소셜 모임 웹사이트. ChatGPT·Claude·Gemini 꿀팁부터 사이드 프로젝트까지, AI 덕후들이 모이는 커뮤니티를 직접 기획·운영하고 있습니다.',
    href: 'https://ai-salon.jklab.app/',
    tags: ['React', 'Community', 'AI'],
    status: '직접 운영중',
    image: '/projects/ai-salon.png',
  },
  {
    title: 'Builder R3',
    description:
      '고객사 모니터링 대시보드를 만드는 노코드 빌더. 기존 빌더(R2)를 대체해 팀의 핵심 제품이 됐고, 프론트엔드 리드로 기획부터 설계·개발을 맡았습니다.',
    href: 'https://builder-r3.jklab.app/builder',
    tags: ['React', 'No-Code', 'Dashboard'],
    status: '엔키아 · 운영중',
    image: '/projects/builder-r3.png',
  },
  {
    title: 'RuleChain2',
    description:
      '데이터 파이프라인을 노드로 연결해 구성하는 편집기. 빌더 안에 있던 화면을 단독 배포판 전환 때 독립 앱으로 분리했습니다.',
    href: 'https://builder-r3.jklab.app/rulechain2/',
    tags: ['React', 'Automation', 'Flow'],
    status: '엔키아 · 운영중',
    image: '/projects/rulechain2.png',
  },
  {
    title: 'DCIM',
    description:
      '데이터 센터 인프라 관리(DCIM) 솔루션. React Three Fiber 기반의 3D 시각화로 랙·장비 상태를 실시간 모니터링합니다.',
    href: 'https://builder-r3.jklab.app/dcim/login',
    tags: ['React', 'React Three Fiber', '3D'],
    status: '엔키아 · 운영중',
    image: '/projects/dcim.png',
  },
  {
    title: '키비 바디타입 셀프체크',
    description:
      '퍼스널컬러·체형 컨설팅 스튜디오 키비연구소(KIBI LAB)의 체형 자가진단 웹 계산기. 줄자로 잰 치수를 입력하면 실시간 비율 미리보기와 함께 가장 가까운 체형 1·2순위와 옷 핏 팁을 보여 주고, 결과 이미지 저장·공유 링크·QR로 유료 정밀 진단 예약까지 이어지게 만들었습니다.',
    href: 'https://kibi-body.jklab.app/',
    tags: ['React', 'TypeScript', 'Vite'],
    status: '외주 · 운영중',
    image: '/projects/kibi-body.png',
  },
  {
    title: '온리보컬아카데미',
    description:
      '광주 보컬·발성 전문 학원 온리보컬아카데미 공식 웹사이트. 반응형 랜딩 페이지와 SEO 최적화로 제작했습니다.',
    href: 'https://onlyvocalacademy.com/',
    tags: ['React', 'Landing', 'SEO'],
    status: '외주 · 운영중',
    image: '/projects/onlyvocal.png',
  },
  {
    title: '술개팅',
    description:
      '광주 소개팅·파티 매칭 서비스 "술(소)개팅". 로테이션 방식의 술자리 소개팅과 파티 매칭을 제공하는 웹 서비스입니다.',
    href: 'https://sulgaeting.com/',
    tags: ['React', 'Service'],
    status: '외주 · 운영중',
    image: '/projects/sulgaeting.png',
  },
]
