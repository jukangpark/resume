# 박주강 · Frontend Developer — Resume

Notion 이력서를 기반으로 만든 싱글 페이지 포트폴리오/이력서 사이트입니다.
[Gothsec/Astro-portfolio](https://github.com/Gothsec/Astro-portfolio)
([oscarhernandez.vercel.app](https://oscarhernandez.vercel.app/)) 디자인을 React로 재현했습니다.

## 기술 스택

- **Vite + React 19 + TypeScript**
- **Tailwind CSS v4** — 다크 테마(`#101010`), 단일 보라 액센트(`#a476ff`), Montserrat
- **Framer Motion** — 스크롤 등장 애니메이션
- **react-icons**

## 레퍼런스에서 재현한 요소

- 떠 있는 알약형 네비게이션 (데스크탑 상단 / 모바일 하단, 스크롤 시 폭 축소, 초록 점 인디케이터)
- `shiny-sec` / `shiny-white` 그라데이션 텍스트 애니메이션
- 무한 마퀴 기술 로고 월 (`LogoWall`)
- "What I do?" 아코디언 (`WhatIDo`)
- `LetterGlitch` 캔버스 글리치 효과
- Projects 카드 / Contact 폼 / Footer 기술 크레딧

## 실행

```bash
npm install
npm run dev      # 개발 서버 (http://localhost:5173)
npm run build    # 프로덕션 빌드 → dist/
npm run preview  # 빌드 결과 미리보기
```

## 구조

```
src/
├─ data/resume.ts        # 이력서 내용(프로필·경력·프로젝트·스킬) — 여기만 수정하면 됨
├─ components/
│  ├─ Navbar.tsx         # 알약형 네비게이션 (스크롤 시 폭 축소)
│  ├─ Hero.tsx           # 히어로 (Hi I'm + 큰 제목 + 소셜)
│  ├─ LogoWall.tsx       # 무한 마퀴 기술 로고 월
│  ├─ WhatIDo.tsx        # "What I do?" 아코디언
│  ├─ LetterGlitch.tsx   # 캔버스 글리치 효과
│  ├─ Experience.tsx     # 경력 카드 (핵심 기여 / 성과)
│  ├─ Projects.tsx       # 개인 프로젝트 카드
│  ├─ Contact.tsx        # 연락처 + 폼
│  ├─ Footer.tsx         # 소셜 + 기술 크레딧
│  └─ ui.tsx             # Reveal / SectionTitle 공통 컴포넌트
└─ index.css            # 테마 토큰, shiny/marquee 애니메이션
```

## 내용 수정

모든 텍스트는 [`src/data/resume.ts`](src/data/resume.ts) 한 파일에 모여 있습니다.
경력 추가/수정은 `experiences` 배열, 프로젝트는 `projects` 배열만 고치면 됩니다.

> ⚠️ `resume.ts`의 email/phone 등 개인정보는 공개 배포 전에 확인하세요.

## 배포

`npm run build` 후 `dist/`를 Vercel / Netlify / GitHub Pages 등에 올리면 됩니다.
Vercel 사용 시 별도 설정 없이 import → deploy 만으로 동작합니다.
