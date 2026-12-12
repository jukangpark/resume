import { HiArrowUpRight, HiCheckCircle } from 'react-icons/hi2'
import { Reveal, SectionTitle } from './ui'
import Highlight from './Highlight'
import {
  experiences,
  jklabCompany,
  jklabExperiences,
  profile,
  type Experience as ExperienceItem,
} from '../data/resume'

type Group = { company: { label: string; href: string } | null; data: ExperienceItem[] }

const careerGroups: Group[] = [
  { company: { label: profile.company, href: profile.companyHref }, data: experiences },
  { company: jklabCompany, data: jklabExperiences },
]

export default function Experience({
  id = 'experience',
  kicker = 'My career',
  title = 'Career',
  data,
  company = null,
}: {
  id?: string
  kicker?: string
  title?: string
  data?: ExperienceItem[]
  company?: { label: string; href: string } | null
}) {
  const groups: Group[] = data ? [{ company, data }] : careerGroups
  return (
    <section
      id={id}
      className="border-t border-[#ffffff10] py-12 text-[var(--white)]"
    >
      <div className="mx-auto max-w-5xl">
        <SectionTitle kicker={kicker} title={title} />

        {groups.map((group, gi) => (
          <div key={gi} className={gi > 0 ? 'mt-14' : undefined}>
        {group.company && (
          <a
            href={group.company.href}
            target="_blank"
            rel="noreferrer"
            className="mb-10 inline-flex items-center gap-2 text-[var(--white-icon)] transition-colors hover:text-white"
          >
            {group.company.label}
            <HiArrowUpRight className="text-sm" />
          </a>
        )}

        <div className="space-y-6">
          {group.data.map((exp, i) => (
            <Reveal key={exp.index} delay={i * 0.05}>
              <article className="rounded-2xl border border-[var(--white-icon-tr)] bg-[#1414149c] p-6 transition-colors hover:border-[var(--sec)]/40 md:p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-3">
                    <span className="text-sm text-[var(--sec)]">{exp.index}</span>
                    <h4 className="text-xl font-semibold md:text-2xl">{exp.title}</h4>
                  </div>
                  <span className="text-sm text-[var(--white-icon)]">{exp.period}</span>
                </div>

                <p className="mt-3 text-[15px] leading-relaxed text-[var(--white-body)] md:text-base">
                  {exp.role}
                </p>

                {exp.manual && (
                  <a
                    href={exp.manual.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--white-icon-tr)] px-3 py-1 text-xs text-[var(--white-icon)] transition-colors hover:border-[var(--sec)] hover:text-white"
                  >
                    {exp.manual.label} <HiArrowUpRight />
                  </a>
                )}

                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div>
                    <p className="mb-3 text-xs tracking-widest text-[var(--white-icon)] uppercase">
                      핵심 기여
                    </p>
                    <ul className="space-y-2.5">
                      {exp.contributions.map((c) => (
                        <li key={c.text} className="flex gap-2.5 text-[15px] leading-relaxed">
                          <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[var(--sec)]" />
                          {c.href ? (
                            <a
                              href={c.href}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[var(--white-body)] underline decoration-white/15 underline-offset-4 transition-colors hover:text-white hover:decoration-[var(--sec)]"
                            >
                              <Highlight text={c.text} />
                            </a>
                          ) : (
                            <span className="text-[var(--white-body)]">
                              <Highlight text={c.text} />
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="mb-3 text-xs tracking-widest text-[var(--white-icon)] uppercase">
                      성과
                    </p>
                    <ul className="space-y-2.5">
                      {exp.results.map((r) => (
                        <li key={r} className="flex gap-2.5 text-[15px] leading-relaxed">
                          <HiCheckCircle className="mt-1 shrink-0 text-[var(--sec)]" />
                          <span className="text-[var(--white)]">
                            <Highlight text={r} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {exp.tech && (
                  <p className="mt-6 text-sm leading-relaxed text-[var(--white-icon)]">
                    사용 기술 · {exp.tech}
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </div>
          </div>
        ))}
      </div>
    </section>
  )
}
