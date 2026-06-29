import type { ReactNode } from 'react'
import { FaGithub, FaYoutube, FaInstagram } from 'react-icons/fa'
import { HiEnvelope } from 'react-icons/hi2'
import { profile, socials } from '../data/resume'

const iconFor: Record<string, ReactNode> = {
  GitHub: <FaGithub />,
  YouTube: <FaYoutube />,
  Instagram: <FaInstagram />,
  Email: <HiEnvelope />,
}

export default function Footer() {
  return (
    <footer className="w-full border-t border-[#ffffff10] py-12">
      <div className="mx-auto max-w-5xl">
        <div className="flex justify-center gap-6 sm:gap-8">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="text-3xl text-[var(--white-icon)] transition duration-300 hover:text-[var(--white)]"
            >
              {iconFor[s.label]}
            </a>
          ))}
        </div>

        <div className="mt-10 border-t border-[#ffffff10] pt-8">
          <p className="text-center text-sm text-[var(--white-icon)]">
            © 2026 {profile.nameKo} ({profile.nameEn}). All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
