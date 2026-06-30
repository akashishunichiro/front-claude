import { motion } from "motion/react"
import { GraduationCap, Award, Languages as LangIcon } from "lucide-react"
import { Section, Reveal } from "@/components/primitives"
import { TiltCard, Depth } from "@/components/TiltCard"
import { TermHeader, PulseDot, CardGlow } from "@/components/terminal"
import { Card, CardContent } from "@/components/ui/card"
import { education, certifications, languages } from "@/data/portfolio"

/* Yashil gradient ikona belgisi (Skills/About bilan bir xil) */
const badgeClass =
  "grid size-12 place-items-center rounded-xl bg-gradient-to-br from-brand/25 to-brand-2/20 text-primary shadow-lg shadow-brand/20 ring-1 ring-border transition-shadow duration-300 group-hover:shadow-brand/60"

export function Education() {
  return (
    <Section id="education" eyebrow="Bilim asoslari" title="Ta'lim va sertifikatlar">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Ta'lim */}
        <Reveal>
          <TiltCard intensity={5} className="h-full">
            <Card className="group relative h-full border-border/70 bg-card/50 backdrop-blur transition-colors [transform-style:preserve-3d] hover:border-primary/50">
              <CardGlow />
              <CardContent className="relative z-10 p-7 [transform-style:preserve-3d]">
                <Depth z={20}>
                  <TermHeader path="~/education/degree" />
                </Depth>

                <h3 className="flex items-center gap-3 text-lg font-semibold [transform:translateZ(26px)]">
                  <Depth z={46} className="inline-flex">
                    <span className={badgeClass}>
                      <GraduationCap className="size-6" />
                    </span>
                  </Depth>
                  Ta'lim
                </h3>
                <div className="mt-5 space-y-6">
                  {education.map((e) => (
                    <div
                      key={e.title}
                      className="border-l-2 border-border pl-4"
                    >
                      <p className="text-xs text-muted-foreground">{e.period}</p>
                      <p className="mt-1 font-medium text-foreground">{e.title}</p>
                      <p className="text-sm text-muted-foreground">{e.school}</p>
                      {e.details && (
                        <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                          {e.details.map((d) => (
                            <li key={d} className="flex gap-2">
                              <span className="text-primary">▸</span>
                              {d}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-2 border-t border-border/50 pt-4 font-mono text-xs text-primary [transform:translateZ(8px)]">
                  <PulseDot />
                  degree = completed
                </div>
              </CardContent>
            </Card>
          </TiltCard>
        </Reveal>

        {/* Sertifikatlar */}
        <Reveal delay={0.1}>
          <TiltCard intensity={5} className="h-full">
            <Card className="group relative h-full border-border/70 bg-card/50 backdrop-blur transition-colors [transform-style:preserve-3d] hover:border-primary/50">
              <CardGlow />
              <CardContent className="relative z-10 p-7 [transform-style:preserve-3d]">
                <Depth z={20}>
                  <TermHeader path="~/education/certs" />
                </Depth>

                <h3 className="flex items-center gap-3 text-lg font-semibold [transform:translateZ(26px)]">
                  <Depth z={46} className="inline-flex">
                    <span className={badgeClass}>
                      <Award className="size-6" />
                    </span>
                  </Depth>
                  Sertifikatlar
                </h3>
                <ul className="mt-5 space-y-3 [transform-style:preserve-3d]">
                  {certifications.map((c) => (
                    <li
                      key={c.name}
                      className="flex items-start justify-between gap-3 rounded-lg border border-border/60 bg-background/40 p-3 [transform-style:preserve-3d]"
                    >
                      <div>
                        <p className="text-sm font-medium text-foreground">{c.name}</p>
                        <p className="text-xs text-muted-foreground">{c.issuer}</p>
                      </div>
                      <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary [transform:translateZ(20px)]">
                        {c.year}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center gap-2 border-t border-border/50 pt-4 font-mono text-xs text-primary [transform:translateZ(8px)]">
                  <PulseDot />
                  certs.verified = true
                </div>
              </CardContent>
            </Card>
          </TiltCard>
        </Reveal>
      </div>

      {/* Tillar */}
      <Reveal delay={0.15} className="mt-6">
        <TiltCard intensity={5}>
          <Card className="group relative border-border/70 bg-card/50 backdrop-blur transition-colors [transform-style:preserve-3d] hover:border-primary/50">
            <CardGlow />
            <CardContent className="relative z-10 p-7 [transform-style:preserve-3d]">
              <Depth z={20}>
                <TermHeader path="~/education/languages" />
              </Depth>

              <h3 className="flex items-center gap-3 text-lg font-semibold [transform:translateZ(26px)]">
                <Depth z={46} className="inline-flex">
                  <span className={badgeClass}>
                    <LangIcon className="size-6" />
                  </span>
                </Depth>
                Tillar
              </h3>
              <div className="mt-6 grid gap-6 sm:grid-cols-3 [transform-style:preserve-3d]">
                {languages.map((l) => (
                  <div key={l.name} className="[transform-style:preserve-3d]">
                    <div className="mb-2 flex items-baseline justify-between gap-2 [transform:translateZ(12px)]">
                      <span className="font-medium text-foreground">{l.name}</span>
                      <span className="font-mono text-xs text-primary">{l.value}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-border shadow-inner">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-brand to-cyan"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${l.value}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
                      />
                    </div>
                    <p className="mt-1.5 text-xs text-muted-foreground [transform:translateZ(6px)]">
                      {l.level}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2 border-t border-border/50 pt-4 font-mono text-xs text-primary [transform:translateZ(8px)]">
                <PulseDot />
                languages.fluent = {languages.length}
              </div>
            </CardContent>
          </Card>
        </TiltCard>
      </Reveal>
    </Section>
  )
}
