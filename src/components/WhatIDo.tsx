import { useState } from 'react'
import { HiChevronDown } from 'react-icons/hi2'
import { whatIDo } from '../data/resume'

export default function WhatIDo() {
  const [open, setOpen] = useState<string | null>(whatIDo[0]?.category ?? null)

  return (
    <div className="w-full pt-3 text-left md:pt-9">
      <h3 className="text-3xl font-semibold text-[var(--white)] md:mb-6 md:text-4xl">
        What I do?
      </h3>
      <ul className="mt-4 space-y-4 text-lg">
        {whatIDo.map(({ category, items }) => {
          const isOpen = open === category
          return (
            <li key={category} className="w-full">
              <div
                onClick={() => setOpen(isOpen ? null : category)}
                className="w-full cursor-pointer overflow-hidden rounded-2xl border border-[var(--white-icon-tr)] bg-[#1414149c] text-left transition-all hover:bg-white/5 md:w-[420px]"
              >
                <div className="flex items-center gap-3 p-4">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--sec)]" />
                  <div className="flex flex-grow items-center justify-between gap-2">
                    <span className="block truncate text-lg text-[var(--white)]">
                      {category}
                    </span>
                    <HiChevronDown
                      className={`h-6 w-6 shrink-0 text-[var(--white)] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </div>
                <div
                  className={`px-4 transition-all duration-300 ${
                    isOpen ? 'max-h-[500px] pb-4 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <ul className="space-y-2 text-sm text-[var(--white-icon)]">
                    {items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-[var(--sec)]">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
