import { motion } from "motion/react"
import { Briefcase, MapPin } from "lucide-react"
import { Section, Reveal } from "@/components/primitives"
import { TiltCard, Depth } from "@/components/TiltCard"
import { CardGlow, PulseDot } from "@/components/terminal"
import { experience } from "@/data/portfolio"

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Karyera yo'li"
      title="Ish tajribasi"
      subtitle="Backend dasturlashdan loyiha menejmenti va QA gacha bo'lgan yo'l."
    >
      <div className="relative mx-auto max-w-3xl">
        {/* Vertikal chiziq */}
        <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-brand via-border to-transparent sm:left-1/2" />

        <div className="space-y-10">
          {experience.map((job, i) => (
            <Reveal key={`${job.company}-${i}`} delay={i * 0.05}>
              <div className="relative pl-12 [perspective:800px] [transform-style:preserve-3d] sm:pl-0">
                {/* Nuqta — Depth bilan tomoshabin tomon ko'tarilgan */}
                <span
                  className={`absolute left-4 top-1.5 z-10 grid size-8 -translate-x-1/2 place-items-center rounded-full border bg-card text-primary [transform-style:preserve-3d] sm:left-1/2 ${
                    job.current
                      ? "border-primary/60 shadow-lg shadow-brand/40"
                      : "border-border"
                  }`}
                >
                  <Depth z={40} className="grid place-items-center shadow-lg shadow-brand/30">
                    <Briefcase className="size-4" />
                  </Depth>
                </span>

                <TiltCard intensity={5} className="h-full">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`group relative rounded-2xl border border-border/70 bg-card/50 p-6 backdrop-blur transition-colors [transform-style:preserve-3d] hover:border-primary/50 sm:w-[calc(50%-2rem)] ${
                    i % 2 === 0 ? "sm:mr-auto sm:text-right" : "sm:ml-auto"
                  }`}
                >
                  <CardGlow />
                  {/* So'nik mono indeks */}
                  <span
                    className={`pointer-events-none absolute top-1 select-none font-mono text-5xl font-bold leading-none text-primary/[0.06] ${
                      i % 2 === 0 ? "left-3" : "right-3"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="relative z-10 [transform-style:preserve-3d]">
                    <div
                      className={`flex flex-wrap items-center gap-2 ${
                        i % 2 === 0 ? "sm:justify-end" : ""
                      }`}
                    >
                      <h3 className="text-lg font-semibold text-foreground">{job.role}</h3>
                      {job.current && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-medium text-emerald-400">
                          <PulseDot />
                          Hozirgi
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 font-medium text-primary">{job.company}</p>
                    <div
                      className={`mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground ${
                        i % 2 === 0 ? "sm:justify-end" : ""
                      }`}
                    >
                      <span className="font-mono">{job.period}</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="size-3" />
                        {job.location}
                      </span>
                    </div>
                    <ul
                      className={`mt-4 space-y-1.5 text-sm text-muted-foreground ${
                        i % 2 === 0 ? "sm:text-right" : ""
                      }`}
                    >
                      {job.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
                </TiltCard>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
