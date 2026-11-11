import { useEffect, useRef, useState } from 'react'
import { HiHome, HiBriefcase, HiRocketLaunch, HiFolder, HiEnvelope } from 'react-icons/hi2'

const items = [
  { label: 'Home', href: 'home', icon: <HiHome /> },
  { label: 'Career', href: 'experience', icon: <HiBriefcase /> },
  { label: 'Side Projects', href: 'personal', icon: <HiRocketLaunch /> },
  { label: 'Portfolio', href: 'projects', icon: <HiFolder /> },
  { label: 'Contact', href: 'contact', icon: <HiEnvelope /> },
]

export default function Navbar() {
  const navRef = useRef<HTMLElement | null>(null)
  const [scrolling, setScrolling] = useState(false)
  const [active, setActive] = useState('home')

  // shrink width on scroll (desktop) — mirrors reference behaviour
  useEffect(() => {
    let raf: number | null = null
    const maxScroll = 1000
    const update = () => {
      const nav = navRef.current
      if (nav) {
        if (window.scrollY > 0) {
          setScrolling(true)
          const p = Math.min(window.scrollY / maxScroll, 1)
          const ease = 1 - Math.pow(1 - p, 4)
          const minW = 640
          const maxW = window.innerWidth * 0.8
          const w = maxW - (maxW - minW) * ease
          if (window.innerWidth >= 768) nav.style.width = `${w}px`
        } else {
          setScrolling(false)
          if (window.innerWidth >= 768) nav.style.width = '80%'
        }
        // 모바일은 CSS 클래스(화면 폭 - 좌우 여백)로 폭을 정한다
        if (window.innerWidth < 768) nav.style.width = ''
      }
      raf = null
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // active section
  useEffect(() => {
    // 뷰포트 가로 중앙선(위 45% ~ 아래 45% 제외한 가운데 띠)에 들어온 섹션을 active로 판정.
    // 섹션이 뷰포트보다 길어도 항상 동작하도록 threshold 대신 rootMargin을 사용한다.
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    )
    items.forEach((i) => {
      const el = document.getElementById(i.href)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="flex w-full justify-center">
      <nav
        ref={navRef}
        aria-label="섹션 이동"
        className={`fixed top-[max(12px,env(safe-area-inset-top))] left-1/2 z-[100] w-[calc(100%-24px)] -translate-x-1/2 rounded-full border backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300 md:top-6 md:w-[80%] ${
          scrolling
            ? 'border-[var(--sec)]/25 bg-[#1a1626e6] shadow-[0_8px_32px_-12px_rgba(164,118,255,0.35)]'
            : 'border-[var(--sec)]/25 bg-[#1a1626e6] md:border-transparent md:bg-[var(--background)] md:shadow-none'
        }`}
      >
        <ul className="mx-auto flex items-center justify-between gap-1 px-2 py-2 md:justify-center md:gap-12 md:p-3">
          {items.map((item) => {
            const isActive = active === item.href
            return (
              <li key={item.href} className="flex-1 md:flex-none">
                <a
                  href={`#${item.href}`}
                  onClick={go(item.href)}
                  aria-label={item.label}
                  aria-current={isActive ? 'true' : undefined}
                  className={`group relative flex flex-col items-center gap-0.5 rounded-full py-1 text-[10px] transition-colors md:py-0 md:text-base ${
                    isActive ? 'max-md:bg-[var(--sec)]/15' : ''
                  } ${
                    isActive
                      ? 'text-[var(--sec-light)]'
                      : 'text-[var(--white-icon)] hover:text-[var(--sec-light)]'
                  }`}
                >
                  <span className="hidden h-2 w-2 rounded-full bg-[var(--sec)] shadow-[0_0_8px_var(--sec)] transition-all md:absolute md:top-1/2 md:-left-6 md:-translate-y-1/2 md:block"
                    style={{
                      transform: isActive
                        ? 'translateY(-50%) scale(1)'
                        : 'translateY(-50%) scale(0)',
                      opacity: isActive ? 1 : 0,
                    }}
                  />
                  <span className="flex h-5 w-5 items-center justify-center text-lg md:hidden">
                    {item.icon}
                  </span>
                  <span className="leading-none whitespace-nowrap md:hidden">
                    {item.label === 'Side Projects' ? 'Side' : item.label}
                  </span>
                  <span className="hidden whitespace-nowrap md:block">{item.label}</span>
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
