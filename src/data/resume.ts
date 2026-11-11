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
  headline: '회사의 발전을 이끌어갈\n프론트엔드 개발자입니다',
  tagline: 'Frontend Developer · React',
  birth: '1996년생 (만 29세)',
  location: '광주 북구 두암동',
  company: '(주) 엔키아 · 5년차 (2022.05 ~ 재직중)',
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
  '안녕하세요. 저는 React 기반의 5년 차 프론트엔드 개발자입니다. 회사의 주요 제품 4개(DOMS, BUILDER, LOADER, WIDGET)를 성공적으로 개발했습니다. 저는 개인의 성장을 중요하게 여기지만, 더 나아가 회사와 팀의 성장을 최우선으로 생각합니다. 이를 위해 유튜브 강의 촬영과 기술 블로그를 통해 제가 얻은 기술적 인사이트를 팀과 널리 공유하고 있습니다. 또한, 효율적인 개발 문화를 통해 더 나은 결과를 만들 수 있다고 믿기 때문에, 사내 개발자들과 협력하여 Contributing 문서와 Convention 문서를 주도적으로 작성하고, 자발적인 코드 리뷰 문화를 조성하는 데 기여했습니다. 저는 항상 팀의 성장과 성과를 위해 적극적으로 기여하고자 합니다.'

export const stats = [
  { value: '5년차', label: '프론트엔드 개발' },
  { value: '4개', label: '주요 제품 개발' },
  { value: '80%+', label: '테스트 커버리지' },
  { value: '706', label: 'Jest 테스트 케이스' },
]

