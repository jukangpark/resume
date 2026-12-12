import type { ReactNode } from 'react'
import { FaGithub, FaYoutube, FaInstagram } from 'react-icons/fa'
import { HiEnvelope } from 'react-icons/hi2'
import { introHighlights, profile, socials } from '../data/resume'
import Highlight from './Highlight'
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

          <div className="flex flex-col space-y-6 md:space-y-8">
            <h1 className="break-keep text-4xl leading-tight font-semibold text-[var(--white)] md:text-6xl">
              <span className="md:whitespace-nowrap">기획부터 납품까지</span>{' '}
              <br className="hidden md:block" />
              <span className="md:whitespace-nowrap">책임지는 프론트엔드 개발자</span>
            </h1>
            <div className="max-w-4xl space-y-4">
              <p className="break-keep text-md leading-relaxed text-[var(--white-icon)] md:text-xl">
                편집기·시각화 제품을 기획부터 고객사 납품까지 리드해 온 4년 차{' '}
                <span className="shiny-sec text-[var(--sec)]">React</span>·TypeScript 프론트엔드
                개발자입니다.
              </p>
              <ul className="space-y-2">
                {introHighlights.map((h) => (
                  <li
                    key={h}
                    className="flex gap-2.5 break-keep text-[15px] leading-relaxed text-[var(--white-body)]"
                  >
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[var(--sec)]" />
                    <span>
                      <Highlight text={h} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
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
