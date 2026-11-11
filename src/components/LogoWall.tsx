import type { ReactNode } from 'react'
import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiThreedotjs,
  SiJest,
  SiHtml5,
  SiCss,
  SiVite,
  SiWebpack,
  SiNodedotjs,
  SiGit,
  SiDocker,
  SiNginx,
  SiPostgresql,
  SiGithubactions,
  SiCloudflare,
} from 'react-icons/si'
import { LuDrama } from 'react-icons/lu'
import { techStack } from '../data/resume'

const icons: Record<string, ReactNode> = {
  react: <SiReact />,
  typescript: <SiTypescript />,
  javascript: <SiJavascript />,
  threejs: <SiThreedotjs />,
  jest: <SiJest />,
  playwright: <LuDrama />,
  html5: <SiHtml5 />,
  css: <SiCss />,
  vite: <SiVite />,
  webpack: <SiWebpack />,
  nodejs: <SiNodedotjs />,
  git: <SiGit />,
  docker: <SiDocker />,
  nginx: <SiNginx />,
  postgresql: <SiPostgresql />,
  githubactions: <SiGithubactions />,
  cloudflare: <SiCloudflare />,
}

export default function LogoWall() {
  const items = [...techStack, ...techStack]
  return (
    <div className="relative overflow-x-hidden py-8">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-32 bg-gradient-to-r from-[var(--background)] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-32 bg-gradient-to-l from-[var(--background)] to-transparent" />

      <div className="flex w-max animate-scroll will-change-transform">
        {items.map((tech, i) => (
          <div
            key={`${tech.label}-${i}`}
            className="group flex items-center gap-2 pr-12 md:pr-20"
            aria-hidden={i >= techStack.length}
          >
            <span className="text-2xl text-[var(--white-icon)] opacity-60 transition-transform group-hover:scale-110">
              {icons[tech.icon]}
            </span>
            <span className="text-lg font-medium whitespace-nowrap text-[var(--white-icon)]">
              {tech.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