export const skills: { group: string; items: string[] }[] = [
  { group: 'Core', items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS'] },
  { group: '3D / Visualization', items: ['React Three Fiber', 'Three.js', 'WebGL'] },
  { group: 'Testing', items: ['Jest', 'Playwright (E2E)', 'Testing Library'] },
  { group: 'Tooling & Practice', items: ['Vite', 'Webpack', 'Code Splitting', 'Code Review', 'MCP'] },
]

// 로고 월(마퀴)에 흐를 기술 스택 — react-icons/si 키와 라벨
export const techStack: { icon: string; label: string }[] = [
  { icon: 'react', label: 'React' },
  { icon: 'typescript', label: 'TypeScript' },
  { icon: 'javascript', label: 'JavaScript' },
  { icon: 'threejs', label: 'Three.js' },
  { icon: 'jest', label: 'Jest' },
  { icon: 'playwright', label: 'Playwright' },
  { icon: 'html5', label: 'HTML5' },
  { icon: 'css', label: 'CSS3' },
  { icon: 'vite', label: 'Vite' },
  { icon: 'webpack', label: 'Webpack' },
  { icon: 'nodejs', label: 'Node.js' },
  { icon: 'git', label: 'Git' },
  { icon: 'docker', label: 'Docker' },
  { icon: 'nginx', label: 'nginx' },
  { icon: 'postgresql', label: 'PostgreSQL' },
  { icon: 'githubactions', label: 'GitHub Actions' },
  { icon: 'cloudflare', label: 'Cloudflare' },
]

// "What I do?" 아코디언
export const whatIDo: { category: string; items: string[] }[] = [
  {
    category: '프론트엔드 개발',
    items: [
      'React 기반 SPA 및 대시보드 솔루션 개발',
      '확장성·유지보수성을 고려한 아키텍처 설계 및 모듈화',
      '번들 최적화로 FCP 0.6s → 0.3s 단축',
    ],
  },
  {
    category: '3D / 데이터 시각화',
    items: [
      'React Three Fiber 기반 3D 데이터 센터 시각화',
      '좌표계 구조 및 데이터 스키마 설계',
      '그래픽 최적화로 FPS 25% 향상 · GPU 15% 절감',
    ],
  },
  {
    category: 'AI 활용',
    items: [
      'MCP 기반 자연어 인터페이스로 대시보드·파이프라인을 AI로 구동',
      'RuleChain 파이프라인에 LLM·RAG·MCP를 결합한 AI Agent 노드 구현',
      'AI 코딩 에이전트(스킬·서브에이전트)로 개발 생산성 향상',
    ],
  },
  {
    category: '인프라 & 배포',
    items: [
      '홈서버 Docker 기반으로 직접 만든 서비스 십여 개를 운영 (nginx 리버스 프록시 · 내부망 DB)',
      '서울 AWS Lightsail 프록시 + Tailscale로 입구 이전 — 응답 시작 0.6~1.0s → 0.1s 내외',
      'self-hosted GitHub Actions CI/CD · blue/green 무중단 배포 · DB 자동 백업',
    ],
  },
  {
    category: '테스트 & 개발 문화',
    items: [
      'Jest 커버리지 80% (706개 테스트) · 사내 최초 Playwright E2E 도입',
      'Contributing / Convention 문서 작성 및 코드 리뷰 문화 주도',
      '유튜브 강의·기술 블로그로 팀에 인사이트 공유',
    ],
  },
]

export const experiences: Experience[] = [
  {
    index: '01',
    title: '3D 데이터 센터 시각화 솔루션 (DOMS) 기획 및 개발',
    period: '2022.06 — 2022.12',
    role: '첫 주요 프로젝트로 DOMS 기획 및 개발 주도',
    contributions: [
      { text: '좌표계 구조 및 데이터 스키마 설계', href: 'https://jkng-96.gitbook.io/devlog/home/3d-1' },
      { text: '3D 대시보드 제작을 위한 노코드 툴 개발' },
      { text: '43개 API 연동 (85%)' },
      { text: 'JWT Token 자동 재발행 시스템 개발', href: 'https://jkng-96.gitbook.io/devlog/home/jwt' },
      { text: 'React Three Fiber 기반의 3D 랙 모델링 구현' },
    ],
    results: ['6개월 내 솔루션 출시로 팀 KPI 달성', '새로운 사업을 제품화 수준으로 발전'],
  },
  {
    index: '02',
    title: 'DOMS 구축 프로젝트 (효성, KLID, LG-CNS)',
    period: '2022.12 — 2023.02',
    role: '여러 대규모 데이터 센터에 맞춘 DOMS 솔루션 설계 및 개발 주도',
    contributions: [
      { text: '사내 EMS팀과 협력하여 안정적인 솔루션 구축' },
      { text: '그래픽 옵션 최적화로 FPS 25% 향상 및 GPU 사용량 15% 감소' },
      { text: '현장 시스템 구축 및 데이터 연동 수행' },
      { text: '첫 사업에서 버그 발생률 0% 달성 및 성공적인 납품' },
      { text: '고객사 요구사항 맞춤형 기능 개발' },
    ],
    results: [
      '성공적 납품으로 신뢰 확보 및 추가 프로젝트 레퍼런스 확보',
      '대규모 데이터 센터 시장에서 신뢰성 입증 및 추가 사업 기회 창출',
    ],
  },
  {
    index: '03',
    title: 'Builder R3 — 실시간 협업 대시보드 노코드 제작 툴',
    period: '2023.07 — 현재',
    role: 'Builder R3 UI 리더로서 기획 및 개발',
    manual: { label: '사용자 매뉴얼', href: 'https://jkng-96.gitbook.io/devlog/home/r3' },
    contributions: [
      { text: 'Jest 코드 커버리지 80% 달성 (706개의 테스트)' },
      { text: '사내 최초 E2E 테스트(Playwright 도입)로 결함률 사내 최저 기록' },
      { text: '확장성과 유지보수성을 고려한 프론트엔드 아키텍처 설계 및 모듈화' },
      { text: '코드 리뷰 문화를 주도하여 팀의 코드 품질 및 사내 최저 결함률 달성' },
      {
        text: '모듈 번들링 최적화를 통해 FCP 시간 0.6s → 0.3s로 단축',
        href: 'https://jkng-96.gitbook.io/devlog/home/code-splitting',
      },
    ],
    results: [
      '결함률 최저 수준의 통합 신제품 출시',
      '6개월 내 운영 가능한 수준으로 개발 완료',
      '팀 KPI 성공적 달성 · 사내 최저 결함률로 출시',
    ],
  },
  {
    index: '04',
    title: '통합신제품 폴스타 10 — 위젯 대시보드 빌더 개발',
    period: '2025.05 — 현재',
    role: '베트남 외주 개발 인력(NTQ)과 원격 협업',
    manual: { label: '사용자 매뉴얼', href: 'https://jkng-96.gitbook.io/devlog/home/undefined-8' },
    contributions: [{ text: '새로운 프로젝트에서 위젯 컴포넌트 개발' }],
    results: [
      '타 팀 및 외국 인력(NTQ)과 협업하여 TopN, 이퀄라이저·실린더·스피드·게이지 차트 등 컴포넌트 5개 개발',
    ],
  },
  {
    index: '05',
    title: 'Builder R3 — 로더 기능 개발',
    period: '2025.05 — 현재',
    role: '보안 취약점이 존재하던 기존 Loader 앱을 대체하기 위해, Builder R3 내부에 로더 기능을 통합 개발',
    contributions: [
      { text: 'Builder R3에 로더 기능을 자연스럽게 통합하기 위한 기능 기획 및 구조 설계' },
      { text: '안정적인 데이터 파이프라인 구축을 위한 데이터 스키마 설계 및 API 연동 개발' },
      { text: 'UI/UX 기획 단계에서 주도적으로 참여하여 사용자 흐름 개선 및 품질 향상 기여' },
      { text: '개발 및 테스트 단계에서 최저 수준의 결함을 유지' },
    ],
    results: [
      '약 2개월 만에 신규 로더 기능 완성 및 Builder R3에 성공적으로 통합',
      '사내 최저 결함률로 기능 출시하여 품질 안정성 확보',
      '기존 취약점 제거 및 빌더 기반 작업 효율성 향상',
    ],
  },
  {
    index: '06',
    title: 'Umbra Platform (AI Edition)',
    period: '2026.05 — 현재',
    role: 'POLESTAR10이 의존하던 사내 lucida-framework를 걷어내고 DCIM·Builder3·RuleChain2를 자연어 AI 기반의 단독 기동 통합 플랫폼으로 분리. 서버 · DB · 프론트엔드 UI/UX 기획까지 전 영역을 단독으로 설계 · 개발',
    contributions: [
      {
        text: 'RuleChain2 데이터 파이프라인에 AI Agent 노드 구현 — LLM 모델 · MCP 서버 · 벡터 스토어(RAG) · 시스템 프롬프트를 노드 설정으로 받아 자연어 작업을 파이프라인 단계로 실행 (Spring AI 연동)',
      },
      {
        text: 'AI 에이전트가 MCP로 플랫폼을 직접 구동하도록 자연어 인터페이스(스킬) 설계 — 자연어 → 대시보드 생성·저장·배포, 데이터소스·파이프라인 생성·실행, DCIM 자산·텔레메트리·CMDB 동기 조작',
      },
      {
        text: 'GitLab 이슈에 라벨만 붙이면 AI 에이전트가 코드를 작성해 Draft MR을 여는 이슈→MR 자동화 파이프라인 구축 (상태머신 · 직렬 처리 · main 보호)',
      },
      {
        text: '사내 lucida-framework 강결합을 제거하고 세 제품(Builder · RuleChain2 · DCIM)을 한 리포의 단독(standalone) 플랫폼으로 분리',
      },
      {
        text: 'Java/Kotlin · Spring 백엔드 4종(core · datasource · auth · dcim) 설계 — JPA 블로킹 + WebFlux 리액티브(R2DBC) 혼용, 단일 nginx 게이트웨이로 한 출처(origin) 통합',
      },
      {
        text: '독립 인증 서버 구축: builder-auth를 유일한 토큰 발급자(RS256)로 두고 JWKS 검증 기반 리소스 서버 구조 설계 (lucida-account 의존 제거)',
      },
      {
        text: 'PostgreSQL 단일 인스턴스에 서비스별 스키마 4개 분리 · Flyway 마이그레이션, MongoDB → PostgreSQL 데이터 마이그레이션 수행',
      },
      {
        text: 'React 프론트 3종 개발 — DCIM은 Vite + React Three Fiber/Three.js로 3D 데이터센터 관제 UI/UX 기획부터 구현까지 단독 수행',
      },
      {
        text: '온프레미스 라이선스 관리 체계(JWS .lic 검증 · 노드락 · 에디션/쿼터 게이트, HTTP 402) 및 에어갭 docker-compose 단독 배포 · GitLab CI/CD 구축',
      },
    ],
    results: [
      'MCP 기반 자연어 AI로 대시보드 배포 · 데이터 파이프라인 구성 · DCIM 관제를 구동하는 AI Edition으로 제품 차별화',
      'lucida-framework · POLESTAR10 의존성을 제거한 단독 배포 제품으로 전환 (에어갭 · 온프레미스 설치 지원)',
      '백엔드 4 · 프론트 3 · 게이트웨이 · 인증 · 라이선스까지 전 영역을 단독으로 설계 · 개발하여 풀스택 역량 입증',
    ],
  },
]

// 개인적으로 기획·개발·운영한 프로젝트 경험 (경력기술서와 동일한 형식)
export const personalExperiences: Experience[] = [
  {
    index: '01',
    title: '강이봇 — 카카오톡 오픈채팅방 활성화 챗봇 (유료 구독 운영)',
    period: '2026.07 — 현재',
    role: '카카오톡 오픈채팅방용 봇 서버와 웹 서비스를 단독으로 기획 · 개발 · 운영하고, 크몽에서 판매해 구독형으로 연장 결제를 받는 1인 서비스',
    manual: { label: '사이트 바로가기', href: 'https://kangi-bot.jklab.app/' },
    contributions: [
      { text: 'Iris webhook → chat_id 기반 봇 라우팅 → 명령어 파이프라인 → /reply 송신으로 이어지는 Express + SQLite 봇 서버 설계 · 구현 (명령어 160여 개)' },
      { text: '같은 이미지를 SITE_KEY 프리셋만 바꿔 방마다 독립 인스턴스로 띄우는 멀티테넌트 구조 설계 — 방별 DB 분리 · 기능 on/off · nginx mirror로 webhook 분배' },
      { text: '자유질문 기능: 구독 Claude를 감싼 브릿지 서비스와 읽기 전용 MCP 조회 도구 40여 개를 연결해, 방의 대화 · 활동 기록을 근거로 답하게 구현 (질문 1건짜리 토큰 · 도구 화이트리스트로 권한 제한)' },
      { text: 'React 19 + Vite + Tailwind 웹(명령어 목록 · 통계 · 미니게임 · 지구본 영토 게임 · 벙 정산)과 판매 랜딩 페이지 개발' },
      { text: '홈서버 Docker 운영 · self-hosted GitHub Actions 자동 배포 · DB 일일 백업(rclone → Google Drive) 등 운영 체계 구축' },
    ],
    results: [
      '크몽 판매 → 유료 구독 고객 확보 및 연장 결제로 지속 매출 발생',
      '여러 오픈채팅방에서 매일 실사용 중인 서비스를 기획부터 판매 · 고객 응대까지 1인으로 운영',
    ],
  },
  {
    index: '02',
    title: 'Mirrorly (미러리) — AI 퍼스널 컬러 · 얼굴형 분석 서비스',
    period: '2026.09 — 현재',
    role: '셀카 한 장으로 퍼스널 컬러 · 얼굴 비율 · 헤어스타일을 분석하는 유료 웹 서비스를 기획 · 개발 · 결제 · 사업화까지 단독 수행',
    manual: { label: '사이트 바로가기', href: 'https://mirrorly.jklab.app/' },
    contributions: [
      { text: '브라우저 MediaPipe(WASM 자체 호스팅)로 478개 랜드마크 · 얼굴형 · 피부 Lab 값을 계산해, 무료 분석은 사진을 서버로 보내지 않는 프라이버시 우선 구조 설계' },
      { text: '정밀 리포트는 비전 LLM이 집필 — 사진은 결제 시 1회만 업로드하고 생성 직후 삭제' },
      { text: 'pnpm 모노레포(React 19 클라이언트 · Express 5 서버 · zod 공유 타입)로 API 계약을 단일 소스로 관리, PostgreSQL · 구글 로그인(JWT httpOnly 쿠키)' },
      { text: '토스페이먼츠 V2 결제 연동 및 PG 심사 대응 — 결제 경로 문서 · 이용약관 · 환불정책 페이지 준비' },
      { text: '통신판매업 신고 · 사이트 사업자 신원정보 표시 · 상표 검토 등 서비스 출시에 필요한 행정 절차 직접 진행' },
      { text: 'ko/en 다국어, 공유 카드 · OG 이미지 · 인앱 브라우저 대응' },
    ],
    results: [
      '결제까지 붙은 유료 서비스를 약 한 달 만에 단독으로 출시 · 운영',
      '개발뿐 아니라 결제 · 법적 고지 · 행정까지 서비스 사업화 전 과정 경험',
    ],
  },
  {
    index: '03',
    title: 'AI 살롱 광주 — AI 활용 소셜 모임 커뮤니티',
    period: '2025 — 현재',
    role: '광주 지역에서 AI 활용법을 나누는 커뮤니티를 직접 기획 · 개발 · 운영',
    manual: { label: '사이트 바로가기', href: 'https://ai-salon.jklab.app/' },
    contributions: [
      { text: 'React 기반 커뮤니티 웹사이트를 단독으로 기획 및 개발' },
      { text: 'ChatGPT · Claude · Gemini 활용 꿀팁과 사이드 프로젝트를 공유하는 콘텐츠 구조 설계' },
      { text: '모임 운영 · 참여자 모집 등 서비스 전반을 직접 관리' },
    ],
    results: [
      '광주 지역 AI 관심자들이 모이는 커뮤니티로 직접 운영 중',
      '해커톤 기획 및 참가',
      '카카오 챗봇 개발 및 운영',
    ],
  },
  {
    index: '04',
    title: '술개팅 — 광주 소개팅 · 파티 매칭 서비스',
    period: '2024 — 현재',
    role: '로테이션 방식의 술자리 소개팅 · 파티 매칭 웹 서비스 기획 및 개발',
    manual: { label: '사이트 바로가기', href: 'https://sulgaeting.com/' },
    contributions: [
      { text: '소개팅 · 파티 매칭 흐름을 정의하고 React 기반 웹 서비스로 구현' },
      { text: '예약 시스템을 Google Sheets와 연동해 신청 데이터를 자동 수집' },
      { text: '관리자 페이지에서 참여 현황 통계 · 참여 승인 관리 기능 구현' },
      { text: '실제 운영을 고려한 서비스 도메인 · 배포 환경 구축' },
    ],
    results: [
      '실서비스 도메인(sulgaeting.com)으로 배포 및 운영',
      '기획 · 개발 · 운영을 직접 담당하며 서비스 전 주기 경험',
    ],
  },
  {
    index: '05',
    title: '온리보컬아카데미 — 1:1 맞춤 지도 피드백 시스템',
    period: '2024 — 현재',
    role: '보컬 학원의 1:1 맞춤 지도 피드백 운영을 자동화하는 시스템 기획 및 개발',
    manual: { label: '사이트 바로가기', href: 'https://onlyvocalacademy.com/' },
    contributions: [
      { text: 'Google Forms → Google Sheets → Solapi로 이어지는 데이터 흐름을 연동해 카카오톡 알림 메시지 자동 발송' },
      { text: '코치별 학생 관리 및 1:1 맞춤 지도 피드백 운영 시스템 설계' },
      { text: '수기로 관리하던 피드백 · 알림 프로세스를 자동화해 운영 효율화' },
    ],
    results: [
      '실제 학원 운영에 적용되는 1:1 맞춤 지도 피드백 시스템 구축',
      '구글 폼 · 시트 · 솔라피 연동으로 알림 발송 자동화 경험',
    ],
  },
]

export const projects: Project[] = [
  {
    title: '강이봇',
    description:
      '카카오톡 오픈채팅방·그룹방 활성화 챗봇. 채팅 한 줄마다 경험치와 캐시가 쌓이고, 레벨·출석·랭킹부터 167개국 영토 게임까지 160여 개 명령어로 방을 굴립니다. Express + SQLite 봇 서버를 직접 만들어 실제 오픈채팅방에서 매일 운영 중이며, 크몽으로 판매하고 있습니다.',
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
      '실시간 협업 대시보드 노코드 제작 툴. 드래그 앤 드롭으로 위젯을 배치해 모니터링 대시보드를 제작합니다. UI 리더로서 기획과 개발을 주도했습니다.',
    href: 'https://builder-r3.jklab.app/builder',
    tags: ['React', 'No-Code', 'Dashboard'],
    status: '엔키아 · 운영중',
    image: '/projects/builder-r3.png',
  },
  {
    title: 'RuleChain2',
    description:
      '조건과 액션 기반의 룰 체인을 시각적으로 구성하는 자동화 도구. 플로우 형태로 규칙을 연결해 복잡한 자동화 로직을 직관적으로 설계합니다.',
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
    status: '운영중',
    image: '/projects/sulgaeting.png',
  },
]
