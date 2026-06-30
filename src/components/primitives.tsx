import { motion, type Variants } from "motion/react"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/* Stagger konteyneri — bolalar ketma-ket paydo bo'ladi */
export const staggerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}

export const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 240, damping: 24 },
  },
}

/* Scroll'da bir marta paydo bo'ladigan o'rovchi */
export function Reveal({
  children,
  delay = 0,
  y = 28,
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
      viewport={{ once: true, margin: "-60px" }}
      transition={{ type: "spring", stiffness: 220, damping: 26, delay }}
    >
      {children}
    </motion.div>
  )
}

/* Sarlavhali bo'lim qobig'i */
export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className,
}: {
  id?: string
  eyebrow?: string
  title?: string
  subtitle?: string
  children: ReactNode
  className?: string
}) {
  return (
    <section
      id={id}
      className={cn(
        "mx-auto w-full max-w-6xl scroll-mt-24 px-5 py-20 sm:py-28",
        className,
      )}
    >
      {(eyebrow || title) && (
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          {eyebrow && (
            <p className="flex items-center justify-center gap-2.5 font-mono text-xs uppercase tracking-[0.3em] text-primary">
              <span className="h-px w-6 bg-primary/50" />
              {eyebrow}
              <span className="h-px w-6 bg-primary/50" />
            </p>
          )}
          {title && (
            <h2 className="mt-4 bg-gradient-to-b from-foreground to-foreground/55 bg-clip-text font-display text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
              {title}
            </h2>
          )}
          {subtitle && <p className="mt-4 text-muted-foreground">{subtitle}</p>}
        </Reveal>
      )}
      {children}
    </section>
  )
}
