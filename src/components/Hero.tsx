import type { ReactNode } from 'react'
import { FaGithub, FaYoutube, FaInstagram } from 'react-icons/fa'
import { HiEnvelope } from 'react-icons/hi2'
import { profile, socials } from '../data/resume'
import LogoWall from './LogoWall'
import WhatIDo from './WhatIDo'
import LetterGlitch from './LetterGlitch'

const iconFor: Record<string, ReactNode> = {
  GitHub: <FaGithub />,
  YouTube: <FaYoutube />,
  Instagram: <FaInstagram />,
  Email: <HiEnvelope />,
}

export default function Hero() {
  return (
    <section id="home" className="mt-24 text-[var(--white)] md:mt-0">
      <div className="mx-auto max-w-5xl space-y-8 pb-14 md:py-36">
        <div className="space-y-4 text-left">
          <p className="shiny-white text-md md:text-lg">Hi, I'm {profile.nameKo}</p>

          <div className="flex flex-col space-y-5 md:gap-6 lg:flex-row lg:items-start lg:space-y-0 lg:space-x-10">
            <h1 className="break-keep text-4xl leading-tight font-semibold text-pretty text-[var(--white)] md:text-6xl">
              기획부터 납품까지 <br className="hidden md:block" />
              책임지는 개발자
            </h1>
            <p className="max-w-xl break-keep text-md leading-relaxed text-[var(--white-icon)] md:text-xl">
              <span className="shiny-sec text-[var(--sec)]">React</span> 기반 4년 차 프론트엔드
              개발자입니다. ㈜엔키아에서 노코드 대시보드 빌더와 3D 데이터센터 관제 솔루션을 기획
              단계부터 리드해, 지금도 여러 고객사에 납품되는 제품으로 만들었습니다. 테스트도 협업
              규칙도 없던 팀에 테스트와 코드 리뷰 문화를 처음 만들며, 팀 생산성을 함께 높이는 일을
              좋아합니다.
            </p>
          </div>

          <div className="flex justify-start gap-2 pt-3 md:pt-6">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="rounded-xl border border-[var(--white-icon-tr)] bg-[#1414149c] p-3 text-3xl text-[var(--white-icon)] transition duration-300 hover:bg-[var(--white-icon-tr)] hover:text-white"
              >
                {iconFor[s.label]}
              </a>
            ))}
          </div>
        </div>

        <LogoWall />

        <div className="flex flex-col items-center gap-8 lg:flex-row">
          <WhatIDo />
          <div className="flex size-[290px] justify-center pt-3 md:ml-16 md:h-[292px] md:w-full md:pt-9">
            <LetterGlitch
              glitchColors={['#5e4491', '#A476FF', '#241a38']}
              glitchSpeed={33}
              outerVignette
              smooth
            />
          </div>
        </div>
      </div>
    </section>
  )
}
