import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export function Reveal({
  children,
  delay = 0,
  y = 20,
  className,
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/** Reference-style section heading: small shiny accent kicker + big title */
export function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <>
      <h2 className="shiny-sec mb-2 text-lg text-[var(--sec)]">{kicker}</h2>
      <h3 className="mb-8 text-4xl font-medium md:text-5xl">{title}</h3>
    </>
  )
}
