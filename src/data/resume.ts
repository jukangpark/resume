export type Link = { label: string; href: string }

export type Experience = {
  index: string
  title: string
  period: string
  role: string
  manual?: Link
  contributions: { text: string; href?: string }[]
  results: string[]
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
  '제품이 실제로 쓰이는 데까지 책임지는 React·TypeScript 프론트엔드 개발자입니다. (주)엔키아에서 4년 동안 편집기와 시각화 제품을 만들며, 기능 구현을 넘어 기획 단계부터 구조를 설계하고 우선순위와 일정을 정하는 리드 역할을 맡아 왔습니다. 팀 생산성에 관심이 많아, 테스트도 협업 규칙도 없던 팀에 Jest 테스트와 코드 컨벤션·MR 템플릿을 처음 만들었고, 필요한 기술은 직접 찾아 설득해 사내에 퍼뜨렸습니다.'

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
    title: 'Builder R3 단독 배포판 전환 — 프론트엔드 리드',
    period: '2026.05 — 2026.08',
    role: '회사 통합 제품 POLESTAR10의 정식 릴리즈가 계속 늦어져 그 안에 묶인 빌더도 고객사에 나갈 수 없게 되자, 빌더를 단독 설치 제품으로 떼어 냈습니다. 회사 방침에 따라 사내 프레임워크 제거와 MongoDB → PostgreSQL 전환도 함께 해야 했고, 일정이 가장 큰 제약이라 AI 코딩 도구를 적극 활용해 빠르게 구축하고 출시 안정성에 집중했습니다.',
    contributions: [
      { text: '실시간 동기화 서버(Yorkie)를 걷어내고 REST 자동저장·편집 잠금으로 전환 — Yorkie의 doc.update 인터페이스를 흉내 낸 로컬 문서 계층으로 수백 곳의 호출부를 고치지 않고 단계적으로 교체' },
      { text: '데이터 파이프라인 편집기(React Flow)를 독립 앱(RuleChain2)으로 분리' },
      { text: '무인 관제 화면이 토큰 만료로 멈추던 결함을 선제 갱신·재발급 후 재시도로 해결' },
    ],
    results: ['약 3개월 만에 안정적으로 출시해 실제 고객사 납품까지 진행'],
  },
  {
    index: '02',
    title: 'POLESTAR10 위젯 컴포넌트 개발 (타 팀 지원 · 해외 외주사 협업)',
    period: '2025.05 — 2026.08',
    role: '소속 팀이 아닌 통합 신제품 팀을 지원한 과제입니다. 베트남 외주 개발사(NTQ), 다른 팀 백엔드 개발자와 모두 원격으로 협업했습니다.',
    manual: { label: '사용자 매뉴얼', href: 'https://jkng-96.gitbook.io/devlog/home/undefined-8' },
    contributions: [
      { text: '개발 전에 컴포넌트별 요구사항과 인터페이스를 먼저 맞추는 데 집중' },
      { text: 'TopN · 이퀄라이저 · 실린더 · 스피드 · 게이지 차트 위젯 5종 개발' },
      { text: '다른 팀 백엔드 개발자와 소통하며 연동' },
    ],
    results: ['다른 팀 · 외주사와의 원격 협업에서도 5종을 문제없이 납품해 협업 역량 검증'],
  },
  {
    index: '03',
    title: 'Builder R3 로더(데이터 수집) 기능 통합',
    period: '2025.05 — 2025.07',
    role: '빌더와 따로 운영되던 Loader 앱의 데이터 수집 설정 흐름을 빌더 안으로 옮겼습니다.',
    contributions: [
      { text: '기획 · UI/UX 설계 단계부터 참여해 수집 설정 흐름을 빌더 안으로 이동' },
      { text: '데이터 스키마 설계와 API 연동' },
    ],
    results: ['약 2개월 만에 통합해 빌더 하나에서 수집부터 시각화까지 설정'],
  },
  {
    index: '04',
    title: 'Builder R3 — 노코드 대시보드 빌더 프론트엔드 리드',
    period: '2023.06 — 2026.08',
    role: '팀(시각화개발팀)의 주력 판매 제품은 고객사 모니터링 대시보드이고, 빌더는 이를 만드는 핵심 사내 도구입니다. 기존 Angular 기반 빌더(R2)는 업데이트와 개선이 멈춰 UI/UX가 불편하고 undo/redo도 없어 실무에서 쓰기 어려웠고, 이를 대체하기 위해 React로 새로 만든 것이 Builder R3입니다. 프론트엔드 2명(리드인 저, 신입 1명)과 백엔드 1명으로 시작했습니다.',
    manual: { label: '사용자 매뉴얼', href: 'https://jkng-96.gitbook.io/devlog/home/r3' },
    contributions: [
      { text: '무한 캔버스 · 위젯 배치 · 설정 패널 등 주요 기능의 UI/UX 기획에 참여하고, 기능별 컴포넌트 구조와 데이터 스키마 설계를 주도' },
      { text: '기능 우선순위를 정해 공수를 나누고, 팀 KPI 일정에 맞춰 여유 기간을 두고 배분' },
      { text: '테스트도 협업 규칙도 없던 팀에 프로젝트 시작부터 Jest를 도입(커버리지 80.87%)하고, 코드 컨벤션 · Contributing 문서 · MR 템플릿으로 코드 리뷰 정착' },
      { text: '협업 편집 undo/redo — 스냅샷 방식이 다른 사용자의 작업까지 되돌리던 문제를 커맨드 패턴으로 풀어, 커맨드 20여 종과 협업 예외 처리 구현' },
      { text: 'Recoil selectorFamily로 바뀐 노드만 리렌더, 코드 스플리팅으로 첫 로드 개선', href: 'https://jkng-96.gitbook.io/devlog/home/code-splitting' },
      { text: 'react-konva 캔버스(줌 · 패닝 · 가이드라인 · 스냅), CRDT 오픈소스 Yorkie 기반 동시 편집 훅' },
      { text: 'JSON Schema 설정 폼 — 빌더 버전이 바뀌어도 런타임에 스키마만으로 대응하고, 새 컴포넌트는 스키마만 작성하면 추가되도록 설계' },
      { text: '사내에 런타임 데이터 검증이 전혀 없던 상황에서 ajv 기반 JSON Schema 검증을 처음 찾아 도입하고, 필요성을 설득해 다른 제품에도 확산' },
    ],
    results: [
      '6개월 만에 운영 가능한 수준으로 개발',
      'R2를 완전히 대체해 팀의 핵심 제품으로 자리 잡음',
      '이 빌더로 만든 대시보드는 퇴사 후인 지금도 여러 고객사에 지속적으로 납품 중',
      '전남대학교 데이터센터 현장 구축에 직접 참여',
    ],
  },
  {
    index: '05',
    title: 'DOMS — 3D 데이터센터 관제 솔루션 개발 및 구축',
    period: '2022.06 — 2024.01',
    role: '회사 신사업으로 시작한 3D 데이터센터 관제 솔루션입니다. UI 개발자 3명 · 백엔드 2명 중 편집기(빌더)의 전체 구조와 3D 구조 설계를 주도했습니다.',
    contributions: [
      { text: '고객사별 좌표계 일반화 — 고객사마다 전산실 원점 · 통로 간격 · 랙 코드 체계가 달라 코드에 예외 분기가 쌓이던 문제를, 차이를 기준점 · 간격 · 오프셋 파라미터로 뽑아 빌더 설정으로 옮기고 좌표 변환을 한 함수로 통합해 해결', href: 'https://jkng-96.gitbook.io/devlog/home/3d-1' },
      { text: '장시간 관제 안정화 — 24시간 켜 두는 화면의 메모리 증가 결함을 변화가 있을 때만 그리는 렌더 방식으로 해결하고, 텍스처 · 머티리얼 공유와 그래픽 옵션으로 저사양 현장 대응' },
      { text: 'React Three Fiber 기반 3D 랙 모델링과 3D 대시보드 노코드 빌더 개발' },
      { text: 'JWT 토큰 동시 재발행 처리', href: 'https://jkng-96.gitbook.io/devlog/home/jwt' },
    ],
    results: [
      '새 고객사도 코드 수정 없이 설정만으로 구축',
      '효성 · KLID · LG CNS · 삼성카드 구축으로 이어져 DOMS가 회사의 새 매출원으로 자리 잡는 데 기여',
    ],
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
      { text: '레벨 · 출석 · 랭킹 · 미니게임 등 명령어 160여 개 기획 · 개발' },
      { text: 'React로 소개 사이트와 방장용 관리 페이지 개발' },
      { text: '홈서버에서 직접 운영하며 배포부터 장애 대응까지 경험하고, 고객 요청을 받아 기능을 고치며 운영' },
    ],
    results: [
      '출시 몇 달 만에 매달 구독료가 들어오는 서비스로 성장',
      '2026년 12월 기준 11개 방에서 누적 약 2,200명이 사용, 누적 약 160만 건의 메시지 처리',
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
      '카카오톡 오픈채팅방 활성화 챗봇. 레벨·출석·랭킹·미니게임 등 160여 개 명령어로 방을 굴립니다. 월 구독으로 판매해 2026년 12월 기준 11개 방에서 누적 약 2,200명이 쓰고 있습니다.',
    href: 'https://kangi-bot.jklab.app/',
    tags: ['카카오 챗봇', 'Node.js', 'SQLite'],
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
