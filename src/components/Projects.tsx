import { FaGithub } from 'react-icons/fa'
import { HiArrowUpRight, HiGlobeAlt } from 'react-icons/hi2'
import { SectionTitle } from './ui'
import { projects } from '../data/resume'

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-[#ffffff10] py-12 text-[var(--white)]"
    >
      <div className="mx-auto max-w-5xl">
        <SectionTitle kicker="My work" title="Portfolio" />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map((p) => (
            <div key={p.title} className="group">
              <a href={p.href} target="_blank" rel="noreferrer" className="block">
                <div className="relative mb-4 flex h-48 items-center justify-center overflow-hidden rounded-2xl border border-[var(--white-icon-tr)] bg-gradient-to-br from-[#1d1730] to-[#141414] shadow-lg transition-shadow duration-300 group-hover:shadow-xl md:h-72">
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <HiGlobeAlt className="text-6xl text-[var(--sec)] opacity-70 transition-transform duration-300 group-hover:scale-110" />
                  )}
                  <span className="pointer-events-none absolute bottom-3 left-4 rounded-md bg-black/50 px-2 py-0.5 font-mono text-xs text-white/80 backdrop-blur-sm">
                    {new URL(p.href).hostname}
                  </span>
                </div>
                <div className="flex items-center px-3">
                  <div className="flex-grow">
                    <h4 className="text-2xl font-semibold">{p.title}</h4>
                    <span className="py-1 text-sm text-[var(--white-icon)]">
                      {p.status}
                    </span>
                  </div>
                  <span className="ml-auto flex size-14 items-center justify-center rounded-xl border border-[var(--white-icon-tr)] bg-[#1414149c] p-3 text-[var(--white-icon)] transition duration-300 group-hover:text-white">
                    <HiArrowUpRight className="text-2xl" />
                  </span>
                </div>
                <p className="mt-2 px-3 text-[15px] leading-relaxed text-[var(--white-body)]">
                  {p.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-2 px-3">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-[var(--white-icon)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </a>
            </div>
          ))}
        </div>

        <a
          href="https://github.com/jukangpark?tab=repositories"
          target="_blank"
          rel="noreferrer"
          className="mt-9 flex w-full items-center justify-center gap-2 rounded-full border border-[var(--white-icon-tr)] bg-[#1414149c] p-3 text-[var(--white-icon)] transition duration-300 hover:scale-105 hover:bg-[var(--white-icon-tr)] hover:text-white"
        >
          <span className="text-md md:text-lg">More projects on</span>
          <FaGithub className="text-xl" />
        </a>
      </div>
    </section>
  )
}
